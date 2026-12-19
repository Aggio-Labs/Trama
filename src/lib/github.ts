// github.ts: the client of the GraphQL API of GitHub, and the queries Trama makes with it. Trama
// only reads: every query here is a query, never a mutation.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { DemoSource } from './demo'
import { t } from './i18n.svelte'

const endpoint = 'https://api.github.com/graphql'

/** An error of the API of GitHub, with a message to show to the user. */
export class GitHubError extends Error {
    /** True when GitHub refused the token: the user must sign in again. */
    readonly unauthorized: boolean

    /** Makes an error with its message, and whether GitHub refused the token. */
    constructor(message: string, unauthorized = false) {
        super(message)
        this.name = 'GitHubError'
        this.unauthorized = unauthorized
    }
}

/** A token, a function that gives one (renewed when it expires), or the demo, which reads no GitHub. */
export type TokenSource = string | (() => Promise<string>) | DemoSource

// The token of a source; the demo has none, so what it cannot answer is out of the demo.
async function tokenOf(source: TokenSource): Promise<string> {
    if (source instanceof DemoSource) {
        throw new GitHubError(t('demo.outside'))
    }
    return typeof source === 'string' ? source : await source()
}

/**
 * Sends a GraphQL query to GitHub with the token of the user and returns its data.
 * Throws a GitHubError when the request fails or GitHub answers with errors.
 */
export async function query<T>(source: TokenSource, text: string, variables: Record<string, unknown> = {}): Promise<T> {
    const token = await tokenOf(source)
    let response: Response
    try {
        response = await fetch(endpoint, {
            method: 'POST',
            headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: text, variables }),
        })
    } catch {
        throw new GitHubError(t('error.githubUnreachable'))
    }
    if (response.status === 401) {
        throw new GitHubError(t('error.tokenRefused'), true)
    }
    const body = (await response.json().catch(() => null)) as { data?: T; errors?: { message: string }[] } | null
    if (!response.ok || !body) {
        throw new GitHubError(t('error.githubStatus', { status: String(response.status) }))
    }
    if (body.errors?.length) {
        throw new GitHubError(body.errors.map((error) => error.message).join(' '))
    }
    return body.data as T
}

/** Reads a path of the REST API of GitHub with the token of the user, and returns its JSON. */
export async function rest<T>(source: TokenSource, path: string): Promise<T> {
    const token = await tokenOf(source)
    let response: Response
    try {
        response = await fetch(`https://api.github.com${path}`, {
            headers: {
                Authorization: `bearer ${token}`,
                Accept: 'application/vnd.github+json',
                'X-GitHub-Api-Version': '2022-11-28',
            },
        })
    } catch {
        throw new GitHubError(t('error.githubUnreachable'))
    }
    if (response.status === 401) {
        throw new GitHubError(t('error.tokenRefused'), true)
    }
    if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { message?: string } | null
        const status = String(response.status)
        throw new GitHubError(
            body?.message
                ? t('error.githubStatusMessage', { status, message: body.message })
                : t('error.githubStatus', { status }),
        )
    }
    return (await response.json()) as T
}

/** The person signed in. */
export interface Viewer {
    login: string
    avatarUrl: string
}

/** Returns the person the token belongs to: the check that the token works. */
export async function fetchViewer(token: TokenSource): Promise<Viewer> {
    const data = await query<{ viewer: Viewer }>(token, 'query { viewer { login avatarUrl } }')
    return data.viewer
}

/** A repository in the list the user picks from. */
export interface RepositorySummary {
    nameWithOwner: string
    description: string | null
    isPrivate: boolean
    pushedAt: string | null
}

/** Returns the repositories of the user and of their organizations, the last pushed first. */
export async function fetchRepositories(token: TokenSource): Promise<RepositorySummary[]> {
    const data = await query<{ viewer: { repositories: { nodes: RepositorySummary[] } } }>(
        token,
        `query {
            viewer {
                repositories(
                    first: 100
                    orderBy: { field: PUSHED_AT, direction: DESC }
                    ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
                ) {
                    nodes { nameWithOwner description isPrivate pushedAt }
                }
            }
        }`,
    )
    return data.viewer.repositories.nodes
}

/**
 * Returns the headlines of the last commits of the default branch of the repositories pushed last:
 * those the user is most likely to open, translated ahead of time while Trama waits.
 */
export async function fetchRecentHeadlines(token: TokenSource, repositories = 10, commits = 50): Promise<string[]> {
    type Repository = {
        defaultBranchRef: { target: { history?: { nodes: { messageHeadline: string }[] } } } | null
    }
    const data = await query<{ viewer: { repositories: { nodes: Repository[] } } }>(
        token,
        `query($repositories: Int!, $commits: Int!) {
            viewer {
                repositories(
                    first: $repositories
                    orderBy: { field: PUSHED_AT, direction: DESC }
                    ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
                ) {
                    nodes {
                        defaultBranchRef {
                            target { ... on Commit { history(first: $commits) { nodes { messageHeadline } } } }
                        }
                    }
                }
            }
        }`,
        { repositories, commits },
    )
    return data.viewer.repositories.nodes.flatMap(
        (repository) => repository.defaultBranchRef?.target.history?.nodes.map((node) => node.messageHeadline) ?? [],
    )
}
