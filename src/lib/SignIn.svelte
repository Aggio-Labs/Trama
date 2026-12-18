<!--
    SignIn.svelte: the sign-in of Trama, with GitHub through the GitHub App of Trama. A copy built
    without the settings of the app (to try it) asks for a personal access token instead.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { appConfigured } from './auth'
    import Logo from './Logo.svelte'

    interface Props {
        /** Called with the token the user typed. */
        onsignin: (token: string) => void
        /** Called to sign in with GitHub. */
        onstart: () => void
        /** The error of the last try, if any. */
        error: string
        /** True while the token is being checked. */
        busy: boolean
    }

    let { onsignin, onstart, error, busy }: Props = $props()
    let token = $state('')

    // Sends the token typed, without its spaces.
    function submit(event: SubmitEvent) {
        event.preventDefault()
        if (token.trim()) {
            onsignin(token.trim())
        }
    }
</script>

<section class="panel hero">
    <div class="hero-mark"><Logo size={72} /></div>
    <h1 class="hero-title">Trama</h1>
    <p class="lead">The graph of the commits and branches of a GitHub repository, on the web.</p>
    <ul class="features">
        <li><strong>Read only</strong>: Trama never changes a repository.</li>
        <li><strong>Every branch</strong>, drawn as one graph.</li>
        <li><strong>Fast</strong>, even with thousands of commits.</li>
    </ul>
    {#if appConfigured}
        <div class="sign-in">
            <button type="button" class="primary large" onclick={onstart} disabled={busy}>
                <svg class="github-mark" width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
                    <path
                        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8"
                    />
                </svg>
                Sign in with GitHub
            </button>
        </div>
        {#if error}
            <p class="error" role="alert">{error}</p>
        {/if}
        <div class="help">
            <p>
                Trama asks GitHub to read the repositories only: it never changes one. To see a private repository,
                install Trama on its owner when GitHub asks, or later from the list of repositories.
            </p>
        </div>
    {:else}
        <form class="sign-in" onsubmit={submit}>
            <label for="token">Personal access token of GitHub</label>
            <input
                id="token"
                type="password"
                autocomplete="off"
                spellcheck="false"
                bind:value={token}
                placeholder="github_pat_…"
            >
            <button type="submit" class="primary" disabled={busy || !token.trim()}>{busy ? 'Checking…' : 'Sign in'}</button>
        </form>
        {#if error}
            <p class="error" role="alert">{error}</p>
        {/if}
        <div class="help">
            <p>
                This copy of Trama was built without its GitHub App, so it asks for a
                <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">
                    fine-grained token</a>, read only. The token stays in this browser and is sent to GitHub only.
            </p>
        </div>
    {/if}
</section>
