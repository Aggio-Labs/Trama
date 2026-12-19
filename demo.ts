// demo.ts: the demo of Trama, written by the build. With a token of GitHub in GITHUB_TOKEN (the
// workflow of the Pages gives its own), it records the history of a public repository (Trama itself)
// into demo.json: its branches, its tags, every commit and the files each changed. The app shows it
// to a visitor who has not signed in yet. Without a token, or if GitHub cannot be reached, the build
// goes on without a demo, and the app offers none.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Plugin } from 'vite'
import type { DemoTranslations } from './demoTranslations'
import type { DemoCommit, DemoData, DemoDetails, DemoFile } from './src/lib/demoData'

/** The repository of the demo: Trama itself, public, with a history that shows every part of the app. */
export const demoRepository = 'Aggio-Labs/Trama'

// The most commits recorded, so the demo stays small whatever the repository becomes.
const maxCommits = 1500
// The longest difference of a file kept, in characters: a longer one (a lock file) shows as too
// large, as GitHub shows a binary file.
const maxPatch = 20_000
// The requests of the REST API made at once.
const parallelRequests = 8

// What GitHub gives of a commit in the history of a branch.
interface CommitNode {
    oid: string
    messageHeadline: string
    committedDate: string
    url: string
    author: { name: string | null; avatarUrl: string | null; user: { login: string } | null } | null
    parents: { nodes: { oid: string }[] }
}

// What the REST API gives of one commit.
interface RestCommit {
    commit: { message: string }
    files?: {
        filename: string
        previous_filename?: string
        status: DemoFile['status']
        additions: number
        deletions: number
        patch?: string
    }[]
}

// A client of the API of GitHub with a token, for the build only.
function client(token: string) {
    const headers = { Authorization: `bearer ${token}`, 'User-Agent': 'trama-build' }
    return {
        async query<T>(text: string, variables: Record<string, unknown>): Promise<T> {
            const response = await fetch('https://api.github.com/graphql', {
                method: 'POST',
                headers: { ...headers, 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: text, variables }),
            })
            const body = (await response.json()) as { data?: T; errors?: { message: string }[] }
            if (!response.ok || body.errors?.length || !body.data) {
                throw new Error(`GraphQL ${response.status}: ${body.errors?.map((error) => error.message).join(' ') ?? ''}`)
            }
            return body.data
        },
        async rest<T>(path: string): Promise<T> {
            const response = await fetch(`https://api.github.com${path}`, {
                headers: { ...headers, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
            })
            if (!response.ok) {
                throw new Error(`REST ${response.status} on ${path}`)
            }
            return (await response.json()) as T
        },
    }
}

