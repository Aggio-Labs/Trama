// layout.ts: puts the commits of a repository in the rows and the lanes of the graph. The rows are
// in topological order (a commit always above its parents), the newest first; each lane is a
// vertical line that follows a chain of first parents, and a merge or a fork joins two lanes.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Commit } from './history'

/** One row of the graph: its commit, its lane, and the lanes that go on below it. */
export interface Row {
    commit: Commit
    /** The lane of the commit. */
    column: number
    /** The colour of the lane of the commit. */
    color: number
    /** For each lane, the oid of the commit it leads to below this row, or null when it is free. */
    lanes: (string | null)[]
    /** For each lane, its colour. */
    colors: number[]
    /** For each lane, true when it starts at the commit of this row (a line to one of its parents). */
    fromCommit: boolean[]
}

/** The rows of the graph, and the widest number of lanes they use. */
export interface Layout {
    rows: Row[]
    width: number
}

/** Orders the commits and gives each one its lane. */
export function layout(commits: Iterable<Commit>): Layout {
    const ordered = topologicalOrder([...commits])
    const lanes: (string | null)[] = []
    const colors: number[] = []
    let nextColor = 0
    let width = 0
    const rows: Row[] = []

    for (const commit of ordered) {
        // The lanes that lead to this commit: the first is its own, the others merge into it.
        let column = -1
        for (let lane = 0; lane < lanes.length; lane++) {
            if (lanes[lane] === commit.oid) {
                if (column === -1) {
                    column = lane
                } else {
                    lanes[lane] = null
                }
            }
        }
        // No lane leads to it: it is the tip of a branch, in a new lane.
        if (column === -1) {
            column = freeLane(lanes)
            colors[column] = nextColor++
        }
        const color = colors[column]
        const fromCommit = lanes.map(() => false)

        // Its first parent goes on in its lane; each other parent joins the lane that already leads
        // to it, or opens a lane of its own.
        lanes[column] = commit.parents[0] ?? null
        fromCommit[column] = commit.parents.length > 0
        for (const parent of commit.parents.slice(1)) {
            const existing = lanes.indexOf(parent)
            if (existing !== -1) {
                fromCommit[existing] = true
                continue
            }
            const lane = freeLane(lanes)
            lanes[lane] = parent
            colors[lane] = nextColor++
            fromCommit[lane] = true
        }
        while (lanes.length > 0 && lanes[lanes.length - 1] === null) {
            lanes.pop()
        }
        width = Math.max(width, lanes.length, column + 1)
        rows.push({ commit, column, color, lanes: [...lanes], colors: colors.slice(0, lanes.length), fromCommit })
    }
    return { rows, width }
}

// The first free lane, or a new one at the right.
function freeLane(lanes: (string | null)[]): number {
    const free = lanes.indexOf(null)
    if (free !== -1) {
        return free
    }
    lanes.push(null)
    return lanes.length - 1
}

// Orders the commits so that each one comes before its parents, the newest first among those that
// can come next (Kahn's algorithm, with a heap on the date).
function topologicalOrder(commits: Commit[]): Commit[] {
    const byOid = new Map(commits.map((commit) => [commit.oid, commit]))
    const children = new Map<string, number>()
    for (const commit of commits) {
        for (const parent of commit.parents) {
            if (byOid.has(parent)) {
                children.set(parent, (children.get(parent) ?? 0) + 1)
            }
        }
    }
    const heap = new DateHeap()
    for (const commit of commits) {
        if (!children.has(commit.oid)) {
            heap.push(commit)
        }
    }
    const ordered: Commit[] = []
    let commit = heap.pop()
    while (commit) {
        ordered.push(commit)
        for (const parent of commit.parents) {
            const left = children.get(parent)
            if (left === undefined) {
                continue
            }
            if (left === 1) {
                children.delete(parent)
                heap.push(byOid.get(parent)!)
            } else {
                children.set(parent, left - 1)
            }
        }
        commit = heap.pop()
    }
    return ordered
}

// A binary heap of commits, the newest on top.
class DateHeap {
    private readonly items: Commit[] = []

    /** Adds a commit to the heap. */
    push(commit: Commit): void {
        const items = this.items
        items.push(commit)
        let index = items.length - 1
        while (index > 0) {
            const parent = (index - 1) >> 1
            if (items[parent].date >= items[index].date) {
                break
            }
            ;[items[parent], items[index]] = [items[index], items[parent]]
            index = parent
        }
    }

    /** Takes the newest commit out of the heap, or undefined when it is empty. */
    pop(): Commit | undefined {
        const items = this.items
        const top = items[0]
        const last = items.pop()
        if (items.length > 0 && last) {
            items[0] = last
            let index = 0
            for (;;) {
                const left = index * 2 + 1
                const right = left + 1
                let largest = index
                if (left < items.length && items[left].date > items[largest].date) {
                    largest = left
                }
                if (right < items.length && items[right].date > items[largest].date) {
                    largest = right
                }
                if (largest === index) {
                    break
                }
                ;[items[largest], items[index]] = [items[index], items[largest]]
                index = largest
            }
        }
        return top
    }
}
