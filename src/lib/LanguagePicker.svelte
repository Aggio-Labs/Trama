<!--
    LanguagePicker.svelte: the choice of the language of Trama, in the bar at the top.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { browserLanguage, chosenLanguage, languages, setLanguage, t, type Language } from './i18n.svelte'
</script>

<label class="language-picker">
    <span class="visually-hidden">{t('bar.language')}</span>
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
