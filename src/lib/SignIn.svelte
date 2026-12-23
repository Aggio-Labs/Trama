<!--
    SignIn.svelte: the sign-in of Trama, with GitHub through the GitHub App of Trama. A copy built
    without the settings of the app (to try it) asks for a personal access token instead.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { appConfigured } from './auth'
    import { demoRepository } from './demo'
    import { language, t } from './i18n.svelte'
    import Logo from './Logo.svelte'

    interface Props {
        /** Called with the token the user typed. */
        onsignin: (token: string) => void
        /** Called to sign in with GitHub. */
        onstart: () => void
        /** Called to open the demo, without signing in. */
        ondemo: () => void
        /** The error of the last try, if any. */
        error: string
        /** True while the token is being checked. */
        busy: boolean
    }

    let { onsignin, onstart, ondemo, error, busy }: Props = $props()
    let token = $state('')

    // The page about Trama in the language shown, written by the build (site.ts).
    const aboutHref = $derived(language() === 'en' ? './about/' : `./${language()}/about/`)

    // Sends the token typed, without its spaces.
    function submit(event: SubmitEvent) {
        event.preventDefault()
        if (token.trim()) {
            onsignin(token.trim())
        }
    }
</script>

<section class="panel hero">
    <div class="hero-mark"><Logo size={58} /></div>
    <h1 class="hero-title">Trama</h1>
    <p class="lead">{t('signIn.lead')}</p>
    <ul class="features">
        <li><strong>{t('signIn.readOnly')}</strong>{t('signIn.readOnlyText')}</li>
        <li><strong>{t('signIn.everyBranch')}</strong>{t('signIn.everyBranchText')}</li>
        <li><strong>{t('signIn.fast')}</strong>{t('signIn.fastText')}</li>
    </ul>
    {#if appConfigured}
        <div class="sign-in">
            <button type="button" class="primary large" onclick={onstart} disabled={busy}>
                {t('signIn.withGitHub')}
            </button>
        </div>
        {#if error}
            <p class="error" role="alert">{error}</p>
        {/if}
        <div class="help">
            <p>{t('signIn.appHelp')}</p>
        </div>
    {:else}
        <form class="sign-in" onsubmit={submit}>
            <label for="token">{t('signIn.tokenLabel')}</label>
            <input
                id="token"
                type="password"
                autocomplete="off"
                spellcheck="false"
                bind:value={token}
                placeholder="github_pat_…"
            >
            <button type="submit" class="primary" disabled={busy || !token.trim()}>{busy ? t('signIn.checking') : t('signIn.submit')}</button>
        </form>
        {#if error}
            <p class="error" role="alert">{error}</p>
        {/if}
        <div class="help">
            <p>
                {t('signIn.tokenHelpBefore')}
                <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">
                    {t('signIn.tokenHelpLink')}</a>{t('signIn.tokenHelpAfter')}
            </p>
        </div>
    {/if}
    {#if demoRepository}
        <div class="demo-offer">
            <button type="button" class="large" title={t('demo.tryHelp', { name: demoRepository })} onclick={ondemo} disabled={busy}>
                {t('demo.try')}
            </button>
        </div>
    {/if}
    <div class="landing">
        <h2>{t('home.whatTitle')}</h2>
        <p>{t('home.what')}</p>
        <h2>{t('home.howTitle')}</h2>
        <p>{t('home.how')}</p>
        <p>{t('home.alternative')}</p>
        <p><a href={aboutHref}>{t('home.more')}</a></p>
        <p><a href="https://github.com/Aggio-Labs/Trama">{t('about.source')}</a></p>
    </div>
</section>
<footer class="page-end">{t('home.end')}</footer>
