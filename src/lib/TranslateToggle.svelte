<!--
    TranslateToggle.svelte: the button of the bar that shows the messages of the commits translated
    into the language of Trama, or as they were written.

    Copyright (C) 2026 Samuel
    Licensed under the GNU General Public License v3.0 (see LICENSE).
-->
<script lang="ts">
    import { t } from './i18n.svelte'
    import { setTranslation, translation } from './translation.svelte'
</script>

<button
    type="button"
    class="link translate-toggle"
    aria-pressed={translation.on}
    title={t('translate.title')}
    onclick={() => setTranslation(!translation.on)}
>
    {translation.on ? t('translate.original') : t('translate.button')}
</button>
