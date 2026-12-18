<!--
    RepoPicker.svelte: the choice of a repository, from those of the user or by its name.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import type { RepositorySummary } from './github'
    import { t } from './i18n.svelte'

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
    <h1>{t('picker.title')}</h1>
    <form class="pick" onsubmit={submit}>
        <label for="repository">{t('picker.label')}</label>
        <input id="repository" type="search" bind:value={filter} placeholder={t('picker.placeholder')} spellcheck="false">
        <button type="submit" class="primary">{t('picker.open')}</button>
    </form>
    {#if repositories === null}
        <p class="muted">{t('picker.loading')}</p>
    {:else}
        <ul class="repositories">
            {#each shown as repository (repository.nameWithOwner)}
                <li>
                    <button type="button" class="repository" onclick={() => onpick(repository.nameWithOwner)}>
                        <span class="repository-name">{repository.nameWithOwner}</span>
                        {#if repository.isPrivate}<span class="badge">{t('picker.private')}</span>{/if}
                        {#if repository.description}
                            <span class="repository-description">{repository.description}</span>
                        {/if}
                    </button>
                </li>
            {:else}
                <li class="muted">{t('picker.none')}</li>
            {/each}
        </ul>
    {/if}
    {#if installUrl}
        <p class="muted">
            {t('picker.missingBefore')}
            <a href={installUrl} target="_blank" rel="noreferrer">{t('picker.missingLink')}</a>
            {t('picker.missingAfter')}
        </p>
    {/if}
</section>
