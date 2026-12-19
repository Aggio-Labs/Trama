<!--
    CommitPanel.svelte: the panel beside the graph. It shows a commit (its message and the files it
    changed, each with its differences), and the history of a file (the commits that changed it).

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { untrack } from 'svelte'
    import { fetchCommitDetails, fetchFileHistory, type CommitDetails } from './details'
    import DiffView from './DiffView.svelte'
    import type { TokenSource } from './github'
    import type { Commit } from './history'
    import { formatDate as formatIn, language, t } from './i18n.svelte'
    import { languageName, translateMessage } from './translate'
    import { translation } from './translation.svelte'

    interface Props {
        /** The token of the user. */
        token: TokenSource
        /** The owner and the name of the repository. */
        owner: string
        name: string
        /** The commit picked in the graph. */
        oid: string
        /** The branches and the tags at each commit, by its oid. */
        refs: Map<string, string[]>
        /** Called to close the panel. */
        onclose: () => void
    }

    let { token, owner, name, oid, refs, onclose }: Props = $props()

    // The commit shown: the one picked in the graph, or one picked in the history of a file.
    let shownOid = $state('')
    let details = $state<CommitDetails | null>(null)
    let error = $state('')
    let open = $state<Set<string>>(new Set())

    // The history of a file, when it is shown.
    let historyPath = $state('')
    let history = $state<Commit[]>([])
    let historyCursor = $state<string | null>(null)
    let historyMore = $state(false)
    let historyLoading = $state(false)
    let fromHistory = $state(false)
    // The panel itself, to bring it back to its top when another commit is shown.
    let panel: HTMLElement | undefined
    // The file whose history was shown last, to go back to it.
    let lastHistoryPath = $state('')
    // Whether the id of the commit was just copied, to say so on its button.
    let copied = $state(false)

    // The message translated by the browser, or null for the original; and how the translation goes.
    let translated = $state<string | null>(null)
    let translating = $state(false)
    let downloaded = $state<number | null>(null)
    let translationNote = $state('')

    // A new commit picked in the graph starts the panel again.
    $effect(() => {
        showCommit(oid, null)
        historyPath = ''
        fromHistory = false
    })

    // Copies the whole id of the shown commit, and says so on the button for a moment.
    async function copyId(commitOid: string) {
        try {
            await navigator.clipboard.writeText(commitOid)
            copied = true
            setTimeout(() => (copied = false), 1500)
        } catch {
            copied = false
        }
    }

    // Loads a commit and opens the differences of a file of it, if one is given.
    async function showCommit(commitOid: string, focusPath: string | null) {
        panel?.scrollTo({ top: 0 })
        copied = false
        shownOid = commitOid
        translated = null
        translationNote = ''
        details = null
        error = ''
        try {
            const loaded = await fetchCommitDetails(token, owner, name, commitOid)
            if (shownOid !== commitOid) {
                return
            }
            details = loaded
            const focused = loaded.files.find((file) => file.path === focusPath || file.previousPath === focusPath)
            open = new Set(focused ? [focused.path] : loaded.files.length === 1 ? [loaded.files[0].path] : [])
        } catch (caught) {
            error = caught instanceof Error ? caught.message : String(caught)
        }
    }

    // Opens or closes the differences of a file.
    function toggle(path: string) {
        const next = new Set(open)
        if (next.has(path)) {
            next.delete(path)
        } else {
            next.add(path)
        }
        open = next
    }

    // Shows the commits that changed a file, going back from the commit shown.
    async function showHistory(path: string) {
        historyPath = path
        history = []
        historyCursor = null
        historyMore = false
        await loadHistory()
    }

    // Loads the next page of the history of the file.
    async function loadHistory() {
        historyLoading = true
        error = ''
        try {
            const page = await fetchFileHistory(token, owner, name, shownOid, historyPath, historyCursor)
            history = [...history, ...page.commits]
            historyCursor = page.cursor
            historyMore = page.hasMore
        } catch (caught) {
            error = caught instanceof Error ? caught.message : String(caught)
        } finally {
            historyLoading = false
        }
    }

    // Shows a commit of the history, with the differences of the file opened.
    function pickFromHistory(commit: Commit) {
        fromHistory = true
        const path = historyPath
        historyPath = ''
        lastHistoryPath = path
        void showCommit(commit.oid, path)
    }

    // The date of a commit, with its time, in the language of Trama.
    function formatDate(date: string): string {
        return formatIn(date, true)
    }

    // The commit and the language of the translation shown or under way, to start it only once.
    let translatedFor = ''

    // Translates the message of each commit shown while the button of the bar asks for it, and again
    // when the language changes; shows the original when it no longer does.
    $effect(() => {
        const wanted = translation.on && details ? `${details.oid}:${language()}` : ''
        if (!wanted) {
            translated = null
            translationNote = ''
            translatedFor = ''
        } else if (wanted !== translatedFor) {
            translatedFor = wanted
            untrack(() => void translate())
        }
    })

    // Translates the message of the commit shown into the language of Trama.
    async function translate() {
        if (!details) {
            return
        }
        const commitOid = shownOid
        const target = language()
        translated = null
        translating = true
        downloaded = null
        translationNote = ''
        try {
            const result = await translateMessage(details.message, target, (loaded) => (downloaded = loaded))
            if (shownOid !== commitOid || !translation.on || language() !== target) {
                return
            }
            if ('text' in result) {
                translated = result.text
                translationNote = t('translate.done', { language: languageName(result.from, target) })
            } else if (result.problem === 'same') {
                translationNote = t('translate.same', { language: languageName(result.from, target) })
            } else if (result.problem === 'unknown') {
                translationNote = t('translate.unknown')
            } else {
                translationNote = t('translate.unavailable', { language: languageName(target, target) })
            }
        } catch (error) {
            console.error('Trama: the message cannot be translated.', error)
            translationNote = t('translate.failed')
        } finally {
            translating = false
            downloaded = null
        }
    }

    // The message shown: translated, or as it was written.
    const message = $derived(translated ?? details?.message ?? '')
    const headline = $derived(message.split('\n')[0])
    const body = $derived(message.split('\n').slice(1).join('\n').trim())

    // The pull request a merge of GitHub names in its message, to open it.
    const pullRequest = $derived.by(() => {
        const match = /^Merge pull request #(\d+)/.exec(details?.message ?? '')
        return match
            ? { number: Number(match[1]), url: `https://github.com/${owner}/${name}/pull/${match[1]}` }
            : null
    })
