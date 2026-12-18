// index.ts: the token exchange of Trama, a Cloudflare Worker. GitHub gives the page a code once the
// user signs in; only a server that knows the secret of the GitHub App can trade that code for a
// token, so this Worker does it, and renews the token when it expires (after 8 hours). It keeps
// nothing: every token goes straight back to the page that asked for it.
//
// Run: npx wrangler deploy (see worker/README.md), or the workflow .github/workflows/worker.yml.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

/** The settings of the Worker: variables of wrangler.toml and secrets of Cloudflare. */
export interface Env {
    /** The Client ID of the GitHub App of Trama. */
    CLIENT_ID: string
    /** The client secret of the GitHub App (a secret of the Worker, never in the repository). */
    CLIENT_SECRET: string
    /** The origins of the pages allowed to call the Worker, separated by commas. */
    ALLOWED_ORIGINS: string
}

const tokenEndpoint = 'https://github.com/login/oauth/access_token'

export default {
    /** Answers POST /token (a code for a token) and POST /refresh (a refresh token for a new token). */
    async fetch(request: Request, env: Env): Promise<Response> {
        const origin = request.headers.get('Origin') ?? ''
        const allowed = env.ALLOWED_ORIGINS.split(',').map((item) => item.trim())
        if (!allowed.includes(origin)) {
            return new Response('Origin not allowed.', { status: 403 })
        }
        const cors = {
            'Access-Control-Allow-Origin': origin,
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '86400',
            Vary: 'Origin',
        }
        if (request.method === 'OPTIONS') {
            return new Response(null, { status: 204, headers: cors })
        }
        const path = new URL(request.url).pathname
        if (request.method !== 'POST' || (path !== '/token' && path !== '/refresh')) {
            return new Response('Not found.', { status: 404, headers: cors })
        }

        const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
        const text = (name: string) => (typeof body?.[name] === 'string' ? (body[name] as string) : '')
        const form = new URLSearchParams({ client_id: env.CLIENT_ID, client_secret: env.CLIENT_SECRET })
        if (path === '/token' && text('code')) {
            form.set('code', text('code'))
            if (text('code_verifier')) {
                form.set('code_verifier', text('code_verifier'))
            }
            if (text('redirect_uri')) {
                form.set('redirect_uri', text('redirect_uri'))
            }
        } else if (path === '/refresh' && text('refresh_token')) {
            form.set('grant_type', 'refresh_token')
            form.set('refresh_token', text('refresh_token'))
        } else {
            return json({ error: 'bad_request', error_description: 'The code or the refresh token is missing.' }, 400, cors)
        }

        const answer = await fetch(tokenEndpoint, {
            method: 'POST',
            headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
            body: form,
        })
        const result = (await answer.json().catch(() => null)) as Record<string, unknown> | null
        if (!answer.ok || !result || typeof result.access_token !== 'string') {
            return json(
                { error: result?.error ?? 'exchange_failed', error_description: result?.error_description ?? '' },
                400,
                cors,
            )
        }
        // Only what the page needs: the token, its renewal, and when they expire.
        return json(
            {
                access_token: result.access_token,
                expires_in: result.expires_in ?? null,
                refresh_token: result.refresh_token ?? null,
                refresh_token_expires_in: result.refresh_token_expires_in ?? null,
            },
            200,
            cors,
        )
    },
}

// A JSON answer, never kept in a cache.
function json(data: unknown, status: number, headers: Record<string, string>): Response {
    return new Response(JSON.stringify(data), {
        status,
        headers: { ...headers, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    })
}
