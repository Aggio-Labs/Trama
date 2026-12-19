// demoTranslations.ts: the demo translated by the build, so its headlines and its messages show at
// once in every language of Trama, where a visitor would otherwise wait for the models of their
// browser. The build runs the same Opus-MT models as the page (src/lib/opusModels.ts), with
// Transformers.js in Node. What it translated is kept in a folder (the cache of the workflow), so the
// next build translates only the new commits.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { env, pipeline, type TranslationPipeline } from '@huggingface/transformers'
import type { DemoData } from './src/lib/demoData'
import { francLanguage } from './src/lib/franc'
import { languages } from './src/lib/locales/languages'
import { models, pageTargets, route } from './src/lib/opusModels'
import type { CachedTranslation } from './src/lib/translationCache'

/** The translations of the demo, by language and then by text, as translationCache.ts takes them. */
export type DemoTranslations = Record<string, Record<string, CachedTranslation>>

// The lines translated together.
const batchSize = 16

/**
 * Translates the headlines and the messages of the demo into each language of Trama. cacheDir keeps
 * the models and the lines already translated, from one build to the next.
 */
export async function translateDemo(data: DemoData, cacheDir: string): Promise<DemoTranslations> {
    env.cacheDir = join(cacheDir, 'models')
    await mkdir(cacheDir, { recursive: true })
    const linesFile = join(cacheDir, 'lines.json')

    // The lines translated before, by pair of models and then by line.
    let known: Record<string, Record<string, string>> = {}
    try {
        known = JSON.parse(await readFile(linesFile, 'utf8')) as typeof known
    } catch {
        // The first build, or the cache was lost: everything is translated.
    }

    // Each text of the demo with its language: the headlines and the messages are read apart, as the
    // page reads them.
    const texts = new Map<string, string>()
    for (const commit of data.commits) {
        texts.set(commit.headline, francLanguage(commit.headline))
        const message = data.details[commit.oid]?.message
        if (message) {
            texts.set(message, francLanguage(message))
        }
    }

    // Every line each pair of models has to translate, by pair: the first pair of a route reads the
    // lines as written, the next one what the first wrote.
    // Every language of Trama, those added later too; one no model reaches is left to the page.
    const targets = Object.keys(languages).filter((target) => pageTargets.includes(target))
    const translations: DemoTranslations = {}
    for (const target of targets) {
        translations[target] = {}
    }
    for (const step of [0, 1]) {
        const wanted = new Map<string, Set<string>>()
        for (const [text, written] of texts) {
            for (const target of targets) {
                const from = written || 'en'
                const pairs = route(from, target)
                if (from === target || !pairs[step]) {
                    continue
                }
                for (const line of linesAfter(text, pairs.slice(0, step), known)) {
                    if (line.trim() && known[pairs[step]]?.[line] === undefined) {
                        wanted.set(pairs[step], (wanted.get(pairs[step]) ?? new Set()).add(line))
                    }
                }
            }
        }
        for (const [pair, lines] of wanted) {
            known[pair] = { ...known[pair], ...(await translateLines(pair, [...lines])) }
            await writeFile(linesFile, JSON.stringify(known))
        }
    }

    // Each text in each language, from the lines translated.
    for (const [text, written] of texts) {
        for (const target of targets) {
            if (written === target) {
                translations[target][text] = { problem: 'same', from: written }
            } else if (!written && target === 'en') {
                translations[target][text] = { problem: 'unknown', from: '' }
            } else {
                const from = written || 'en'
                const pairs = route(from, target)
                if (pairs.length > 0) {
                    translations[target][text] = { text: linesAfter(text, pairs, known).join('\n'), from }
                }
            }
        }
    }
    return translations
}

// The lines of a text once translated by the pairs given, one after the other; an empty line stays.
function linesAfter(text: string, pairs: string[], known: Record<string, Record<string, string>>): string[] {
    let lines = text.split('\n')
    for (const pair of pairs) {
        lines = lines.map((line) => (line.trim() ? (known[pair]?.[line] ?? line) : line))
    }
    return lines
}

// Translates lines with the model of a pair, a few at once.
async function translateLines(pair: string, lines: string[]): Promise<Record<string, string>> {
    const translator = (await pipeline('translation', models[pair], { dtype: 'q8' })) as TranslationPipeline
    const translated: Record<string, string> = {}
    try {
        for (let start = 0; start < lines.length; start += batchSize) {
            const batch = lines.slice(start, start + batchSize)
            const outputs = (await translator(batch)) as { translation_text: string }[]
            for (const [index, line] of batch.entries()) {
                translated[line] = outputs[index].translation_text
            }
        }
    } finally {
        await translator.dispose()
    }
    return translated
}
