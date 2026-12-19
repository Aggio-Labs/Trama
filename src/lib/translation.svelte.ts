// translation.svelte.ts: whether the messages of the commits are shown translated into the language
// of Trama, as the button of the bar sets it (the choice is kept in this browser), and the headlines
// of the graph translated so far.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { SvelteMap } from 'svelte/reactivity'
import { translateMessages } from './translate'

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
 * Asks for the headlines of the commits on the screen in a language; they are translated a few at a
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

// The headlines translated together.
const batchSize = 8

// Translates the headlines wanted, a few at a time, until none is left; a headline that fails stays
// as it was written.
async function work() {
    headlineWork.busy = true
    let failures = 0
    while (wanted.length > 0 && failures < maxFailures) {
        const language = wantedLanguage
        const batch = wanted.splice(0, batchSize).filter((next) => !headlines.has(headlineKey(language, next.oid)))
        if (batch.length === 0) {
            continue
        }
        try {
            const onprogress = (loaded: number) => (headlineWork.downloaded = loaded)
            const results = await translateMessages(
                batch.map((next) => next.headline),
                language,
                onprogress,
            )
            for (const [index, next] of batch.entries()) {
                const result = results[index]
                headlines.set(headlineKey(language, next.oid), 'text' in result ? result.text : next.headline)
            }
            failures = 0
        } catch (error) {
            console.error('Trama: headlines cannot be translated.', error)
            failures++
            wanted.push(...batch)
        }
        headlineWork.downloaded = null
    }
    headlineWork.failed = failures >= maxFailures
    headlineWork.busy = false
    headlineWork.downloaded = null
}

// The language the headlines of the recent repositories were last prepared in, so they are prepared
// once for each language in a visit.
let preparedLanguage = ''

/**
 * Translates ahead of time, quietly, headlines the user is likely to see (those of their recent
 * repositories): they are kept in this browser, and show at once when a repository opens. It gives
 * way to the headlines on the screen, and stops when the translation is turned off.
 */
export async function prepareHeadlines(fetchHeadlines: () => Promise<string[]>, language: string) {
    if (preparedLanguage === language) {
        return
    }
    preparedLanguage = language
    try {
        const all = [...new Set(await fetchHeadlines())]
        for (let start = 0; start < all.length; start += batchSize) {
            // The headlines on the screen first: wait while they are translated.
            while (headlineWork.busy) {
                await new Promise((resolve) => setTimeout(resolve, 500))
            }
            if (preparedLanguage !== language) {
                return
            }
            if (!translation.on || headlineWork.failed) {
                // Turned off: prepared again, from where it stopped, when it is turned back on.
                preparedLanguage = ''
                return
            }
            await translateMessages(all.slice(start, start + batchSize), language, () => undefined)
        }
    } catch (error) {
        // Nothing lost: these headlines are translated when their repository opens.
        console.error('Trama: the recent headlines cannot be translated ahead of time.', error)
        preparedLanguage = ''
    }
}
