// translationCache.ts: the translations already made, so a text is translated once: those of this
// browser, kept between visits, and those the build made for the demo, given by the page. A text is
// kept by the language it was translated into and its words, whatever repository it comes from.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

/** A text translated, or why it was not, with the language it was written in. */
export type CachedTranslation = { text: string; from: string } | { problem: 'same' | 'unknown'; from: string }

// Where the translations are kept in this browser, and how many at most (the oldest go first).
const storageKey = 'trama.translations'
const maxKept = 3000

// The translations of this browser, the oldest first, read at the first use.
let kept: Map<string, CachedTranslation> | null = null
// The translations given by the page (the demo), not kept in this browser: it gets them again.
const given = new Map<string, CachedTranslation>()

// The key of a text translated into a language.
function key(target: string, text: string): string {
    return `${target}\n${text}`
}

// The translations of this browser, read once.
function keptTranslations(): Map<string, CachedTranslation> {
    if (!kept) {
        kept = new Map()
        try {
            const stored = JSON.parse(localStorage.getItem(storageKey) ?? '[]') as [string, CachedTranslation][]
            kept = new Map(stored)
        } catch {
            // Nothing kept, or something unreadable: start again.
        }
    }
    return kept
}

// Writes the translations of this browser, once the work of the moment is done.
let saving = false
function save() {
    if (saving) {
        return
    }
    saving = true
    setTimeout(() => {
        saving = false
        try {
            localStorage.setItem(storageKey, JSON.stringify([...keptTranslations()]))
        } catch {
            // The storage is full or refused: the translations stay for this visit only.
        }
    }, 1000)
}

/** The translation of a text into a language already made, if there is one. */
export function cachedTranslation(target: string, text: string): CachedTranslation | undefined {
    return given.get(key(target, text)) ?? keptTranslations().get(key(target, text))
}

/** Keeps the translation of a text into a language in this browser. */
export function keepTranslation(target: string, text: string, translation: CachedTranslation) {
    const translations = keptTranslations()
    translations.delete(key(target, text))
    translations.set(key(target, text), translation)
    for (const oldest of translations.keys()) {
        if (translations.size <= maxKept) {
            break
        }
        translations.delete(oldest)
    }
    save()
}

/** Adds translations made elsewhere (by the build, for the demo), by language and then by text. */
export function giveTranslations(translations: Record<string, Record<string, CachedTranslation>>) {
    for (const [target, texts] of Object.entries(translations)) {
        for (const [text, translation] of Object.entries(texts)) {
            given.set(key(target, text), translation)
        }
    }
}
