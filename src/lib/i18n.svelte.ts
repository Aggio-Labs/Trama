// i18n.svelte.ts: the languages of Trama. It picks the language of the user (the one they chose,
// else the first of their browser that Trama speaks, else English), keeps their choice in this
// browser, and gives each text of the app in that language (t).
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

// The language the user chose, else the first of their browser that Trama speaks, else English.
function initialLanguage(): Language {
    const saved = localStorage.getItem(languageKey)
    if (saved && saved in languages) {
        return saved as Language
    }
    for (const tag of navigator.languages ?? [navigator.language]) {
        const code = tag.toLowerCase().split('-')[0]
        if (code in languages) {
            return code as Language
        }
    }
    return 'en'
}

// The language shown, as a state so that every text of the app follows it.
const current = $state({ language: initialLanguage() })
showLanguage(current.language)

// Gives the page the language shown, and its title in that language.
function showLanguage(code: Language) {
    document.documentElement.lang = code
    document.title = catalogs[code]['site.title']
}

/** The language shown. */
export function language(): Language {
    return current.language
}

/** Shows the app in another language, and keeps the choice in this browser. */
export function setLanguage(code: Language) {
    current.language = code
    localStorage.setItem(languageKey, code)
    showLanguage(code)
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
