<!--
    LanguagePicker.svelte: the choice of the language of Trama, in the bar at the top. The bar shows
    the code of the language only (FR); the list, laid over it unseen, opens with the whole names.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { browserLanguage, chosenLanguage, language, languages, setLanguage, t, type Language } from './i18n.svelte'
</script>

<label class="language-picker">
    <span class="visually-hidden">{t('bar.language')}</span>
    <span class="language-code" aria-hidden="true">{language().toUpperCase()}</span>
    <select
        value={chosenLanguage()}
        onchange={(event) => setLanguage(event.currentTarget.value as Language | 'browser')}
        title={t('bar.language')}
    >
        <option value="browser">{t('bar.browserLanguage', { language: languages[browserLanguage()] })}</option>
        {#each Object.entries(languages) as [code, name] (code)}
            <option value={code} lang={code}>{name}</option>
        {/each}
    </select>
</label>
