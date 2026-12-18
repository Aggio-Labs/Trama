// translate.ts: the translation of the message of a commit, by the translator built in the browser
// (the Translator and LanguageDetector APIs of Chrome and Edge). It runs on the computer of the
// user: the message is sent to no server, and costs nothing. Browsers without it offer no
// translation.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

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

/** True when this browser can translate (Chrome 138 and later, Edge 148 and later). */
export const translationSupported = !!api.Translator && !!api.LanguageDetector

/** Why a message was not translated. */
export type TranslationProblem = 'same' | 'unknown' | 'unavailable'

/** A message translated, or why it was not, with the language it was written in. */
export type Translation =
    | { text: string; from: string }
    | { problem: TranslationProblem; from: string }

// The least confidence of the detector to trust the language it finds.
const minConfidence = 0.5

// The detector and the translators made, kept for the next messages.
let detector: Promise<BuiltInDetector> | null = null
const translators = new Map<string, Promise<BuiltInTranslator>>()

/**
 * Translates a message into the language given. Must start from a click: the browser downloads
 * its models only then. onprogress gets the progress of a download, from 0 to 1.
 */
export async function translateMessage(
    message: string,
    target: string,
    onprogress: (loaded: number) => void,
): Promise<Translation> {
    if (!api.Translator || !api.LanguageDetector) {
        return { problem: 'unavailable', from: '' }
    }
    const monitor = (download: DownloadMonitor) =>
        download.addEventListener('downloadprogress', (event) => onprogress(event.loaded))

    if (!detector) {
        detector = api.LanguageDetector.create({ monitor })
        detector.catch(() => (detector = null))
    }
    const [best] = await (await detector).detect(message)
    if (!best || best.detectedLanguage === 'und' || best.confidence < minConfidence) {
        return { problem: 'unknown', from: '' }
    }
    const from = best.detectedLanguage.split('-')[0]
    if (from === target) {
        return { problem: 'same', from }
    }
    const pair = { sourceLanguage: from, targetLanguage: target }
    if ((await api.Translator.availability(pair)) === 'unavailable') {
        return { problem: 'unavailable', from }
    }
    const key = `${from}>${target}`
    let translator = translators.get(key)
    if (!translator) {
        translator = api.Translator.create({ ...pair, monitor })
        translators.set(key, translator)
        translator.catch(() => translators.delete(key))
    }
    const ready = await translator

    // Line by line, so the message keeps its paragraphs and its lists.
    const lines: string[] = []
    for (const line of message.split('\n')) {
        lines.push(line.trim() ? await ready.translate(line) : line)
    }
    return { text: lines.join('\n'), from }
}

/** The name of a language in the language shown (anglais, English...). */
export function languageName(code: string, shownIn: string): string {
    try {
        return new Intl.DisplayNames([shownIn], { type: 'language' }).of(code) ?? code
    } catch {
        return code
    }
}
