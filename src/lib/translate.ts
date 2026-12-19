// translate.ts: the translation of the message of a commit. It takes the translator built in the
// browser when there is one (the Translator and LanguageDetector APIs of Chrome and Edge), else
// the one Trama brings (pageTranslator.ts), for Firefox, Safari, Vivaldi... Both run on the
// computer of the user: the message is sent to no server, and costs nothing.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { pageTargets, translateInPage } from './pageTranslator'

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

// The languages franc chooses among, and the highest score the second best may have for franc to
// be trusted (see detect).
const francLanguages = ['eng', 'fra', 'spa', 'deu', 'ita']
const maxFrancRival = 0.8

// The codes of franc (ISO 639-3) of the languages most found in commits, and theirs in ISO 639-1.
const shortCodes: Record<string, string> = {
    eng: 'en', fra: 'fr', spa: 'es', deu: 'de', por: 'pt', ita: 'it', nld: 'nl', rus: 'ru', ukr: 'uk',
    pol: 'pl', tur: 'tr', cmn: 'zh', jpn: 'ja', kor: 'ko', arb: 'ar', hin: 'hi', ind: 'id', vie: 'vi',
}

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
    // franc gives 1 to the language it finds best and less to the others: it is trusted only when
    // no other comes close, among the languages Trama translates (a headline in English, short,
    // often looks French or Spanish to it, and would load a model for nothing).
    const { francAll } = await import('franc-min')
    const [[code], [, second] = ['und', 0]] = francAll(message, { only: francLanguages })
    return code === 'und' || second > maxFrancRival ? '' : (shortCodes[code] ?? code)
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
    const monitor = (download: DownloadMonitor) =>
        download.addEventListener('downloadprogress', (event) => onprogress(event.loaded))

    let from = await detect(message, monitor)
    if (from === target) {
        return { problem: 'same', from }
    }
    // A message too short to tell is most often in English.
    if (!from) {
        if (target === 'en') {
            return { problem: 'unknown', from }
        }
        from = 'en'
    }

    // Line by line, so the message keeps its paragraphs and its lists.
    const lines = message.split('\n')
    const builtIn = await builtInTranslator(from, target, monitor)
    if (builtIn) {
        const translated: string[] = []
        for (const line of lines) {
            translated.push(line.trim() ? await builtIn.translate(line) : line)
        }
        return { text: translated.join('\n'), from }
    }
    if (!pageTargets.includes(target)) {
        return { problem: 'unavailable', from }
    }
    return { text: (await translateInPage(lines, from, target, onprogress)).join('\n'), from }
}

/** The name of a language in the language shown (anglais, English...). */
export function languageName(code: string, shownIn: string): string {
    try {
        return new Intl.DisplayNames([shownIn], { type: 'language' }).of(code) ?? code
    } catch {
        return code
    }
}
