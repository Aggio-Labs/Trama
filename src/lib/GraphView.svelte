<!--
    GraphView.svelte: the graph of the commits, drawn on a canvas. Only the rows on the screen are
    drawn, so the graph keeps up with thousands of commits; near the end of the rows loaded, it asks
    for more (onneedmore). A click on a row picks its commit (onselect).

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import type { Branch, Commit } from './history'
    import type { Layout, Row } from './layout'

    interface Props {
        /** The rows and the lanes of the graph. */
        graph: Layout
        /** The branches, to label their tips. */
        branches: Branch[]
        /** The default branch, labelled apart. */
        defaultBranch: string
        /** True while older commits can still be loaded. */
        hasMore: boolean
        /** True while a page is being loaded. */
        loading: boolean
        /** Called when the graph scrolls near the end of the rows loaded. */
        onneedmore: () => void
        /** The oid of the commit picked, or an empty text. */
        selected: string
        /** Called with the commit clicked. */
        onselect: (commit: Commit) => void
    }

    let { graph, branches, defaultBranch, hasMore, loading, onneedmore, selected, onselect }: Props = $props()

    // The sizes of the graph, in CSS pixels.
    const rowHeight = 28
    const laneWidth = 14
    const dotRadius = 4
    const maxLanesShown = 24

    let scroller: HTMLDivElement
    let canvas: HTMLCanvasElement
    let scrollTop = $state(0)
    let viewWidth = $state(0)
    let viewHeight = $state(0)
    let hovered = $state(-1)
    let fontsReady = $state(0)

    // Draws again once the font is loaded, since the canvas drew with another one before.
    $effect(() => {
        void document.fonts.ready.then(() => fontsReady++)
    })

    // The names of the branches at each commit.
    const labels = $derived.by(() => {
        const byOid = new Map<string, string[]>()
        for (const branch of branches) {
            byOid.set(branch.oid, [...(byOid.get(branch.oid) ?? []), branch.name])
        }
        return byOid
    })

    const graphWidth = $derived(Math.min(Math.max(graph.width, 1), maxLanesShown) * laneWidth + laneWidth)

    // Redraws whenever what is shown changes.
    $effect(() => {
        void fontsReady
        draw(graph.rows, scrollTop, viewWidth, viewHeight, hovered, labels, selected)
    })

    // Asks for more commits when the end of the rows comes near the bottom of the screen.
    $effect(() => {
        const bottom = scrollTop + viewHeight
        if (hasMore && !loading && viewHeight > 0 && bottom > graph.rows.length * rowHeight - viewHeight) {
            onneedmore()
        }
    })

    // Reads the colours of app.css, so the graph follows the light and the dark mode.
    function palette(): {
        lanes: string[]
        text: string
        muted: string
        hover: string
        selected: string
        label: string
        head: string
    } {
        const style = getComputedStyle(canvas)
        const value = (name: string) => style.getPropertyValue(name).trim()
        return {
            lanes: Array.from({ length: 8 }, (_, index) => value(`--lane-${index}`)),
            text: value('--text'),
            muted: value('--text-muted'),
            hover: value('--row-hover'),
            selected: value('--row-selected'),
            label: value('--label-text'),
            head: value('--accent'),
        }
    }

    // Draws the rows on the screen, and the lines between them.
    function draw(
        rows: Row[],
        top: number,
        width: number,
        height: number,
        hover: number,
        names: Map<string, string[]>,
        picked: string,
    ) {
        if (!canvas || width === 0 || height === 0) {
            return
        }
        const ratio = window.devicePixelRatio || 1
        canvas.width = Math.round(width * ratio)
        canvas.height = Math.round(height * ratio)
        const context = canvas.getContext('2d')
        if (!context) {
            return
        }
        const colors = palette()
        const laneColor = (index: number) => colors.lanes[index % colors.lanes.length]
        const x = (lane: number) => laneWidth / 2 + 4 + Math.min(lane, maxLanesShown) * laneWidth
        const y = (row: number) => row * rowHeight + rowHeight / 2 - top

        context.setTransform(ratio, 0, 0, ratio, 0, 0)
        context.clearRect(0, 0, width, height)
        context.font = '13px "Space Grotesk", system-ui, sans-serif'
        context.textBaseline = 'middle'

        const first = Math.max(0, Math.floor(top / rowHeight) - 1)
        const last = Math.min(rows.length - 1, Math.ceil((top + height) / rowHeight))

        for (let index = first; index <= last; index++) {
            if (picked && rows[index].commit.oid === picked) {
                context.fillStyle = colors.selected
                context.fillRect(0, index * rowHeight - top, width, rowHeight)
            }
        }
        if (hover >= first && hover <= last) {
            context.fillStyle = colors.hover
            context.fillRect(0, hover * rowHeight - top, width, rowHeight)
        }

        // The lines from each row to the next: a lane goes straight down, or bends to the commit of
        // the next row when it leads to it; a lane that starts at a commit leaves from its dot.
        context.lineWidth = 2
        for (let index = Math.max(0, first - 1); index <= last && index < rows.length; index++) {
            const row = rows[index]
            const next = rows[index + 1]
            row.lanes.forEach((target, lane) => {
                if (target === null) {
                    return
                }
                const fromX = row.fromCommit[lane] ? x(row.column) : x(lane)
                const toX = next && next.commit.oid === target ? x(next.column) : x(lane)
                const y0 = y(index)
                const y1 = y(index + 1)
                context.strokeStyle = laneColor(row.colors[lane])
                context.beginPath()
                context.moveTo(fromX, y0)
                if (fromX === toX) {
                    context.lineTo(toX, y1)
                } else {
                    context.bezierCurveTo(fromX, y0 + rowHeight * 0.6, toX, y1 - rowHeight * 0.6, toX, y1)
                }
                context.stroke()
            })
        }

        // The dots, the labels of the branches and the text of each commit.
        for (let index = first; index <= last; index++) {
            const row = rows[index]
            const commit = row.commit
            const rowY = y(index)
            const isMerge = commit.parents.length > 1
            context.fillStyle = laneColor(row.color)
            context.beginPath()
            context.arc(x(row.column), rowY, isMerge ? dotRadius - 1 : dotRadius, 0, Math.PI * 2)
            context.fill()

            let textX = graphWidth + 8
            for (const name of names.get(commit.oid) ?? []) {
                const labelWidth = context.measureText(name).width + 12
                context.fillStyle = name === defaultBranch ? colors.head : laneColor(row.color)
                context.beginPath()
                context.roundRect(textX, rowY - 9, labelWidth, 18, 4)
                context.fill()
                context.fillStyle = colors.label
                context.fillText(name, textX + 6, rowY + 1)
                textX += labelWidth + 6
            }

            const date = new Date(commit.date).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            })
            const right = `${commit.author} · ${date} · ${commit.oid.slice(0, 7)}`
            const rightWidth = context.measureText(right).width
            context.fillStyle = colors.muted
            context.fillText(right, width - rightWidth - 12, rowY + 1)

            context.fillStyle = colors.text
            context.fillText(fit(context, commit.headline, width - rightWidth - 28 - textX), textX, rowY + 1)
        }
    }

    // Cuts a text to the width given, with an ellipsis.
    function fit(context: CanvasRenderingContext2D, text: string, width: number): string {
        if (width <= 0) {
            return ''
        }
        if (context.measureText(text).width <= width) {
            return text
        }
        let low = 0
        let high = text.length
        while (low < high) {
            const middle = Math.ceil((low + high) / 2)
            if (context.measureText(`${text.slice(0, middle)}…`).width <= width) {
                low = middle
            } else {
                high = middle - 1
            }
        }
        return `${text.slice(0, low)}…`
    }

    // The row under the pointer.
    function rowAt(event: MouseEvent): number {
        const box = scroller.getBoundingClientRect()
        const index = Math.floor((event.clientY - box.top + scroller.scrollTop) / rowHeight)
        return index >= 0 && index < graph.rows.length ? index : -1
    }

    // Picks the commit of the row clicked.
    function pick(event: MouseEvent) {
        const index = rowAt(event)
        if (index !== -1) {
            onselect(graph.rows[index].commit)
        }
    }
</script>

<div
    class="graph-scroller"
    bind:this={scroller}
    bind:clientWidth={viewWidth}
    bind:clientHeight={viewHeight}
    onscroll={() => (scrollTop = scroller.scrollTop)}
    onmousemove={(event) => (hovered = rowAt(event))}
    onmouseleave={() => (hovered = -1)}
    onclick={pick}
    role="presentation"
>
    <canvas
        class="graph-canvas"
        bind:this={canvas}
        style:width="{viewWidth}px"
        style:height="{viewHeight}px"
        aria-label="The graph of the commits: {graph.rows.length} commits loaded"
    ></canvas>
    <div
        class="graph-spacer"
        style:height="{graph.rows.length * rowHeight + (hasMore ? rowHeight : 0)}px"
        style:margin-top="-{viewHeight}px"
    ></div>
</div>
<p class="graph-status">
    {graph.rows.length} commits, {branches.length} branches
    {#if loading}· loading…{:else if !hasMore}· the whole history{/if}
</p>
