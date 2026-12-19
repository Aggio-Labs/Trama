// demo.ts: the demo of Trama, for a visitor who has not signed in yet. It loads demo.json, the
// history of a public repository recorded by the build, and answers from it what GitHub answers
// otherwise: the branches and the commits, the changes of a commit, the history of a file.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { DemoCommit, DemoData, DemoDetails } from './demoData'
import { giveTranslations, type CachedTranslation } from './translationCache'

/** The repository the demo shows (owner/name), or an empty text when this build has no demo. */
export const demoRepository: string =
    document.querySelector<HTMLMetaElement>('meta[name="trama-demo"]')?.content ?? ''

/** The demo loaded, which stands in for the token of a user in every request of the app. */
export class DemoSource {
    readonly data: DemoData
    private readonly byOid: Map<string, DemoCommit>

    /** Makes the demo of the data recorded by the build. */
    constructor(data: DemoData) {
        this.data = data
        this.byOid = new Map(data.commits.map((commit) => [commit.oid, commit]))
    }

    /** The commit of an oid, if the demo has it. */
    commit(oid: string): DemoCommit | undefined {
        return this.byOid.get(oid)
    }

    /** The changes of a commit, if the demo has them. */
    details(oid: string): DemoDetails | undefined {
        return this.data.details[oid]
    }

    /** True when the demo shows the repository owner/name. */
    shows(owner: string, name: string): boolean {
        return this.data.repository.toLowerCase() === `${owner}/${name}`.toLowerCase()
    }

    /** The commits that changed a file, going back from a commit, the newest first. */
    fileHistory(fromOid: string, path: string): DemoCommit[] {
        // Every commit reached from fromOid by its parents.
        const reached = new Set<string>()
        const stack = [fromOid]
        for (let oid = stack.pop(); oid; oid = stack.pop()) {
            if (!reached.has(oid)) {
                reached.add(oid)
                stack.push(...(this.byOid.get(oid)?.parents ?? []))
            }
        }
        // Back from the newest, following the file through its renames; a merge is left out, as git
        // log leaves it out of the history of a file.
        const history: DemoCommit[] = []
        let current = path
        for (const commit of this.data.commits) {
            if (!reached.has(commit.oid) || commit.parents.length > 1) {
                continue
            }
            const file = this.data.details[commit.oid]?.files.find((changed) => changed.path === current)
            if (file) {
                history.push(commit)
                if (file.previousPath) {
                    current = file.previousPath
                }
            }
        }
        return history
    }
}

/**
 * Loads the demo recorded by the build, and its translations into every language of Trama, which show
 * at once; without them, the demo is translated in the page.
 */
export async function loadDemo(): Promise<DemoSource> {
    const [response, translations] = await Promise.all([
        fetch('./demo.json'),
        fetch('./demo-translations.json').catch(() => null),
    ])
    if (!response.ok) {
        throw new Error(`demo.json: ${response.status}`)
    }
    if (translations?.ok) {
        try {
            giveTranslations((await translations.json()) as Record<string, Record<string, CachedTranslation>>)
        } catch {
            // Unreadable translations: the page translates the demo itself.
        }
    }
    return new DemoSource((await response.json()) as DemoData)
}
