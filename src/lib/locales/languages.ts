// languages.ts: the languages Trama speaks, one catalog of src/lib/locales each. Apart from
// i18n.svelte.ts, so the build reads them too (the translations of the demo, demoTranslations.ts).
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

/** The languages Trama speaks, by their code, each with its own name. */
export const languages = {
    de: 'Deutsch',
    en: 'English',
    es: 'Español',
    fr: 'Français',
    it: 'Italiano',
} as const

/** The code of a language Trama speaks. */
export type Language = keyof typeof languages
