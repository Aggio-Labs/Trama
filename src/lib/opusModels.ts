// opusModels.ts: the Opus-MT models of the University of Helsinki that Trama translates with, when
// the browser has no translator of its own, and the way from one language to another through them.
// The worker of the page (pageTranslator.worker.ts) and the build of the demo (demo.ts) share them.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

/** The models, each from one language to another; "mul" reads most languages. */
export const models: Record<string, string> = {
    'en>de': 'Xenova/opus-mt-en-de',
    'en>es': 'Xenova/opus-mt-en-es',
    'en>fr': 'Xenova/opus-mt-en-fr',
    'en>it': 'Xenova/opus-mt-en-it',
    'de>en': 'Xenova/opus-mt-de-en',
    'es>en': 'Xenova/opus-mt-es-en',
    'fr>en': 'Xenova/opus-mt-fr-en',
    'it>en': 'Xenova/opus-mt-it-en',
    'de>fr': 'Xenova/opus-mt-de-fr',
    'es>fr': 'Xenova/opus-mt-es-fr',
    'fr>de': 'Xenova/opus-mt-fr-de',
    'fr>es': 'Xenova/opus-mt-fr-es',
    'mul>en': 'Xenova/opus-mt-mul-en',
}

/** The languages these models write to: English, and each one a model reaches from English. */
export const pageTargets = [
    'en',
    ...Object.keys(models).flatMap((pair) => (pair.startsWith('en>') ? [pair.slice(3)] : [])),
]

/**
 * The pairs of models a text goes through from a language to another: the pair itself when there is
 * a model for it, else through English; none when no model reaches the language.
 */
export function route(from: string, target: string): string[] {
    if (models[`${from}>${target}`]) {
        return [`${from}>${target}`]
    }
    const toEnglish = models[`${from}>en`] ? `${from}>en` : 'mul>en'
    if (target === 'en') {
        return [toEnglish]
    }
    return models[`en>${target}`] ? [toEnglish, `en>${target}`] : []
}
