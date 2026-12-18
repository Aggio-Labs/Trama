<!--
    App.svelte: the app of Trama. It signs the user in, lets them pick a repository, then shows the
    graph of its commits. The repository open is in the address (#/owner/name), so a link opens it.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { onMount } from 'svelte'
    import { fetchRepositories, fetchViewer, GitHubError, type RepositorySummary, type Viewer } from './lib/github'
    import GraphView from './lib/GraphView.svelte'
    import { RepositoryHistory } from './lib/history'
    import { layout, type Layout } from './lib/layout'
    import RepoPicker from './lib/RepoPicker.svelte'
    import SignIn from './lib/SignIn.svelte'

    // Where the token is kept in this browser.
    const tokenKey = 'trama.token'

    let token = $state(localStorage.getItem(tokenKey) ?? '')
    let viewer = $state<Viewer | null>(null)
    let signInError = $state('')
    let signingIn = $state(false)

    let repositories = $state<RepositorySummary[] | null>(null)
    let route = $state(readRoute())

    let history = $state<RepositoryHistory | null>(null)
    let graph = $state<Layout>({ rows: [], width: 0 })
    let loading = $state(false)
    let hasMore = $state(false)
    let repositoryError = $state('')

    onMount(() => {
        const onHash = () => (route = readRoute())
        window.addEventListener('hashchange', onHash)
        if (token) {
            void signIn(token)
        }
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

    // The owner/name of the repository open, or an empty text.
    function currentName(): string {
        return history ? `${history.owner}/${history.name}` : ''
    }

    // Checks the token with GitHub, keeps it, then loads the repositories of the user.
    async function signIn(candidate: string) {
        signingIn = true
        signInError = ''
        try {
            viewer = await fetchViewer(candidate)
            token = candidate
            localStorage.setItem(tokenKey, candidate)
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
        token = ''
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
        loading = true
        try {
            await opened.start()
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

    // Goes to a repository by changing the address.
    function pick(nameWithOwner: string) {
        window.location.hash = `#/${nameWithOwner}`
    }
</script>

<header class="top-bar">
    <a class="brand" href="#/">Trama</a>
    {#if viewer && route}
        <span class="repository-title">
            <a href="https://github.com/{route}" target="_blank" rel="noreferrer">{route}</a>
        </span>
    {/if}
    {#if viewer}
        <span class="viewer">
            <img src={viewer.avatarUrl} alt="" width="22" height="22">
            {viewer.login}
            <button type="button" class="link" onclick={signOut}>Sign out</button>
        </span>
    {/if}
</header>

<main class="content">
    {#if !viewer}
        {#if token && signingIn}
            <p class="muted centered">Signing in…</p>
        {:else}
            <SignIn onsignin={signIn} error={signInError} busy={signingIn} />
        {/if}
    {:else if !route}
        <RepoPicker {repositories} onpick={pick} />
    {:else if repositoryError}
        <section class="panel">
            <p class="error" role="alert">{repositoryError}</p>
            <p><a href="#/">Pick another repository</a></p>
        </section>
    {:else if history && graph.rows.length > 0}
        <GraphView
            {graph}
            branches={history.branches}
            defaultBranch={history.defaultBranch}
            {hasMore}
            {loading}
            onneedmore={loadMore}
        />
    {:else}
        <p class="muted centered">Loading the commits of {route}…</p>
    {/if}
</main>
