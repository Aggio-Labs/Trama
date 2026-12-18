<!--
    RepoSwitcher.svelte: the name of the repository open, in the bar, as a button that opens a list
    to go to another one: those opened lately first, then those of the user, or any owner/name typed.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { tick } from 'svelte'
    import type { RepositorySummary } from './github'
    import { t } from './i18n.svelte'

    interface Props {
        /** The owner/name of the repository open. */
        current: string
        /** The owner/name of the repositories opened lately, the last first. */
        recent: string[]
        /** The repositories of the user, or null while they load. */
        repositories: RepositorySummary[] | null
        /** Called with the owner/name of the repository picked. */
        onpick: (nameWithOwner: string) => void
    }

    let { current, recent, repositories, onpick }: Props = $props()
    let open = $state(false)
    let filter = $state('')
    let active = $state(0)
    let root: HTMLDivElement
    let input = $state<HTMLInputElement>()

    // The names offered: the recent ones, then the others, without the one open, filtered.
    const names = $derived.by(() => {
        const all = [...recent, ...(repositories ?? []).map((repository) => repository.nameWithOwner)]
        const wanted = filter.trim().toLowerCase()
        return [...new Set(all)]
            .filter((name) => name !== current && name.toLowerCase().includes(wanted))
            .slice(0, 30)
    })

    // The owner/name typed, when it reads as one and is not in the list.
    const typed = $derived.by(() => {
        const name = filter.trim().replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '')
        return /^[\w.-]+\/[\w.-]+$/.test(name) && !names.includes(name) && name !== current ? name : ''
    })

    const choices = $derived(typed ? [typed, ...names] : names)

    // Opens or closes the list; the field takes the focus when it opens.
    async function toggle() {
        open = !open
        filter = ''
        active = 0
        if (open) {
            await tick()
            input?.focus()
        }
    }

    // Goes to a repository and closes the list.
    function pick(name: string) {
        open = false
        onpick(name)
    }

    // The keys of the field: the arrows move in the list, Enter opens, Escape closes.
    function onkeydown(event: KeyboardEvent) {
        if (event.key === 'ArrowDown') {
            event.preventDefault()
            active = Math.min(active + 1, choices.length - 1)
        } else if (event.key === 'ArrowUp') {
            event.preventDefault()
            active = Math.max(active - 1, 0)
        } else if (event.key === 'Enter' && choices[active]) {
            event.preventDefault()
            pick(choices[active])
        } else if (event.key === 'Escape') {
            open = false
        }
    }

    // Closes the list on a click outside it.
    function onwindowclick(event: MouseEvent) {
        if (open && !root.contains(event.target as Node)) {
            open = false
        }
    }
</script>

<svelte:window onclick={onwindowclick} />

<div class="switcher" bind:this={root}>
    <button type="button" class="switcher-button" aria-expanded={open} aria-haspopup="listbox" onclick={toggle}>
        <span class="switcher-name">{current}</span>
        <svg class="chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M3 4.5l3 3 3-3" />
        </svg>
    </button>
    <a class="switcher-github" href="https://github.com/{current}" target="_blank" rel="noreferrer" title={t('switcher.openOnGitHub')}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M8 2h4v4M12 2L6.5 7.5M10 8.5V12H2V4h3.5" />
        </svg>
        <span class="visually-hidden">{t('switcher.openNamedOnGitHub', { name: current })}</span>
    </a>
    {#if open}
        <div class="switcher-menu">
            <input
                bind:this={input}
                bind:value={filter}
                oninput={() => (active = 0)}
                {onkeydown}
                type="search"
                placeholder={t('switcher.placeholder')}
                spellcheck="false"
                aria-label={t('switcher.field')}
            >
            <ul class="switcher-list" role="listbox" aria-label={t('switcher.list')}>
                {#each choices as name, index (name)}
                    <li role="option" aria-selected={index === active}>
                        <button
                            type="button"
                            class="switcher-item"
                            class:active={index === active}
                            onmouseenter={() => (active = index)}
                            onclick={() => pick(name)}
                        >
                            {name}
                            {#if name === typed}<span class="muted">{t('switcher.open')}</span>
                            {:else if recent.includes(name)}<span class="muted">{t('switcher.recent')}</span>{/if}
                        </button>
                    </li>
                {:else}
                    <li class="switcher-empty muted">
                        {repositories === null ? t('switcher.loading') : t('switcher.none')}
                    </li>
                {/each}
            </ul>
        </div>
    {/if}
</div>
