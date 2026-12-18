<!--
    RepoPicker.svelte: the choice of a repository, from those of the user or by its name.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import type { RepositorySummary } from './github'

    interface Props {
        /** The repositories of the user, or null while they load. */
        repositories: RepositorySummary[] | null
        /** Called with the owner/name of the repository picked. */
        onpick: (nameWithOwner: string) => void
        /** The page where the GitHub App is installed, or an empty text. */
        installUrl: string
    }

    let { repositories, onpick, installUrl }: Props = $props()
    let filter = $state('')

    const shown = $derived(
        (repositories ?? []).filter((repository) =>
            repository.nameWithOwner.toLowerCase().includes(filter.trim().toLowerCase()),
        ),
    )

    // Opens the repository typed, when it reads as owner/name.
    function submit(event: SubmitEvent) {
        event.preventDefault()
        const name = filter.trim().replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '')
        if (/^[\w.-]+\/[\w.-]+$/.test(name)) {
            onpick(name)
        }
    }
</script>

<section class="panel">
    <h1>Pick a repository</h1>
    <form class="pick" onsubmit={submit}>
        <label for="repository">Repository</label>
        <input id="repository" type="search" bind:value={filter} placeholder="owner/name, or a part of the name" spellcheck="false">
        <button type="submit" class="primary">Open</button>
    </form>
    {#if repositories === null}
        <p class="muted">Loading your repositories…</p>
    {:else}
        <ul class="repositories">
            {#each shown as repository (repository.nameWithOwner)}
                <li>
                    <button type="button" class="repository" onclick={() => onpick(repository.nameWithOwner)}>
                        <span class="repository-name">{repository.nameWithOwner}</span>
                        {#if repository.isPrivate}<span class="badge">private</span>{/if}
                        {#if repository.description}
                            <span class="repository-description">{repository.description}</span>
                        {/if}
                    </button>
                </li>
            {:else}
                <li class="muted">No repository of yours matches. Type owner/name to open any repository.</li>
            {/each}
        </ul>
    {/if}
    {#if installUrl}
        <p class="muted">
            A repository is missing? <a href={installUrl} target="_blank" rel="noreferrer">Install Trama</a> on its
            owner, then come back.
        </p>
    {/if}
</section>
