// history.ts: loads the branches and the commits of a repository from GitHub, a page at a time, as
// the graph scrolls. The default branch is the backbone: it is paged to its first commit; each other
// branch is paged until it reaches a commit already loaded, which is where it left another branch.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { DemoSource } from './demo'
import { GitHubError, query, type TokenSource } from './github'
import { t } from './i18n.svelte'

/** A commit, with what the graph shows of it. */
export interface Commit {
    oid: string
    parents: string[]
    headline: string
    author: string
    /** The picture of the author on GitHub (or from Gravatar), or null. */
    avatar: string | null
    date: string
    url: string
}

/** A branch and the commit at its tip. */
export interface Branch {
    name: string
    oid: string
}

/** A tag and the commit it names. */
export type Tag = Branch

/** Where the loading of one branch stands. */
interface Tip {
    oid: string
    cursor: string | null
    done: boolean
    isDefault: boolean
    // The date of the oldest commit loaded from this tip.
    lastDate: string
}

// The commits asked for each branch in a request, and the branches in a request.
const pageSize = 60
const tipsPerRequest = 12

// What the graph needs of each commit.
const commitFields = `
    oid
    messageHeadline
    committedDate
    url
    author { name avatarUrl(size: 48) user { login } }
    parents(first: 8) { nodes { oid } }
`

interface CommitNode {
    oid: string
    messageHeadline: string
    committedDate: string
    url: string
    author: { name: string | null; avatarUrl: string | null; user: { login: string } | null } | null
    parents: { nodes: { oid: string }[] }
}

interface HistoryPage {
    history: { pageInfo: { hasNextPage: boolean; endCursor: string | null }; nodes: CommitNode[] }
}

/** The branches and the commits of one repository, loaded as they are asked for. */
export class RepositoryHistory {
    readonly owner: string
    readonly name: string
    /** The name of the default branch, once the branches are loaded. */
    defaultBranch = ''
    /** Every branch, the default one first. */
    branches: Branch[] = []
    /** Every tag that names a commit, the newest first. */
    tags: Tag[] = []
    /** Every commit loaded, by its oid. */
    readonly commits = new Map<string, Commit>()

    private readonly token: TokenSource
    private tips: Tip[] = []
    // The date of the oldest commit of the default branch loaded: other branches are not paged
    // deeper than it, so the graph has no hole between them.
    private frontier = ''

    /** Makes the history of the repository owner/name, read with the token of the user. */
    constructor(token: TokenSource, owner: string, name: string) {
        this.token = token
        this.owner = owner
        this.name = name
    }

    /** True while some branch still has older commits to load. */
    get hasMore(): boolean {
        return this.tips.some((tip) => !tip.done)
    }

    /** Loads the branches of the repository and the first page of each. */
    async start(): Promise<void> {
        if (this.token instanceof DemoSource) {
            this.startDemo(this.token)
            return
        }
        const data = await query<{
            repository: {
                defaultBranchRef: { name: string; target: { oid: string } } | null
                refs: { nodes: { name: string; target: { oid: string } }[] }
                tags: { nodes: { name: string; target: { oid: string; target?: { oid: string } } }[] }
            } | null
        }>(
            this.token,
            `query($owner: String!, $name: String!) {
                repository(owner: $owner, name: $name) {
                    defaultBranchRef { name target { oid } }
                    refs(refPrefix: "refs/heads/", first: 100,
                         orderBy: { field: TAG_COMMIT_DATE, direction: DESC }) {
                        nodes { name target { oid } }
                    }
                    tags: refs(refPrefix: "refs/tags/", first: 100,
                               orderBy: { field: TAG_COMMIT_DATE, direction: DESC }) {
                        nodes { name target { oid ... on Tag { target { oid } } } }
                    }
                }
            }`,
            { owner: this.owner, name: this.name },
        )
        if (!data.repository) {
            throw new GitHubError(t('error.repositoryNotFound', { name: `${this.owner}/${this.name}` }))
        }
        const repository = data.repository
        this.defaultBranch = repository.defaultBranchRef?.name ?? ''
        const others = repository.refs.nodes.filter((ref) => ref.name !== this.defaultBranch)
        this.branches = [
            ...(repository.defaultBranchRef ? [{ name: this.defaultBranch, oid: repository.defaultBranchRef.target.oid }] : []),
            ...others.map((ref) => ({ name: ref.name, oid: ref.target.oid })),
        ]
        // An annotated tag names a tag object, which names the commit.
        this.tags = repository.tags.nodes.map((ref) => ({ name: ref.name, oid: ref.target.target?.oid ?? ref.target.oid }))
        const seen = new Set<string>()
        this.tips = []
        for (const [index, branch] of this.branches.entries()) {
            if (!seen.has(branch.oid)) {
                seen.add(branch.oid)
                this.tips.push({
                    oid: branch.oid,
                    cursor: null,
                    done: false,
                    isDefault: index === 0 && !!repository.defaultBranchRef,
                    lastDate: '',
                })
            }
        }
        await this.loadMore()
    }

