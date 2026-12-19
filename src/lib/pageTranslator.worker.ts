// pageTranslator.worker.ts: the translator Trama brings itself, for the browsers that have none
// built in (Firefox, Safari, Vivaldi...), run in a Web Worker so the page never waits for it. It
// runs the Opus-MT models of the University of Helsinki with Transformers.js: the models come once
// from Hugging Face, then stay in the cache of the browser; the messages are sent to no server, and
// it costs nothing. pageTranslator.ts starts it at the first translation and sends it the lines.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { env, pipeline, type TranslationPipeline } from '@huggingface/transformers'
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

// The pipelines loaded, by their pair of languages, the one used last at the end.
const pipelines = new Map<string, Promise<TranslationPipeline>>()

// The most models kept in memory at once: two, for a translation through English. Each takes
// around 100 MB, and a tablet closes a page that holds more (Safari and Vivaldi on iPad).
const maxModels = 2

// The end of the last translation asked for: ONNX Runtime runs one model at a time, and fails when a
// second translation starts during the first (the headlines of the graph and the panel at once).
// A request loads its models in turn too, so two models never download or load at the same time.
let lastRun: Promise<unknown> = Promise.resolve()

// Runs a translation once those asked for before it are done.
function inTurn<T>(task: () => Promise<T>): Promise<T> {
    const result = lastRun.then(task, task)
    lastRun = result.catch(() => undefined)
    return result
}

// Loads the model of a pair of languages, once; onprogress gets its download, from 0 to 1. A model
// that fails to load (a download cut short leaves a broken file in the cache) is removed from the
// cache, so the next visit of the page downloads it again (this one keeps the broken file in memory).
function load(pair: string, onprogress: (loaded: number) => void): Promise<TranslationPipeline> {
    let loading = pipelines.get(pair)
    if (loading) {
        // Used last now: the last to be let go.
        pipelines.delete(pair)
        pipelines.set(pair, loading)
    } else {
        letGo(maxModels - 1)
        loading = (async () => {
            // The engine of the models (ONNX Runtime) from this site, not from a CDN: Transformers.js
            // picks its build for this browser, Trama serves the same one.
            const wasm = env.backends.onnx.wasm
            if (wasm) {
                const asyncify = JSON.stringify(wasm.wasmPaths ?? '').includes('asyncify')
                wasm.wasmPaths = asyncify
                    ? { mjs: asyncifyScript, wasm: asyncifyWasm }
                    : { mjs: plainScript, wasm: plainWasm }
            }
            try {
                return (await pipeline('translation', models[pair], {
                    dtype: 'q8',
                    progress_callback: (info) => {
                        if (info.status === 'progress_total') {
                            onprogress(info.progress / 100)
                        }
                    },
                })) as TranslationPipeline
            } catch (error) {
                await forget(env.cacheKey, models[pair])
                throw error
            }
        })()
        pipelines.set(pair, loading)
        loading.catch((error: unknown) => {
            console.error(`Trama: the model ${models[pair]} cannot be loaded.`, error)
            pipelines.delete(pair)
        })
    }
    return loading
}

// Frees the models used longest ago, so that no more than keep stay in memory.
function letGo(keep: number) {
    for (const [pair, loading] of pipelines) {
        if (pipelines.size <= keep) {
            break
        }
        pipelines.delete(pair)
        loading.then((translator) => translator.dispose()).catch(() => undefined)
    }
}

// Removes the files of a model from the cache of the browser.
async function forget(cacheKey: string, model: string) {
    try {
        const cache = await caches.open(cacheKey)
        for (const request of await cache.keys()) {
            if (request.url.includes(`/${model}/`)) {
                await cache.delete(request)
            }
        }
    } catch {
        // No cache to clean: the model will be downloaded again anyway.
    }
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

/** A request of the page: the lines of a message to translate from a language into another. */
export interface TranslationRequest {
    id: number
    lines: string[]
    from: string
    target: string
}

/** An answer to the page: the download of a model, the lines translated, or why they were not. */
export type TranslationAnswer =
    | { id: number; progress: number }
    | { id: number; lines: string[] }
    | { id: number; error: string }

// Translates the lines of a message from any language: by the model of the pair when there is
// one, else through English.
async function translate(lines: string[], from: string, target: string, onprogress: (loaded: number) => void) {
    if (models[`${from}>${target}`]) {
        return run(`${from}>${target}`, lines, onprogress)
    }
    const english = await run(models[`${from}>en`] ? `${from}>en` : 'mul>en', lines, onprogress)
    return target === 'en' ? english : run(`en>${target}`, english, onprogress)
}

// Answers each request of the page, one after the other.
self.addEventListener('message', (event: MessageEvent<TranslationRequest>) => {
    const { id, lines, from, target } = event.data
    const answer = (message: TranslationAnswer) => self.postMessage(message)
    inTurn(() => translate(lines, from, target, (progress) => answer({ id, progress })))
        .then((translated) => answer({ id, lines: translated }))
        .catch((error: unknown) => answer({ id, error: error instanceof Error ? error.message : String(error) }))
})
