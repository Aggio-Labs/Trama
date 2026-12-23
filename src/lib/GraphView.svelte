<!--
    GraphView.svelte: the graph of the commits, drawn on a canvas. Only the rows on the screen are
    drawn, so the graph keeps up with thousands of commits; near the end of the rows loaded, it asks
    for more (onneedmore). A click on a row picks its commit (onselect).

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { untrack } from 'svelte'
    import type { Branch, Commit, Tag } from './history'
    import { formatDate, language, t } from './i18n.svelte'
    import type { Layout, Row } from './layout'
    import { headlineKey, headlines, headlineWork, requestHeadlines, translation } from './translation.svelte'

    interface Props {
        /** The rows and the lanes of the graph. */
        graph: Layout
        /** The branches, to label their tips. */
        branches: Branch[]
        /** The tags, to label the commits they name. */
        tags: Tag[]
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

    let { graph, branches, tags, defaultBranch, hasMore, loading, onneedmore, selected, onselect }: Props = $props()

    // The sizes of the graph, in CSS pixels: the column of the branches and tags at the left, then
    // the lanes, then the text of each commit.
    const rowHeight = 30
    const laneWidth = 26
    const avatarRadius = 11
    const mergeRadius = 5
    const refColumnWidth = 168
    const maxLanesShown = 24

    let scroller: HTMLDivElement
    let canvas: HTMLCanvasElement
    let scrollTop = $state(0)
    let viewWidth = $state(0)
    let viewHeight = $state(0)
    let hovered = $state(-1)
    let fontsReady = $state(0)
    let picturesLoaded = $state(0)

    // The pictures of the authors, loaded once each; a picture that fails is drawn as an initial.
    const pictures = new Map<string, HTMLImageElement | null>()

    // Draws again once the font is loaded, since the canvas drew with another one before.
    $effect(() => {
        void document.fonts.ready.then(() => fontsReady++)
    })

    /** A name shown at a commit: a branch or a tag. */
    interface Label {
        name: string
        kind: 'default' | 'branch' | 'tag'
    }

    // The branches and the tags at each commit, the default branch first, then the branches, then
    // the tags.
    const labels = $derived.by(() => {
        const byOid = new Map<string, Label[]>()
        const add = (oid: string, label: Label) => byOid.set(oid, [...(byOid.get(oid) ?? []), label])
        for (const branch of branches) {
            add(branch.oid, { name: branch.name, kind: branch.name === defaultBranch ? 'default' : 'branch' })
        }
        for (const tag of tags) {
            add(tag.oid, { name: tag.name, kind: 'tag' })
        }
        for (const list of byOid.values()) {
            const order = { default: 0, branch: 1, tag: 2 }
            list.sort((left, right) => order[left.kind] - order[right.kind])
        }
        return byOid
    })

    const graphWidth = $derived(Math.min(Math.max(graph.width, 1), maxLanesShown) * laneWidth + 8)

    // Redraws whenever what is shown changes.
    $effect(() => {
        void fontsReady
        void picturesLoaded
        void language()
        draw(graph.rows, scrollTop, viewWidth, viewHeight, hovered, labels, selected)
    })

    // Asks for the headlines on the screen translated, while the button of the bar asks for it.
    $effect(() => {
        if (!translation.on || viewHeight === 0) {
            return
        }
        const first = Math.max(0, Math.floor(scrollTop / rowHeight))
        const last = Math.min(graph.rows.length, Math.ceil((scrollTop + viewHeight) / rowHeight) + 1)
        const commits = graph.rows.slice(first, last).map((row) => row.commit)
        const code = language()
        untrack(() => requestHeadlines(commits, code))
    })

    // The font of the headlines.
    const headlineFont = '15px "Space Grotesk", system-ui, sans-serif'
    // The font of the names of the branches and tags, and of the dates.
    const smallFont = '14px "Space Grotesk", system-ui, sans-serif'

    // The headline of a commit as shown: translated when the button asks for it and it is done.
    function shownHeadline(commit: Commit): string {
        return translation.on ? (headlines.get(headlineKey(language(), commit.oid)) ?? commit.headline) : commit.headline
    }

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
        headLabel: string
        background: string
        surface: string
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
            head: value('--action'),
            headLabel: value('--action-text'),
            background: value('--background'),
            surface: value('--surface'),
        }
    }

    // The picture of an author, once it is loaded; starts loading it the first time.
    function picture(url: string | null): HTMLImageElement | null {
        if (!url) {
            return null
        }
        if (!pictures.has(url)) {
            pictures.set(url, null)
            const image = new Image()
            image.onload = () => {
                pictures.set(url, image)
                picturesLoaded++
            }
            image.src = url
        }
        return pictures.get(url) ?? null
    }

    // Draws the rows on the screen, and the lines between them.
    function draw(
        rows: Row[],
        top: number,
        width: number,
        height: number,
        hover: number,
        names: Map<string, Label[]>,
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
        const x = (lane: number) => refColumnWidth + laneWidth / 2 + 4 + Math.min(lane, maxLanesShown) * laneWidth
        const y = (row: number) => row * rowHeight + rowHeight / 2 - top

        context.setTransform(ratio, 0, 0, ratio, 0, 0)
        context.clearRect(0, 0, width, height)
        context.font = headlineFont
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

        // A band of the colour of its lane behind each row, from its dot to its headline, with a
        // solid edge at the headline: it fills the room between the graph and the text, and ties
        // each headline to its dot.
        const textX = refColumnWidth + graphWidth + 8
        for (let index = first; index <= last; index++) {
            const row = rows[index]
            const bandX = x(row.column)
            const rowTop = index * rowHeight - top
            context.fillStyle = laneColor(row.color)
            context.globalAlpha = 0.14
            context.fillRect(bandX, rowTop + 1, textX - 6 - bandX, rowHeight - 2)
            context.globalAlpha = 1
            context.fillRect(textX - 9, rowTop + 1, 3, rowHeight - 2)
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

        for (let index = first; index <= last; index++) {
            const row = rows[index]
            const commit = row.commit
            const rowY = y(index)
            const dotX = x(row.column)
            const color = laneColor(row.color)
            const isMerge = commit.parents.length > 1

            // The branches and the tags, in the column at the left, joined to the dot of their commit.
            const here = names.get(commit.oid) ?? []
            if (here.length > 0) {
                drawLabels(context, here, rowY, dotX - (isMerge ? mergeRadius : avatarRadius), color, colors)
            }

            // The dot: the picture of the author in a ring of the colour of its lane; a merge is a
            // small dot, as it has no change of its own.
            if (isMerge) {
                context.fillStyle = color
                context.beginPath()
                context.arc(dotX, rowY, mergeRadius, 0, Math.PI * 2)
                context.fill()
            } else {
                drawAvatar(context, commit, dotX, rowY, color, colors.label)
            }

            // Only the date at the right, always whole: the headline is cut instead.
            context.font = smallFont
            const right = formatDate(commit.date)
            const rightWidth = context.measureText(right).width
            context.fillStyle = colors.muted
            context.fillText(right, width - rightWidth - 12, rowY + 1)
            context.font = headlineFont

            // A headline translated is in italics, so it is never taken for what the author wrote.
            const headline = shownHeadline(commit)
            const translated = headline !== commit.headline
            if (translated) {
                context.font = `italic ${headlineFont}`
            }
            context.fillStyle = colors.text
            context.fillText(fit(context, headline, width - rightWidth - 28 - textX), textX, rowY + 1)
            if (translated) {
                context.font = headlineFont
            }
        }
    }

    // Draws the first label of a commit in the column at the left, the count of the others beside
    // it, and the line that joins them to the dot of the commit.
    function drawLabels(
        context: CanvasRenderingContext2D,
        here: Label[],
        rowY: number,
        dotLeft: number,
        laneColour: string,
        colors: ReturnType<typeof palette>,
    ) {
        context.font = smallFont
        const label = here[0]
        const more = here.length > 1 ? `+${here.length - 1}` : ''
        const moreWidth = more ? context.measureText(more).width + 10 : 0
        const left = 6
        const maxText = refColumnWidth - left - 12 - 12 - (more ? moreWidth + 4 : 0)
        const text = fit(context, label.name, maxText)
        const pillWidth = context.measureText(text).width + 12
        const pillRight = refColumnWidth - 12
        const pillLeft = pillRight - pillWidth - (more ? moreWidth + 4 : 0)
        const fill = label.kind === 'default' ? colors.head : laneColour

        context.strokeStyle = fill
        context.lineWidth = 2
        context.beginPath()
        context.moveTo(pillRight, rowY)
        context.lineTo(dotLeft, rowY)
        context.stroke()

        context.beginPath()
        context.roundRect(pillLeft, rowY - 10, pillWidth, 20, label.kind === 'tag' ? 10 : 4)
        if (label.kind === 'tag') {
            context.fillStyle = colors.background
            context.fill()
            context.lineWidth = 1.5
            context.stroke()
            context.fillStyle = colors.text
        } else {
            context.fillStyle = fill
            context.fill()
            context.fillStyle = label.kind === 'default' ? colors.headLabel : colors.label
        }
        context.fillText(text, pillLeft + 6, rowY + 1)

        if (more) {
            const moreLeft = pillLeft + pillWidth + 4
            context.fillStyle = colors.surface
            context.beginPath()
            context.roundRect(moreLeft, rowY - 10, moreWidth, 20, 4)
            context.fill()
            context.fillStyle = colors.muted
            context.fillText(more, moreLeft + 5, rowY + 1)
        }
        context.font = headlineFont
    }

    // Draws the picture of the author of a commit in a ring of the colour of its lane, or the initial
    // of the author while the picture loads or when there is none.
    function drawAvatar(
        context: CanvasRenderingContext2D,
        commit: Commit,
        dotX: number,
        rowY: number,
        ringColour: string,
        initialColour: string,
    ) {
        context.fillStyle = ringColour
        context.beginPath()
        context.arc(dotX, rowY, avatarRadius, 0, Math.PI * 2)
        context.fill()
        const image = picture(commit.avatar)
        const inner = avatarRadius - 2
        if (image) {
            context.save()
            context.beginPath()
            context.arc(dotX, rowY, inner, 0, Math.PI * 2)
            context.clip()
            context.drawImage(image, dotX - inner, rowY - inner, inner * 2, inner * 2)
            context.restore()
        } else {
            context.save()
            context.fillStyle = initialColour
            context.font = '600 11px "Space Grotesk", system-ui, sans-serif'
            context.textAlign = 'center'
            context.fillText(commit.author.slice(0, 1).toUpperCase(), dotX, rowY + 1)
            context.restore()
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
        aria-label={t('graph.label', { count: graph.rows.length })}
    ></canvas>
    <div
        class="graph-spacer"
        style:height="{graph.rows.length * rowHeight + (hasMore ? rowHeight : 0)}px"
        style:margin-top="-{viewHeight}px"
    ></div>
</div>
<p class="graph-status">
    {t('graph.commits', { count: graph.rows.length })}, {t('graph.branches', { count: branches.length })},
    {t('graph.tags', { count: tags.length })}
    {#if loading}· {t('graph.loading')}{:else if !hasMore}· {t('graph.whole')}{/if}
    {#if translation.on}
        {#if headlineWork.failed}· {t('translate.failed')}
        {:else if headlineWork.downloaded !== null && headlineWork.downloaded < 1}
            · {t('translate.downloading', { percent: Math.round(headlineWork.downloaded * 100) })}
        {:else if headlineWork.busy}· {t('translate.working')}{/if}
        · {t('translate.italics')}
    {/if}
</p>
