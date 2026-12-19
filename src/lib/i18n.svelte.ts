// i18n.svelte.ts: the languages of Trama. It picks the language of the user (the one they chose,
// else the first of their browser that Trama speaks, else English), keeps their choice in this
// browser, and gives each text of the app in that language (t). Without a choice, it follows the
// browser, even when its language changes.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { de } from './locales/de'
import { en, type Messages, type MessageKey } from './locales/en'
import { es } from './locales/es'
import { fr } from './locales/fr'
import { it } from './locales/it'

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

const catalogs: Record<Language, Messages> = { de, en, es, fr, it }

// Where the language chosen is kept in this browser.
const languageKey = 'trama.language'

/** The values put in a text: {name} is replaced by values.name; count picks the plural form. */
export type Values = Record<string, string | number>

/** The first language of the browser that Trama speaks, else English. */
export function browserLanguage(): Language {
    for (const tag of navigator.languages ?? [navigator.language]) {
        const code = tag.toLowerCase().split('-')[0]
        if (code in languages) {
            return code as Language
        }
    }
    return 'en'
}

// The language the user chose in this browser, or null to follow the browser.
function savedLanguage(): Language | null {
    const saved = localStorage.getItem(languageKey)
    return saved && saved in languages ? (saved as Language) : null
}

// The language shown and the one chosen (null: the language of the browser), as a state so that
// every text of the app follows them.
const current = $state<{ language: Language; chosen: Language | null }>({
    language: savedLanguage() ?? browserLanguage(),
    chosen: savedLanguage(),
})
showLanguage(current.language)

// Follows the browser when its language changes, unless the user chose one.
window.addEventListener('languagechange', () => {
    if (!current.chosen) {
        current.language = browserLanguage()
        showLanguage(current.language)
    }
})

// Gives the page the language shown, and its title in that language.
function showLanguage(code: Language) {
    document.documentElement.lang = code
    document.title = catalogs[code]['site.title']
}

/** The language shown. */
export function language(): Language {
    return current.language
}

/** The language the user chose, or 'browser' when the app follows the language of the browser. */
export function chosenLanguage(): Language | 'browser' {
    return current.chosen ?? 'browser'
}

/** Shows the app in a language, or in that of the browser ('browser'), and keeps the choice. */
export function setLanguage(code: Language | 'browser') {
    if (code === 'browser') {
        current.chosen = null
        current.language = browserLanguage()
        localStorage.removeItem(languageKey)
    } else {
        current.chosen = code
        current.language = code
        localStorage.setItem(languageKey, code)
    }
    showLanguage(current.language)
}

/** The text of a key in the language shown, with its values put in. */
export function t(key: MessageKey, values: Values = {}): string {
    const message = catalogs[current.language][key] ?? en[key]
    let text: string
    if (typeof message === 'string') {
        text = message
    } else {
        const count = Number(values.count ?? 0)
        text = message[new Intl.PluralRules(current.language).select(count) === 'one' ? 'one' : 'other']
    }
    return text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in values ? format(values[name]) : whole))
}

// A value put in a text: a number with the separators of the language shown.
function format(value: string | number): string {
    return typeof value === 'number' ? value.toLocaleString(current.language) : value
}

/** A date in the language shown, short (18 déc. 2026) or with its time. */
export function formatDate(date: string, withTime = false): string {
    if (!date) {
        return ''
    }
    const options: Intl.DateTimeFormatOptions = withTime
        ? { dateStyle: 'medium', timeStyle: 'short' }
        : { year: 'numeric', month: 'short', day: 'numeric' }
    return new Date(date).toLocaleString(current.language, options)
}
