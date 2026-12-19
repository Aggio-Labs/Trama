// pageTranslator.ts: the side of the page of the translator Trama brings itself, for the browsers
// that have none built in (Firefox, Safari, Vivaldi...). The models run in a Web Worker
// (pageTranslator.worker.ts), started at the first translation, so the page stays smooth while
// they work; this file sends it the lines and gives back what it answers.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { TranslationAnswer, TranslationRequest } from './pageTranslator.worker'

/** The languages this translator writes to. */
export const pageTargets = ['de', 'en', 'es', 'fr', 'it']

// The worker, once started, and the requests it has not answered yet.
let worker: Worker | null = null
let lastId = 0
interface Pending {
    resolve: (lines: string[]) => void
    reject: (error: Error) => void
    onprogress: (loaded: number) => void
}
const pending = new Map<number, Pending>()

// Starts the worker, once, and dispatches its answers to the requests.
function start(): Worker {
    if (!worker) {
        worker = new Worker(new URL('./pageTranslator.worker.ts', import.meta.url), { type: 'module' })
        worker.addEventListener('message', (event: MessageEvent<TranslationAnswer>) => {
            const answer = event.data
            const request = pending.get(answer.id)
            if (!request) {
                return
            }
            if ('progress' in answer) {
                request.onprogress(answer.progress)
                return
            }
            pending.delete(answer.id)
            if ('lines' in answer) {
                request.resolve(answer.lines)
            } else {
                request.reject(new Error(answer.error))
            }
        })
        // A worker that fails to start or crashes answers nothing more: its requests fail, and the
        // next translation starts a new one.
        worker.addEventListener('error', (event) => {
            event.preventDefault()
            worker?.terminate()
            worker = null
            for (const request of pending.values()) {
                request.reject(new Error(event.message || 'The translator stopped'))
            }
            pending.clear()
        })
    }
    return worker
}

/**
 * Translates the lines of a message from any language into one of pageTargets, in the worker;
 * onprogress gets the download of a model, from 0 to 1.
 */
export function translateInPage(
    lines: string[],
    from: string,
    target: string,
    onprogress: (loaded: number) => void,
): Promise<string[]> {
    const id = ++lastId
    return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject, onprogress })
        start().postMessage({ id, lines, from, target } satisfies TranslationRequest)
    })
}
