// pageTranslator.ts: the translator Trama brings itself, for the browsers that have none built in
// (Firefox, Safari, Vivaldi...). It runs the Opus-MT models of the University of Helsinki in the
// page, with Transformers.js: the models come once from Hugging Face, then stay in the cache of
// the browser; the messages are sent to no server, and it costs nothing. The library is loaded
// only at the first translation, so the app stays small for the others.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { TranslationPipeline } from '@huggingface/transformers'
import asyncifyScript from 'onnxruntime-web/ort-wasm-simd-threaded.asyncify.mjs?url'
import asyncifyWasm from 'onnxruntime-web/ort-wasm-simd-threaded.asyncify.wasm?url'
import plainScript from 'onnxruntime-web/ort-wasm-simd-threaded.mjs?url'
import plainWasm from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url'

// The models, each from one language to another; "mul" reads most languages.
const models: Record<string, string> = {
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

// The pipelines loaded, by their pair of languages.
const pipelines = new Map<string, Promise<TranslationPipeline>>()

// Loads the model of a pair of languages, once; onprogress gets its download, from 0 to 1.
function load(pair: string, onprogress: (loaded: number) => void): Promise<TranslationPipeline> {
    let loading = pipelines.get(pair)
    if (!loading) {
        loading = import('@huggingface/transformers').then(({ env, pipeline }) => {
            // The engine of the models (ONNX Runtime) from this site, not from a CDN: Transformers.js
            // picks its build for this browser, Trama serves the same one.
            const wasm = env.backends.onnx.wasm
            if (wasm) {
                const asyncify = JSON.stringify(wasm.wasmPaths ?? '').includes('asyncify')
                wasm.wasmPaths = asyncify
                    ? { mjs: asyncifyScript, wasm: asyncifyWasm }
                    : { mjs: plainScript, wasm: plainWasm }
            }
            return pipeline('translation', models[pair], {
                dtype: 'q8',
                progress_callback: (info) => {
                    if (info.status === 'progress_total') {
                        onprogress(info.progress / 100)
                    }
                },
            }) as Promise<TranslationPipeline>
        })
        pipelines.set(pair, loading)
        loading.catch(() => pipelines.delete(pair))
    }
    return loading
}

// Translates the lines of a text with the model of a pair, keeping the empty lines.
async function run(pair: string, lines: string[], onprogress: (loaded: number) => void): Promise<string[]> {
    const translator = await load(pair, onprogress)
    const result: string[] = []
    for (const line of lines) {
        if (!line.trim()) {
            result.push(line)
            continue
        }
        const [output] = (await translator(line)) as { translation_text: string }[]
        result.push(output.translation_text)
    }
    return result
}

/** The languages this translator writes to. */
export const pageTargets = ['de', 'en', 'es', 'fr', 'it']

/**
 * Translates the lines of a message from any language into one of pageTargets: by the model of the
 * pair when there is one, else through English.
 */
export async function translateInPage(
    lines: string[],
    from: string,
    target: string,
    onprogress: (loaded: number) => void,
): Promise<string[]> {
    if (models[`${from}>${target}`]) {
        return run(`${from}>${target}`, lines, onprogress)
    }
    const english = await run(models[`${from}>en`] ? `${from}>en` : 'mul>en', lines, onprogress)
    return target === 'en' ? english : run(`en>${target}`, english, onprogress)
}
