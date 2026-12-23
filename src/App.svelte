<!--
    App.svelte: the app of Trama. It signs the user in, lets them pick a repository, then shows the
    graph of its commits. The repository open is in the address (#/owner/name), so a link opens it.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { onMount, untrack } from 'svelte'
    import { appMenu } from './lib/appMenu'
    import * as auth from './lib/auth'
    import {
        fetchRecentHeadlines,
        fetchRepositories,
        fetchViewer,
        GitHubError,
        type RepositorySummary,
        type TokenSource,
        type Viewer,
    } from './lib/github'
    import CommitPanel from './lib/CommitPanel.svelte'
    import { DemoSource, loadDemo } from './lib/demo'
    import GraphView from './lib/GraphView.svelte'
    import { language, messages, t } from './lib/i18n.svelte'
    import { prepareHeadlines, translation } from './lib/translation.svelte'
    import LanguagePicker from './lib/LanguagePicker.svelte'
    import TranslateToggle from './lib/TranslateToggle.svelte'
    import { RepositoryHistory } from './lib/history'
    import { layout, type Layout } from './lib/layout'
    import RepoPicker from './lib/RepoPicker.svelte'
    import RepoSwitcher from './lib/RepoSwitcher.svelte'
    import SignIn from './lib/SignIn.svelte'

    // Where a personal access token is kept in this browser, when the build has no GitHub App
    // (a copy built without its settings, to try it).
    const tokenKey = 'trama.token'

    // Where the repositories opened lately are kept in this browser, the last first.
    const recentKey = 'trama.recent'
    const recentCount = 8

    // Where the width of the panel of a commit is kept in this browser, once the user dragged it,
    // and the narrowest the panel and the graph may get.
    const panelWidthKey = 'trama.panelWidth'
    const panelMinWidth = 320
    const graphMinWidth = 320
    // How far a press of an arrow key moves the edge of the panel.
    const panelStep = 32

    // The token of the user: from the sign-in with GitHub (renewed as it expires), or typed.
    let token = $state<TokenSource>(auth.appConfigured ? auth.accessToken : (localStorage.getItem(tokenKey) ?? ''))
    let viewer = $state<Viewer | null>(null)
    let signInError = $state('')
    let signingIn = $state(false)
    // True while the user looks at the demo, not signed in.
    const inDemo = $derived(token instanceof DemoSource)

    let repositories = $state<RepositorySummary[] | null>(null)
    let recent = $state<string[]>(readRecent())
    let route = $state(readRoute())

    let history = $state<RepositoryHistory | null>(null)
    let graph = $state<Layout>({ rows: [], width: 0 })
    let loading = $state(false)
    let hasMore = $state(false)
    let repositoryError = $state('')
    let selected = $state('')
    // The width of the panel of a commit in pixels, or 0 for its width by default.
    let panelWidth = $state(readPanelWidth())
    // The view of a repository, to measure it while the edge of the panel is dragged.
    let repositoryView = $state<HTMLElement>()
    // The drag of the edge of the panel going on: where it started, and the width then.
    let drag: { x: number; width: number } | null = null

    onMount(() => {
        const onHash = () => (route = readRoute())
        window.addEventListener('hashchange', onHash)
        void resume()
        return () => window.removeEventListener('hashchange', onHash)
    })

    // Opens the repository of the address once the user is signed in.
    $effect(() => {
        if (viewer && route && route !== currentName()) {
            void openRepository(route)
        }
    })

    // Once signed in, with the translation on, translates the last 50 headlines of the 10 repositories
    // pushed last, quietly, so they show at once when one of them opens. Not in the demo: the build
    // translated it.
    $effect(() => {
        const source = token
        if (viewer && translation.on && !(source instanceof DemoSource)) {
            const code = language()
            untrack(() => void prepareHeadlines(() => fetchRecentHeadlines(source), code))
        }
    })

    // The repository of the address (#/owner/name), or an empty text.
    function readRoute(): string {
        const match = /^#\/([\w.-]+\/[\w.-]+)$/.exec(window.location.hash)
        return match ? match[1] : ''
    }

    // The repositories opened lately, kept in this browser.
    function readRecent(): string[] {
        try {
            const value: unknown = JSON.parse(localStorage.getItem(recentKey) ?? '[]')
            return Array.isArray(value) ? value.filter((name) => typeof name === 'string') : []
        } catch {
            return []
        }
    }

    // The width of the panel of a commit kept in this browser, or 0 when none is.
    function readPanelWidth(): number {
        const value = Number(localStorage.getItem(panelWidthKey))
        return Number.isFinite(value) && value > 0 ? value : 0
    }

    // Sets the width of the panel of a commit, kept between the narrowest the panel and the graph
    // may get, and keeps it in this browser.
    function setPanelWidth(width: number) {
        const room = repositoryView?.clientWidth ?? window.innerWidth
        panelWidth = Math.round(Math.max(panelMinWidth, Math.min(width, room - graphMinWidth)))
        localStorage.setItem(panelWidthKey, String(panelWidth))
    }

    // The width the panel of a commit has on the screen now.
    function shownPanelWidth(): number {
        return repositoryView?.querySelector('.commit-panel')?.getBoundingClientRect().width ?? panelMinWidth
    }

    // Starts to drag the edge of the panel of a commit.
    function startDrag(event: PointerEvent) {
        if (event.button !== 0) {
            return
        }
        ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
        drag = { x: event.clientX, width: shownPanelWidth() }
        event.preventDefault()
    }

    // Follows the pointer while the edge of the panel is dragged: to the left widens the panel.
    function moveDrag(event: PointerEvent) {
        if (drag) {
            setPanelWidth(drag.width + drag.x - event.clientX)
        }
    }

    // Ends the drag of the edge of the panel.
    function endDrag() {
        drag = null
    }

    // Moves the edge of the panel with the arrow keys, and gives it back its width by default with
    // Home.
    function resizeWithKeys(event: KeyboardEvent) {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            setPanelWidth(shownPanelWidth() + (event.key === 'ArrowLeft' ? panelStep : -panelStep))
            event.preventDefault()
        } else if (event.key === 'Home') {
            resetPanelWidth()
            event.preventDefault()
        }
    }

    // Gives the panel of a commit back its width by default.
    function resetPanelWidth() {
        panelWidth = 0
        localStorage.removeItem(panelWidthKey)
    }

    // Puts a repository first among those opened lately.
    function remember(nameWithOwner: string) {
        recent = [nameWithOwner, ...recent.filter((name) => name !== nameWithOwner)].slice(0, recentCount)
        localStorage.setItem(recentKey, JSON.stringify(recent))
    }

    // The owner/name of the repository open, or an empty text.
    function currentName(): string {
        return history ? `${history.owner}/${history.name}` : ''
    }

    // Signs the user in again when they come back: from GitHub with a code, or with tokens kept.
    async function resume() {
        if (!auth.appConfigured) {
            if (typeof token === 'string' && token) {
                await signIn(token)
            }
            return
        }
        try {
            signingIn = true
            if (await auth.finishSignIn()) {
                // The address of the page before the sign-in is back, without a hashchange.
                route = readRoute()
            }
        } catch (error) {
            signInError = error instanceof Error ? error.message : String(error)
        } finally {
            signingIn = false
        }
        if (auth.hasSession()) {
            await signIn(auth.accessToken)
        }
    }

    // Checks the token with GitHub, keeps it, then loads the repositories of the user.
    async function signIn(candidate: TokenSource) {
        signingIn = true
        signInError = ''
        try {
            viewer = await fetchViewer(candidate)
            token = candidate
            if (typeof candidate === 'string') {
                localStorage.setItem(tokenKey, candidate)
            }
            repositories = await fetchRepositories(candidate)
        } catch (error) {
            signInError = error instanceof Error ? error.message : String(error)
            if (error instanceof GitHubError && error.unauthorized) {
                signOut()
            }
        } finally {
            signingIn = false
        }
    }

    // Opens the demo: the history recorded by the build, without signing in.
    async function startDemo() {
        signingIn = true
        signInError = ''
        try {
            const demo = await loadDemo()
            token = demo
            viewer = { login: '', avatarUrl: '' }
            repositories = [
                {
                    nameWithOwner: demo.data.repository,
                    description: demo.data.description,
                    isPrivate: false,
                    pushedAt: demo.data.recordedAt,
                },
            ]
            pick(demo.data.repository)
        } catch {
            signInError = t('demo.unavailable')
        } finally {
            signingIn = false
        }
    }

    // Leaves the demo for the sign-in.
    function leaveDemo() {
        signOut()
        window.location.hash = '#/'
    }

    // Forgets the token and everything loaded with it.
    function signOut() {
        localStorage.removeItem(tokenKey)
        auth.signOut()
        token = auth.appConfigured ? auth.accessToken : ''
        viewer = null
        repositories = null
        history = null
        graph = { rows: [], width: 0 }
    }

    // Loads the branches and the first commits of a repository, then draws them.
    async function openRepository(nameWithOwner: string) {
        const [owner, name] = nameWithOwner.split('/')
        const opened = new RepositoryHistory(token, owner, name)
        history = opened
        graph = { rows: [], width: 0 }
        repositoryError = ''
        selected = ''
        loading = true
        try {
            await opened.start()
            if (!(token instanceof DemoSource)) {
                remember(nameWithOwner)
            }
            refresh(opened)
        } catch (error) {
            repositoryError = error instanceof Error ? error.message : String(error)
        } finally {
            loading = false
        }
    }

    // Loads the next page of commits of the repository open.
    async function loadMore() {
        const current = history
        if (!current || loading) {
            return
        }
        loading = true
        try {
            await current.loadMore()
            refresh(current)
        } catch (error) {
            repositoryError = error instanceof Error ? error.message : String(error)
        } finally {
            loading = false
        }
    }

    // Lays out the commits loaded again, when they belong to the repository still open.
    function refresh(current: RepositoryHistory) {
        if (current === history) {
            graph = layout(current.commits.values())
            hasMore = current.hasMore
        }
    }

    // The branches and the tags at each commit of the repository open, for the panel.
    const refsByOid = $derived.by(() => {
        const byOid = new Map<string, string[]>()
        for (const ref of [...(history?.branches ?? []), ...(history?.tags ?? [])]) {
            byOid.set(ref.oid, [...(byOid.get(ref.oid) ?? []), ref.name])
        }
        return byOid
    })

    // Goes to a repository by changing the address.
    function pick(nameWithOwner: string) {
        window.location.hash = `#/${nameWithOwner}`
    }
