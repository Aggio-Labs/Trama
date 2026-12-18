<!--
    App.svelte: the app of Trama. It signs the user in, lets them pick a repository, then shows the
    graph of its commits. The repository open is in the address (#/owner/name), so a link opens it.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { onMount } from 'svelte'
    import * as auth from './lib/auth'
    import {
        fetchRepositories,
        fetchViewer,
        GitHubError,
        type RepositorySummary,
        type TokenSource,
        type Viewer,
    } from './lib/github'
    import CommitPanel from './lib/CommitPanel.svelte'
    import GraphView from './lib/GraphView.svelte'
    import { t } from './lib/i18n.svelte'
    import LanguagePicker from './lib/LanguagePicker.svelte'
    import { RepositoryHistory } from './lib/history'
    import { layout, type Layout } from './lib/layout'
    import Logo from './lib/Logo.svelte'
    import RepoPicker from './lib/RepoPicker.svelte'
    import RepoSwitcher from './lib/RepoSwitcher.svelte'
    import SignIn from './lib/SignIn.svelte'

    // Where a personal access token is kept in this browser, when the build has no GitHub App
    // (a copy built without its settings, to try it).
    const tokenKey = 'trama.token'

    // Where the repositories opened lately are kept in this browser, the last first.
    const recentKey = 'trama.recent'
    const recentCount = 8

    // The token of the user: from the sign-in with GitHub (renewed as it expires), or typed.
    let token = $state<TokenSource>(auth.appConfigured ? auth.accessToken : (localStorage.getItem(tokenKey) ?? ''))
    let viewer = $state<Viewer | null>(null)
    let signInError = $state('')
    let signingIn = $state(false)

    let repositories = $state<RepositorySummary[] | null>(null)
    let recent = $state<string[]>(readRecent())
    let route = $state(readRoute())

    let history = $state<RepositoryHistory | null>(null)
    let graph = $state<Layout>({ rows: [], width: 0 })
    let loading = $state(false)
    let hasMore = $state(false)
    let repositoryError = $state('')
    let selected = $state('')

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
            remember(nameWithOwner)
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
    <a class="brand" href="#/"><Logo size={22} />Trama</a>
    {#if viewer && route}
        <span class="repository-title">
            <span class="separator" aria-hidden="true">/</span>
            <RepoSwitcher current={route} {recent} {repositories} onpick={pick} />
        </span>
    {/if}
    <span class="viewer">
        <LanguagePicker />
        {#if viewer}
            <img src={viewer.avatarUrl} alt="" width="24" height="24">
            <span class="viewer-login">{viewer.login}</span>
            <button type="button" class="link" onclick={signOut}>{t('bar.signOut')}</button>
        {/if}
    </span>
</header>

<main class="content">
    {#if !viewer}
        {#if signingIn}
            <p class="muted centered">{t('app.signingIn')}</p>
        {:else}
            <SignIn onsignin={signIn} onstart={auth.startSignIn} error={signInError} busy={signingIn} />
        {/if}
    {:else if !route}
        <RepoPicker {repositories} onpick={pick} installUrl={auth.installUrl} />
    {:else if repositoryError}
        <section class="panel">
            <p class="error" role="alert">{repositoryError}</p>
            <p><a href="#/">{t('app.pickAnother')}</a></p>
        </section>
    {:else if history && graph.rows.length > 0}
        <div class="repository-view" class:with-panel={selected !== ''}>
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
