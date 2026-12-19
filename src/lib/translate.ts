// translate.ts: the translation of the message of a commit. It takes the translator built in the
// browser when there is one (the Translator and LanguageDetector APIs of Chrome and Edge), else
// the one Trama brings (pageTranslator.ts), for Firefox, Safari, Vivaldi... Both run on the
// computer of the user: the message is sent to no server, and costs nothing.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { pageTargets } from './opusModels'
import { translateInPage } from './pageTranslator'
import { cachedTranslation, keepTranslation, type CachedTranslation } from './translationCache'

/** What the browser says of a translation or a detection: ready, to download, or impossible. */
type Availability = 'available' | 'downloadable' | 'downloading' | 'unavailable'

/** The progress of the download of a model, from 0 to 1. */
interface DownloadMonitor {
    addEventListener(type: 'downloadprogress', listener: (event: { loaded: number }) => void): void
}

interface BuiltInTranslator {
    translate(text: string): Promise<string>
}

interface BuiltInDetector {
    detect(text: string): Promise<{ detectedLanguage: string; confidence: number }[]>
}

interface TranslatorFactory {
    availability(options: { sourceLanguage: string; targetLanguage: string }): Promise<Availability>
    create(options: {
        sourceLanguage: string
        targetLanguage: string
        monitor?: (monitor: DownloadMonitor) => void
    }): Promise<BuiltInTranslator>
}

interface DetectorFactory {
    create(options?: { monitor?: (monitor: DownloadMonitor) => void }): Promise<BuiltInDetector>
}

const api = globalThis as unknown as { Translator?: TranslatorFactory; LanguageDetector?: DetectorFactory }

/** Why a message was not translated. */
export type TranslationProblem = 'same' | 'unknown' | 'unavailable'

/** A message translated, or why it was not, with the language it was written in. */
export type Translation =
    | { text: string; from: string }
    | { problem: TranslationProblem; from: string }

// The least confidence of the detector of the browser to trust the language it finds.
const minConfidence = 0.5

// The detector and the translators of the browser made, kept for the next messages.
let detector: Promise<BuiltInDetector> | null = null
const translators = new Map<string, Promise<BuiltInTranslator>>()

// The language of a message: by the detector of the browser, else by franc (loaded only then);
// '' when unknown.
async function detect(message: string, monitor: (download: DownloadMonitor) => void): Promise<string> {
    if (api.LanguageDetector) {
        try {
            if (!detector) {
                detector = api.LanguageDetector.create({ monitor })
                detector.catch(() => (detector = null))
            }
            const [best] = await (await detector).detect(message)
            if (best && best.detectedLanguage !== 'und' && best.confidence >= minConfidence) {
                return best.detectedLanguage.split('-')[0]
            }
            return ''
        } catch {
            // The detector of the browser cannot run here: franc reads the message instead.
        }
    }
    const { francLanguage } = await import('./franc')
    return francLanguage(message)
}

// The translator of the browser for a pair of languages, or null when it cannot translate it.
async function builtInTranslator(
    from: string,
    target: string,
    monitor: (download: DownloadMonitor) => void,
): Promise<BuiltInTranslator | null> {
    if (!api.Translator) {
        return null
    }
    const pair = { sourceLanguage: from, targetLanguage: target }
    try {
        if ((await api.Translator.availability(pair)) === 'unavailable') {
            return null
        }
        const key = `${from}>${target}`
        let translator = translators.get(key)
        if (!translator) {
            translator = api.Translator.create({ ...pair, monitor })
            translators.set(key, translator)
            translator.catch(() => translators.delete(key))
        }
        return await translator
    } catch {
        return null
    }
}

/**
 * Translates a message into the language given. Must start from a click: the browser downloads
 * its models only then. onprogress gets the progress of a download, from 0 to 1.
 */
export async function translateMessage(
    message: string,
    target: string,
    onprogress: (loaded: number) => void,
): Promise<Translation> {
    const [translation] = await translateMessages([message], target, onprogress)
    return translation
}

/**
 * Translates messages into the language given, at once: the translator Trama brings is much faster
 * with several lines together than one after the other. A message translated before is not
 * translated again (translationCache.ts).
 */
export async function translateMessages(
    messages: string[],
    target: string,
    onprogress: (loaded: number) => void,
): Promise<Translation[]> {
    const monitor = (download: DownloadMonitor) =>
        download.addEventListener('downloadprogress', (event) => onprogress(event.loaded))
    const results: (Translation | undefined)[] = messages.map((message) => cachedTranslation(target, message))
    const done = (index: number, translation: Translation) => {
        results[index] = translation
        if (!('problem' in translation && translation.problem === 'unavailable')) {
            keepTranslation(target, messages[index], translation as CachedTranslation)
        }
    }

    // The messages still to translate, by the language they are written in.
    const byLanguage = new Map<string, number[]>()
    for (const [index, message] of messages.entries()) {
        if (results[index]) {
            continue
        }
        let from = await detect(message, monitor)
        if (from === target) {
            done(index, { problem: 'same', from })
            continue
        }
        // A message too short to tell is most often in English.
        if (!from) {
            if (target === 'en') {
                done(index, { problem: 'unknown', from })
                continue
            }
            from = 'en'
        }
        byLanguage.set(from, [...(byLanguage.get(from) ?? []), index])
    }

    for (const [from, indexes] of byLanguage) {
        const builtIn = await builtInTranslator(from, target, monitor)
        if (builtIn) {
            for (const index of indexes) {
                // Line by line, so the message keeps its paragraphs and its lists.
                const translated: string[] = []
                for (const line of messages[index].split('\n')) {
                    translated.push(line.trim() ? await builtIn.translate(line) : line)
                }
                done(index, { text: translated.join('\n'), from })
            }
        } else if (!pageTargets.includes(target)) {
            for (const index of indexes) {
                done(index, { problem: 'unavailable', from })
            }
        } else {
            // Every line of every message in one request, then each message gets its lines back.
            const lines = indexes.map((index) => messages[index].split('\n'))
            const translated = await translateInPage(lines.flat(), from, target, onprogress)
            let next = 0
            for (const [position, index] of indexes.entries()) {
                const count = lines[position].length
                done(index, { text: translated.slice(next, next + count).join('\n'), from })
                next += count
            }
        }
    }
    return results as Translation[]
}

/** The name of a language in the language shown (anglais, English...). */
export function languageName(code: string, shownIn: string): string {
    try {
        return new Intl.DisplayNames([shownIn], { type: 'language' }).of(code) ?? code
    } catch {
        return code
    }
}
