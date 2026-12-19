// demoData.ts: the shape of the demo of Trama, the history of a public repository recorded by the
// build (demo.ts at the root) into demo.json, and shown without signing in. Types only, so the build
// reads them without the rest of the app.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

/** A commit of the demo, as the graph shows it (the Commit of history.ts). */
export interface DemoCommit {
    oid: string
    parents: string[]
    headline: string
    author: string
    avatar: string | null
    date: string
    url: string
}

/** A file changed by a commit of the demo (the ChangedFile of details.ts). */
export interface DemoFile {
    path: string
    previousPath: string | null
    status: 'added' | 'removed' | 'modified' | 'renamed' | 'copied' | 'changed' | 'unchanged'
    additions: number
    deletions: number
    patch: string | null
}

/** What the panel shows of a commit of the demo, beyond what the graph has. */
export interface DemoDetails {
    message: string
    files: DemoFile[]
    truncated: boolean
}

/** The whole demo: a repository, its branches, its tags, its commits and their changes. */
export interface DemoData {
    /** The repository recorded, as owner/name. */
    repository: string
    description: string | null
    /** When the build recorded it, in ISO 8601. */
    recordedAt: string
    defaultBranch: string
    /** Every branch, the default one first. */
    branches: { name: string; oid: string }[]
    tags: { name: string; oid: string }[]
    /** Every commit, the newest first. */
    commits: DemoCommit[]
    /** The changes of each commit, by its oid. */
    details: Record<string, DemoDetails>
}
