<!--
    SignIn.svelte: the sign-in of Trama. Until the OAuth app of Aggio Labs is in place, the user signs
    in with a personal access token of GitHub, read only, kept in this browser alone.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    interface Props {
        /** Called with the token the user typed. */
        onsignin: (token: string) => void
        /** The error of the last try, if any. */
        error: string
        /** True while the token is being checked. */
        busy: boolean
    }

    let { onsignin, error, busy }: Props = $props()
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
    <form class="sign-in" onsubmit={submit}>
        <label for="token">Personal access token of GitHub</label>
        <input id="token" type="password" autocomplete="off" spellcheck="false" bind:value={token} placeholder="github_pat_…">
        <button type="submit" disabled={busy || !token.trim()}>{busy ? 'Checking…' : 'Sign in'}</button>
    </form>
    {#if error}
        <p class="error" role="alert">{error}</p>
    {/if}
    <div class="help">
        <p>
            Make a <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">fine-grained
            token</a> with the access <em>Public repositories</em> (read only), or with the repositories to see and the
            permission <em>Contents: Read-only</em>.
        </p>
        <p>
            The token stays in this browser and is sent to GitHub only. The sign-in with a GitHub account (OAuth) will
            replace it.
        </p>
    </div>
</section>
