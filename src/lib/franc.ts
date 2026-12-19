// franc.ts: the language of a text by franc, for the browsers with no detector of their own and
// for the build of the demo. Only among the languages Trama translates, and only when franc is
// sure: a short headline in English often looks French or Spanish to it.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { francAll } from 'franc-min'

// The languages franc chooses among (ISO 639-3), and theirs in ISO 639-1.
const languages: Record<string, string> = { eng: 'en', fra: 'fr', spa: 'es', deu: 'de', ita: 'it' }

// The highest score the second best language may have: franc gives 1 to the best one, and is
// trusted only when no other comes close.
const maxRival = 0.8

/** The language of a text (ISO 639-1), or an empty text when franc cannot tell. */
export function francLanguage(text: string): string {
    const [[code], [, second] = ['und', 0]] = francAll(text, { only: Object.keys(languages) })
    return code === 'und' || second > maxRival ? '' : (languages[code] ?? '')
}
