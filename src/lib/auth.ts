// auth.ts: the sign-in with GitHub, through the GitHub App of Trama. The page sends the user to
// GitHub, which sends them back with a code; the Worker of Trama (worker/src/index.ts) trades it
// for a token, and later renews that token before it expires. The tokens stay in this browser.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { GitHubError } from './github'

/** The Client ID of the GitHub App, given to the build (TRAMA_CLIENT_ID). */
export const clientId: string = import.meta.env.VITE_GITHUB_CLIENT_ID ?? ''

/** The address of the Worker that trades the codes for tokens, given to the build (TRAMA_AUTH_URL). */
const authUrl: string = (import.meta.env.VITE_AUTH_URL ?? '').replace(/\/$/, '')

/** The page where the user installs the GitHub App on their account, to see its private repositories. */
export const installUrl: string = import.meta.env.VITE_GITHUB_APP_SLUG
    ? `https://github.com/apps/${import.meta.env.VITE_GITHUB_APP_SLUG}/installations/new`
    : ''

/** True when the build knows the GitHub App: the page then signs in with GitHub. */
export const appConfigured = clientId !== '' && authUrl !== ''

// Where the tokens are kept in this browser, and the state of a sign-in under way.
const sessionKey = 'trama.session'
const pendingKey = 'trama.pending'

// The renewal under way, shared by the requests that need it: a refresh token works only once.
let renewal: Promise<string> | null = null

/** The tokens of the user and when they expire, in milliseconds since 1970. */
interface Session {
    accessToken: string
    expiresAt: number | null
    refreshToken: string | null
}

/** What the Worker answers. */
interface TokenAnswer {
    access_token?: string
    expires_in?: number | null
    refresh_token?: string | null
    error?: string
    error_description?: string
}

/** True when tokens are kept in this browser. */
export function hasSession(): boolean {
    return readSession() !== null
}

/** Forgets the tokens. */
export function signOut(): void {
    localStorage.removeItem(sessionKey)
}

/** Sends the user to GitHub to sign in; they come back to this page with a code. */
export async function startSignIn(): Promise<void> {
    const state = randomText(16)
    const verifier = randomText(48)
    sessionStorage.setItem(pendingKey, JSON.stringify({ state, verifier, hash: window.location.hash }))
    const challenge = await sha256Base64Url(verifier)
    const url = new URL('https://github.com/login/oauth/authorize')
    url.searchParams.set('client_id', clientId)
    url.searchParams.set('redirect_uri', redirectUri())
    url.searchParams.set('state', state)
    url.searchParams.set('code_challenge', challenge)
    url.searchParams.set('code_challenge_method', 'S256')
    window.location.assign(url.toString())
}

/**
 * Ends a sign-in when GitHub has just sent the user back with a code: trades the code for tokens,
 * keeps them, and gives the page its address back. Returns false when there was no sign-in to end.
 */
export async function finishSignIn(): Promise<boolean> {
    const params = new URLSearchParams(window.location.search)
    const code = params.get('code')
    const state = params.get('state')
    const denied = params.get('error')
    if (!code && !denied) {
        return false
    }
    const pending = JSON.parse(sessionStorage.getItem(pendingKey) ?? 'null') as
        | { state: string; verifier: string; hash: string }
        | null
    sessionStorage.removeItem(pendingKey)
    window.history.replaceState(null, '', `${window.location.pathname}${pending?.hash ?? ''}`)
    if (denied) {
        throw new GitHubError('The sign-in with GitHub was cancelled.')
    }
    if (!pending || pending.state !== state) {
        throw new GitHubError('The sign-in with GitHub did not come from this page. Try again.')
    }
    const answer = await callWorker('/token', {
        code,
        code_verifier: pending.verifier,
        redirect_uri: redirectUri(),
    })
    keep(answer)
    return true
}

/** Returns a token that works, renewed first when it expires within a minute. */
export async function accessToken(): Promise<string> {
    const session = readSession()
    if (!session) {
        throw new GitHubError('Sign in with GitHub first.', true)
    }
    if (session.expiresAt === null || session.expiresAt - Date.now() > 60_000) {
        return session.accessToken
    }
    if (!session.refreshToken) {
        signOut()
        throw new GitHubError('The sign-in has expired. Sign in with GitHub again.', true)
    }
    renewal ??= renew(session.refreshToken).finally(() => (renewal = null))
    return renewal
}

// Trades the refresh token for new tokens, keeps them, and returns the new token.
async function renew(refreshToken: string): Promise<string> {
    try {
        const answer = await callWorker('/refresh', { refresh_token: refreshToken })
        keep(answer)
        return answer.access_token!
    } catch {
        signOut()
        throw new GitHubError('The sign-in has expired. Sign in with GitHub again.', true)
    }
}

// The address GitHub sends the user back to: this page, without its query and its hash.
function redirectUri(): string {
    return `${window.location.origin}${window.location.pathname}`
}

// Calls the Worker and returns its answer, or throws its error.
async function callWorker(path: string, body: Record<string, unknown>): Promise<TokenAnswer> {
    let response: Response
    try {
        response = await fetch(`${authUrl}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        })
    } catch {
        throw new GitHubError('The sign-in server cannot be reached. Try again later.')
    }
    const answer = (await response.json().catch(() => ({}))) as TokenAnswer
    if (!response.ok || !answer.access_token) {
        throw new GitHubError(`GitHub refused the sign-in (${answer.error_description || answer.error || response.status}).`)
    }
    return answer
}

// Keeps the tokens of an answer of the Worker.
function keep(answer: TokenAnswer): void {
    const session: Session = {
        accessToken: answer.access_token!,
        expiresAt: answer.expires_in ? Date.now() + answer.expires_in * 1000 : null,
        refreshToken: answer.refresh_token ?? null,
    }
    localStorage.setItem(sessionKey, JSON.stringify(session))
}

// The tokens kept in this browser, or null.
function readSession(): Session | null {
    try {
        const session = JSON.parse(localStorage.getItem(sessionKey) ?? 'null') as Session | null
        return session && typeof session.accessToken === 'string' ? session : null
    } catch {
        return null
    }
}

// A random text for the state and the PKCE verifier.
function randomText(bytes: number): string {
    return base64Url(crypto.getRandomValues(new Uint8Array(bytes)))
}

// The PKCE challenge of a verifier: its SHA-256, in base64url.
async function sha256Base64Url(text: string): Promise<string> {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
    return base64Url(new Uint8Array(digest))
}

// Bytes in base64url, without padding.
function base64Url(bytes: Uint8Array): string {
    return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
