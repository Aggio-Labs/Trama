// details.ts: what Trama shows of one commit (its message and the files it changed, with their
// differences, from the REST API of GitHub) and the history of one file (the commits that changed
// it, from the GraphQL API). Read only, like the rest of Trama.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { DemoSource } from './demo'
import { GitHubError, query, rest, type TokenSource } from './github'
import { t } from './i18n.svelte'
import type { Commit } from './history'

/** A file changed by a commit. */
export interface ChangedFile {
    path: string
    /** The path before a rename, when the file was renamed. */
    previousPath: string | null
    status: 'added' | 'removed' | 'modified' | 'renamed' | 'copied' | 'changed' | 'unchanged'
    additions: number
    deletions: number
    /** The differences in the unified format, or null for a binary or too large file. */
    patch: string | null
}

/** A commit with its whole message and the files it changed. */
export interface CommitDetails {
    oid: string
    message: string
    author: string
    date: string
    url: string
    parents: string[]
    files: ChangedFile[]
    /** True when GitHub gave only the first files of a very large commit. */
    truncated: boolean
}

// The most files GitHub gives in one answer for a commit.
const filesPerPage = 300

interface RestCommit {
    sha: string
    html_url: string
    commit: { message: string; author: { name: string; date: string } | null; committer: { date: string } | null }
    author: { login: string } | null
    parents: { sha: string }[]
    files?: {
        filename: string
        previous_filename?: string
        status: ChangedFile['status']
        additions: number
        deletions: number
        patch?: string
    }[]
}

/** Returns the message and the changed files of a commit. */
export async function fetchCommitDetails(token: TokenSource, owner: string, name: string, oid: string): Promise<CommitDetails> {
    if (token instanceof DemoSource) {
        return demoCommitDetails(token, oid)
    }
    const data = await rest<RestCommit>(token, `/repos/${owner}/${name}/commits/${oid}?per_page=${filesPerPage}`)
    const files = data.files ?? []
    return {
        oid: data.sha,
        message: data.commit.message,
        author: data.author?.login ?? data.commit.author?.name ?? 'unknown',
        date: data.commit.committer?.date ?? data.commit.author?.date ?? '',
        url: data.html_url,
        parents: data.parents.map((parent) => parent.sha),
        files: files.map((file) => ({
            path: file.filename,
            previousPath: file.previous_filename ?? null,
            status: file.status,
            additions: file.additions,
            deletions: file.deletions,
            patch: file.patch ?? null,
        })),
        truncated: files.length >= filesPerPage,
    }
}

// The message and the changed files of a commit of the demo.
function demoCommitDetails(demo: DemoSource, oid: string): CommitDetails {
    const commit = demo.commit(oid)
    const details = demo.details(oid)
    if (!commit || !details) {
        throw new GitHubError(t('demo.outside'))
    }
    return {
        oid,
        message: details.message,
        author: commit.author,
        date: commit.date,
        url: commit.url,
        parents: commit.parents,
        files: details.files,
        truncated: details.truncated,
    }
}

/** One page of the history of a file: the commits that changed it, the newest first. */
export interface FileHistoryPage {
    commits: Commit[]
    cursor: string | null
    hasMore: boolean
}

/** Returns the commits that changed a file, going back from a commit, a page at a time. */
export async function fetchFileHistory(
    token: TokenSource,
    owner: string,
    name: string,
    fromOid: string,
    path: string,
    after: string | null = null,
): Promise<FileHistoryPage> {
    if (token instanceof DemoSource) {
        return { commits: token.fileHistory(fromOid, path), cursor: null, hasMore: false }
    }
    const data = await query<{
        repository: {
            object: {
                history: {
                    pageInfo: { hasNextPage: boolean; endCursor: string | null }
                    nodes: {
                        oid: string
                        messageHeadline: string
                        committedDate: string
                        url: string
                        author: { name: string | null; avatarUrl: string | null; user: { login: string } | null } | null
                        parents: { nodes: { oid: string }[] }
                    }[]
                }
            } | null
        } | null
    }>(
        token,
        `query($owner: String!, $name: String!, $oid: GitObjectID!, $path: String!, $after: String) {
            repository(owner: $owner, name: $name) {
                object(oid: $oid) {
                    ... on Commit {
                        history(first: 50, path: $path, after: $after) {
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
        { owner, name, oid: fromOid, path, after },
    )
    const history = data.repository?.object?.history
    if (!history) {
        return { commits: [], cursor: null, hasMore: false }
    }
    return {
        commits: history.nodes.map((node) => ({
            oid: node.oid,
            parents: node.parents.nodes.map((parent) => parent.oid),
            headline: node.messageHeadline,
            author: node.author?.user?.login ?? node.author?.name ?? 'unknown',
            avatar: node.author?.avatarUrl ?? null,
            date: node.committedDate,
            url: node.url,
        })),
        cursor: history.pageInfo.endCursor,
        hasMore: history.pageInfo.hasNextPage,
    }
}

/** One line of a difference, with its numbers in the old and the new file. */
export interface DiffLine {
    kind: 'hunk' | 'added' | 'removed' | 'context' | 'note'
    text: string
    oldNumber: number | null
    newNumber: number | null
}

/** Reads a patch in the unified format into its lines, numbered. */
export function parsePatch(patch: string): DiffLine[] {
    const lines: DiffLine[] = []
    let oldNumber = 0
    let newNumber = 0
    for (const raw of patch.split('\n')) {
        const hunk = /^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(raw)
        if (hunk) {
            oldNumber = Number(hunk[1])
            newNumber = Number(hunk[2])
            lines.push({ kind: 'hunk', text: raw, oldNumber: null, newNumber: null })
        } else if (raw.startsWith('+')) {
            lines.push({ kind: 'added', text: raw.slice(1), oldNumber: null, newNumber: newNumber++ })
        } else if (raw.startsWith('-')) {
            lines.push({ kind: 'removed', text: raw.slice(1), oldNumber: oldNumber++, newNumber: null })
        } else if (raw.startsWith('\\')) {
            lines.push({ kind: 'note', text: raw.slice(2), oldNumber: null, newNumber: null })
        } else {
            lines.push({ kind: 'context', text: raw.slice(1), oldNumber: oldNumber++, newNumber: newNumber++ })
        }
    }
    return lines
}