</script>

<aside class="commit-panel" aria-label={t('panel.label')} bind:this={panel}>
    <div class="panel-bar">
        {#if historyPath}
            <span class="panel-title">{t('panel.historyOf')} <code>{historyPath}</code></span>
        {:else if fromHistory && lastHistoryPath}
            <button type="button" class="link-button" onclick={() => showHistory(lastHistoryPath)}>
                {t('panel.backToHistory', { path: lastHistoryPath })}
            </button>
        {:else}
            <span class="panel-title">{t('panel.commit')}</span>
        {/if}
        <span class="panel-actions">
            {#if details && !historyPath}
                {#if pullRequest}
                    <a class="button" href={pullRequest.url} target="_blank" rel="noreferrer">{t('panel.openPullRequest', { number: String(pullRequest.number) })}</a>
                {/if}
                <a class="button primary" href={details.url} target="_blank" rel="noreferrer">{t('panel.openOnGitHub')}</a>
            {/if}
            <button type="button" class="close-button" onclick={onclose} aria-label={t('panel.close')}>×</button>
        </span>
    </div>

    {#if error}
        <p class="error" role="alert">{error}</p>
    {/if}

    {#if historyPath}
        <ul class="history-list">
            {#each history as commit (commit.oid)}
                <li>
                    <button type="button" class="history-item" onclick={() => pickFromHistory(commit)}>
                        <span class="history-headline">{commit.headline}</span>
                        <span class="muted">{commit.author} · {formatDate(commit.date)} · {commit.oid.slice(0, 7)}</span>
                    </button>
                </li>
            {:else}
                {#if !historyLoading}<li class="muted">{t('panel.noCommit')}</li>{/if}
            {/each}
        </ul>
        {#if historyLoading}
            <p class="muted">{t('panel.loadingHistory')}</p>
        {:else if historyMore}
            <button type="button" class="secondary" onclick={loadHistory}>{t('panel.older')}</button>
        {/if}
    {:else if details}
        {#if refs.get(details.oid)?.length}
            <p class="commit-refs">
                {#each refs.get(details.oid) ?? [] as ref (ref)}<span class="badge">{ref}</span>{/each}
            </p>
        {/if}
        <h2 class="commit-headline" class:translated={translated !== null}>{headline}</h2>
        <p class="muted commit-meta">
            {details.author} · {formatDate(details.date)}
            {#if details.parents.length > 1}· {t('panel.merge', { count: details.parents.length })}{/if}
        </p>
        {#if translating || translationNote}
            <p class="muted commit-translation">
                {#if translating}
                    {downloaded !== null && downloaded < 1
                        ? t('translate.downloading', { percent: Math.round(downloaded * 100) })
                        : t('translate.working')}
                {:else}
                    {translationNote}
                {/if}
            </p>
        {/if}
        <p class="commit-id">
            <code title={t('panel.wholeId')}>{details.oid}</code>
            <button type="button" class="secondary" onclick={() => details && copyId(details.oid)}>
                {copied ? t('panel.copied') : t('panel.copy')}
            </button>
        </p>
        {#if body}
            <pre class="commit-body" class:translated={translated !== null}>{body}</pre>
        {/if}
        <h3 class="files-title">
            {t('panel.filesChanged', { count: details.files.length })}
            <span class="added">+{details.files.reduce((sum, file) => sum + file.additions, 0)}</span>
            <span class="removed">−{details.files.reduce((sum, file) => sum + file.deletions, 0)}</span>
        </h3>
        {#if details.truncated}
            <p class="muted">{t('panel.truncated', { count: details.files.length })}</p>
        {/if}
        <ul class="file-list">
            {#each details.files as file (file.path)}
                <li class="file">
                    <div class="file-row">
                        <button
                            type="button"
                            class="file-toggle"
                            aria-expanded={open.has(file.path)}
                            onclick={() => toggle(file.path)}
                        >
                            <span class="file-arrow">{open.has(file.path) ? '▾' : '▸'}</span>
                            <span class="badge status-{file.status}">{t(`status.${file.status}`)}</span>
                            <span class="file-path">
                                {#if file.previousPath}{file.previousPath} → {/if}{file.path}
                            </span>
                            <span class="added">+{file.additions}</span>
                            <span class="removed">−{file.deletions}</span>
                        </button>
                        <button type="button" class="link-button" onclick={() => showHistory(file.path)}>{t('panel.history')}</button>
                    </div>
                    {#if open.has(file.path)}
                        <DiffView patch={file.patch} />
                    {/if}
                </li>
            {/each}
        </ul>
    {:else if !error}
        <p class="muted">{t('panel.loadingCommit')}</p>
    {/if}
</aside>