/** Records the demo from GitHub: the repository, then the history of each branch, then each commit. */
export async function recordDemo(token: string, nameWithOwner = demoRepository): Promise<DemoData> {
    const github = client(token)
    const [owner, name] = nameWithOwner.split('/')
    const refsData = await github.query<{
        repository: {
            description: string | null
            defaultBranchRef: { name: string; target: { oid: string } } | null
            refs: { nodes: { name: string; target: { oid: string } }[] }
            tags: { nodes: { name: string; target: { oid: string; target?: { oid: string } } }[] }
        }
    }>(
        `query($owner: String!, $name: String!) {
            repository(owner: $owner, name: $name) {
                description
                defaultBranchRef { name target { oid } }
                refs(refPrefix: "refs/heads/", first: 100, orderBy: { field: TAG_COMMIT_DATE, direction: DESC }) {
                    nodes { name target { oid } }
                }
                tags: refs(refPrefix: "refs/tags/", first: 100, orderBy: { field: TAG_COMMIT_DATE, direction: DESC }) {
                    nodes { name target { oid ... on Tag { target { oid } } } }
                }
            }
        }`,
        { owner, name },
    )
    const repository = refsData.repository
    const defaultBranch = repository.defaultBranchRef?.name ?? ''
    const branches = [
        ...(repository.defaultBranchRef ? [{ name: defaultBranch, oid: repository.defaultBranchRef.target.oid }] : []),
        ...repository.refs.nodes
            .filter((ref) => ref.name !== defaultBranch)
            .map((ref) => ({ name: ref.name, oid: ref.target.oid })),
    ]
    const tags = repository.tags.nodes.map((ref) => ({ name: ref.name, oid: ref.target.target?.oid ?? ref.target.oid }))

    // The history of each branch, the default one first, until it reaches a commit already recorded.
    const commits = new Map<string, DemoCommit>()
    for (const branch of branches) {
        let after: string | null = null
        let reachedKnown = false
        while (!reachedKnown && commits.size < maxCommits) {
            const page: {
                repository: {
                    object: {
                        history: { pageInfo: { hasNextPage: boolean; endCursor: string | null }; nodes: CommitNode[] }
                    }
                }
            } = await github.query(
                `query($owner: String!, $name: String!, $oid: GitObjectID!, $after: String) {
                    repository(owner: $owner, name: $name) {
                        object(oid: $oid) {
                            ... on Commit {
                                history(first: 100, after: $after) {
                                    pageInfo { hasNextPage endCursor }
                                    nodes {
                                        oid messageHeadline committedDate url
                                        author { name avatarUrl(size: 48) user { login } }
                                        parents(first: 8) { nodes { oid } }
                                    }
                                }
                            }
                        }
                    }
                }`,
                { owner, name, oid: branch.oid, after },
            )
            const history = page.repository.object.history
            for (const node of history.nodes) {
                if (commits.has(node.oid)) {
                    reachedKnown = true
                    break
                }
                commits.set(node.oid, {
                    oid: node.oid,
                    parents: node.parents.nodes.map((parent) => parent.oid),
                    headline: node.messageHeadline,
                    author: node.author?.user?.login ?? node.author?.name ?? 'unknown',
                    avatar: node.author?.avatarUrl ?? null,
                    date: node.committedDate,
                    url: node.url,
                })
            }
            if (!history.pageInfo.hasNextPage) {
                break
            }
            after = history.pageInfo.endCursor
        }
    }

    // The message and the changed files of each commit, a few requests at a time.
    const details: Record<string, DemoDetails> = {}
    const queue = [...commits.keys()]
    const worker = async () => {
        for (let oid = queue.shift(); oid; oid = queue.shift()) {
            const data = await github.rest<RestCommit>(`/repos/${owner}/${name}/commits/${oid}?per_page=300`)
            const files = data.files ?? []
            details[oid] = {
                message: data.commit.message,
                files: files.map((file) => ({
                    path: file.filename,
                    previousPath: file.previous_filename ?? null,
                    status: file.status,
                    additions: file.additions,
                    deletions: file.deletions,
                    patch: file.patch && file.patch.length <= maxPatch ? file.patch : null,
                })),
                truncated: files.length >= 300,
            }
        }
    }
    await Promise.all(Array.from({ length: parallelRequests }, worker))

    return {
        repository: nameWithOwner,
        description: repository.description,
        recordedAt: new Date().toISOString(),
        defaultBranch,
        branches,
        tags,
        commits: [...commits.values()].sort((a, b) => b.date.localeCompare(a.date)),
        details,
    }
}

// Where the build keeps the models and the lines it translated, from one build to the next (the
// workflow of the Pages caches this folder).
const translationsCache = process.env.TRAMA_TRANSLATIONS_CACHE ?? '.cache/translations'

/**
 * The plugin of Vite that records the demo as the build starts (never for a check or the server of
 * development), writes it in demo.json with its translations in demo-translations.json, and names
 * its repository in the page (<meta name="trama-demo">), which the app reads to offer the demo.
 */
export function demo(): Plugin {
    let recorded: DemoData | null = null
    let translations: DemoTranslations | null = null
    return {
        name: 'trama-demo',
        apply: 'build',
        async buildStart() {
            const token = process.env.GITHUB_TOKEN ?? ''
            if (!token) {
                return
            }
            try {
                recorded = await recordDemo(token)
                this.info(`${recorded.commits.length} commits of ${recorded.repository} recorded`)
            } catch (error) {
                this.warn(`not recorded (${error instanceof Error ? error.message : String(error)})`)
                return
            }
            // Without its translations, the demo is translated in the page, as any repository.
            try {
                // Loaded only here: the models need nothing of it for any other command of Vite.
                const { translateDemo } = await import('./demoTranslations')
                translations = await translateDemo(recorded, translationsCache)
                this.info('translated into every language of Trama')
            } catch (error) {
                this.warn(`not translated (${error instanceof Error ? error.message : String(error)})`)
            }
        },
        transformIndexHtml() {
            return recorded
                ? [{ tag: 'meta', attrs: { name: 'trama-demo', content: recorded.repository }, injectTo: 'head' }]
                : []
        },
        generateBundle() {
            if (recorded) {
                this.emitFile({ type: 'asset', fileName: 'demo.json', source: JSON.stringify(recorded) })
            }
            if (translations) {
                const source = JSON.stringify(translations)
                this.emitFile({ type: 'asset', fileName: 'demo-translations.json', source })
            }
        },
    }
}