</script>

<header class="top-bar">
    <!-- Its own HTML, with the texts of the catalogs made safe: nothing typed by anyone. -->
    {@html appMenu(messages(), language())}
    {#if viewer}
        <div class="bar-tools">
            {#if route}
                <span class="repository-title">
                    <span class="separator" aria-hidden="true">/</span>
                    <RepoSwitcher current={route} {recent} {repositories} onpick={pick} />
                </span>
            {/if}
            <span class="viewer">
                {#if route}<TranslateToggle />{/if}
                {#if inDemo}
                    <span class="demo-badge">{t('demo.badge')}</span>
                    <button type="button" class="link" onclick={leaveDemo}>{t('signIn.submit')}</button>
                {:else}
                    <img src={viewer.avatarUrl} alt="" width="24" height="24">
                    <span class="viewer-login">{viewer.login}</span>
                    <button type="button" class="link" onclick={signOut}>{t('bar.signOut')}</button>
                {/if}
            </span>
        </div>
    {/if}
    <span class="bar-end"><LanguagePicker /></span>
</header>

<main class="content">
    {#if !viewer}
        {#if signingIn}
            <p class="muted centered">{t('app.signingIn')}</p>
        {:else}
            <SignIn
                onsignin={signIn}
                onstart={auth.startSignIn}
                ondemo={startDemo}
                error={signInError}
                busy={signingIn}
            />
        {/if}
    {:else if !route}
        <RepoPicker {repositories} onpick={pick} installUrl={auth.installUrl} />
    {:else if repositoryError}
        <section class="panel">
            <p class="error" role="alert">{repositoryError}</p>
            <p><a href="#/">{t('app.pickAnother')}</a></p>
        </section>
    {:else if history && graph.rows.length > 0}
        <div
            class="repository-view"
            class:with-panel={selected !== ''}
            style:--panel-width={panelWidth > 0 ? `${panelWidth}px` : null}
            bind:this={repositoryView}
        >
            <div class="graph-pane">
                <GraphView
                    {graph}
                    branches={history.branches}
                    tags={history.tags}
                    defaultBranch={history.defaultBranch}
                    {hasMore}
                    {loading}
                    onneedmore={loadMore}
                    {selected}
                    onselect={(commit) => (selected = commit.oid)}
                />
            </div>
            {#if selected}
                <!-- The edge of the panel: dragged, or moved with the arrow keys, it sets its width. A
                     separator that can be focused is a widget (the window splitter of WAI-ARIA), which
                     Svelte does not know. -->
                <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
                <div
                    class="panel-resizer"
                    role="separator"
                    aria-orientation="vertical"
                    aria-label={t('app.resizePanel')}
                    aria-valuemin={panelMinWidth}
                    aria-valuenow={panelWidth || undefined}
                    title={t('app.resizePanel')}
                    tabindex="0"
                    onpointerdown={startDrag}
                    onpointermove={moveDrag}
                    onpointerup={endDrag}
                    onpointercancel={endDrag}
                    onkeydown={resizeWithKeys}
                    ondblclick={resetPanelWidth}
                ></div>
                <CommitPanel
                    {token}
                    owner={history.owner}
                    name={history.name}
                    oid={selected}
                    refs={refsByOid}
                    onclose={() => (selected = '')}
                />
            {/if}
        </div>
    {:else}
        <p class="muted centered">{t('app.loadingCommits', { name: route })}</p>
    {/if}
</main>
