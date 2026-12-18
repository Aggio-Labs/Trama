// translation.svelte.ts: whether the messages of the commits are shown translated into the language
// of Trama, as the button of the bar sets it (the choice is kept in this browser), and the headlines
// of the graph translated so far.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { SvelteMap } from 'svelte/reactivity'
import { translateMessage } from './translate'

// Where the choice is kept in this browser.
const translationKey = 'trama.translate'

/** True while the messages of the commits are shown translated. */
export const translation = $state({ on: localStorage.getItem(translationKey) === 'on' })

/** Shows the messages translated, or as they were written, and keeps the choice. */
export function setTranslation(on: boolean) {
    translation.on = on
    headlineWork.failed = false
    localStorage.setItem(translationKey, on ? 'on' : 'off')
}

/** The headlines of the commits translated, by language and oid (fr:1a2b...). */
export const headlines = new SvelteMap<string, string>()

/** How the translation of the headlines goes: busy, and the download of a model, from 0 to 1. */
export const headlineWork = $state({ busy: false, downloaded: null as number | null, failed: false })

// The headlines asked for last, those on the screen, still to translate.
let wanted: { oid: string; headline: string }[] = []
let wantedLanguage = ''

/** The key of a headline translated into a language. */
export function headlineKey(language: string, oid: string): string {
    return `${language}:${oid}`
}

/**
 * Asks for the headlines of the commits on the screen in a language; they are translated one at a
 * time, those asked for last first, and appear in headlines as they are done.
 */
export function requestHeadlines(commits: { oid: string; headline: string }[], language: string) {
    if (language !== wantedLanguage) {
        // Another language: its models get their own chance.
        headlineWork.failed = false
    }
    wanted = commits.filter((commit) => !headlines.has(headlineKey(language, commit.oid)))
    wantedLanguage = language
    if (!headlineWork.busy && !headlineWork.failed) {
        void work()
    }
}

// The failures in a row after which the headlines are no longer translated, until the button is
// pressed again.
const maxFailures = 3

// Translates the headlines wanted, one at a time, until none is left; a headline that fails stays as
// it was written.
async function work() {
    headlineWork.busy = true
    let failures = 0
    for (let next = wanted.shift(); next && failures < maxFailures; next = wanted.shift()) {
        const language = wantedLanguage
        const key = headlineKey(language, next.oid)
        if (headlines.has(key)) {
            continue
        }
        try {
            const onprogress = (loaded: number) => (headlineWork.downloaded = loaded)
            const result = await translateMessage(next.headline, language, onprogress)
            headlines.set(key, 'text' in result ? result.text : next.headline)
            failures = 0
        } catch (error) {
            console.error('Trama: a headline cannot be translated.', error)
            failures++
            wanted.push(next)
        }
        headlineWork.downloaded = null
    }
    headlineWork.failed = failures >= maxFailures
    headlineWork.busy = false
    headlineWork.downloaded = null
}
