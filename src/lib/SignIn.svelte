<!--
    SignIn.svelte: the sign-in of Trama, with GitHub through the GitHub App of Trama. A copy built
    without the settings of the app (to try it) asks for a personal access token instead.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { appConfigured } from './auth'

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

<section class="panel">
    <h1>Trama</h1>
    <p class="lead">The graph of the commits and branches of a GitHub repository, on the web. Trama only reads.</p>
    {#if appConfigured}
        <div class="sign-in">
            <button type="button" onclick={onstart} disabled={busy}>Sign in with GitHub</button>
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
            <button type="submit" disabled={busy || !token.trim()}>{busy ? 'Checking…' : 'Sign in'}</button>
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