    /** Loads the next page of the branches that have more, the default branch first. */
    async loadMore(): Promise<void> {
        const open = this.tips.filter((tip) => !tip.done && (tip.isDefault || tip.cursor === null || this.isAboveFrontier(tip)))
        const batch = open.slice(0, tipsPerRequest)
        if (batch.length === 0) {
            // Only branches deeper than the default branch are left: let them go on alone.
            this.frontier = ''
            if (this.hasMore) {
                await this.loadMore()
            }
            return
        }
        const fields = batch.map((tip, index) => {
            const after = tip.cursor ? `, after: ${JSON.stringify(tip.cursor)}` : ''
            return `t${index}: object(oid: ${JSON.stringify(tip.oid)}) {
                ... on Commit {
                    history(first: ${pageSize}${after}) {
                        pageInfo { hasNextPage endCursor }
                        nodes { ${commitFields} }
                    }
                }
            }`
        })
        const data = await query<{ repository: Record<string, HistoryPage | null> }>(
            this.token,
            `query($owner: String!, $name: String!) {
                repository(owner: $owner, name: $name) { ${fields.join('\n')} }
            }`,
            { owner: this.owner, name: this.name },
        )
        const known = new Set(this.commits.keys())
        batch.forEach((tip, index) => {
            const page = data.repository[`t${index}`]
            if (!page) {
                tip.done = true
                return
            }
            let reachedKnown = false
            for (const node of page.history.nodes) {
                if (known.has(node.oid)) {
                    reachedKnown = true
                    continue
                }
                this.commits.set(node.oid, toCommit(node))
            }
            tip.cursor = page.history.pageInfo.endCursor
            const last = page.history.nodes.at(-1)
            if (last) {
                tip.lastDate = last.committedDate
                if (tip.isDefault) {
                    this.frontier = last.committedDate
                }
            }
            tip.done = !page.history.pageInfo.hasNextPage || (reachedKnown && !tip.isDefault)
        })
    }

    // Loads the whole history of the demo at once: it is small, and already in the page.
    private startDemo(demo: DemoSource) {
        if (!demo.shows(this.owner, this.name)) {
            throw new GitHubError(t('demo.onlyRepository', { name: demo.data.repository }))
        }
        this.defaultBranch = demo.data.defaultBranch
        this.branches = demo.data.branches
        this.tags = demo.data.tags
        for (const commit of demo.data.commits) {
            this.commits.set(commit.oid, commit)
        }
        this.tips = []
    }

    // True when the oldest commit loaded from the tip is newer than the frontier of the default branch.
    private isAboveFrontier(tip: Tip): boolean {
        return !this.frontier || !tip.lastDate || tip.lastDate > this.frontier
    }
}

// Turns a commit of the API into a commit of the graph.
function toCommit(node: CommitNode): Commit {
    return {
        oid: node.oid,
        parents: node.parents.nodes.map((parent) => parent.oid),
        headline: node.messageHeadline,
        author: node.author?.user?.login ?? node.author?.name ?? 'unknown',
        avatar: node.author?.avatarUrl ?? null,
        date: node.committedDate,
        url: node.url,
    }
}
