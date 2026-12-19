// vite.config.ts: the settings of Vite, which serves Trama while it is written (npm run dev) and
// builds it for GitHub Pages (npm run build, into dist).
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'
import { demo } from './demo'
import { site } from './site'

export default defineConfig({
    // Relative paths, so the build runs under https://aggio-labs.github.io/Trama/ as anywhere else.
    base: './',
    // site: the texts the search engines read, the pages about Trama and the sitemap (see site.ts).
    // demo: the history of Trama recorded for the demo, with GITHUB_TOKEN (see demo.ts).
    plugins: [svelte(), site(), demo()],
    // The translator of the page runs in a worker that loads its engine as a module.
    worker: { format: 'es' },
    build: {
        // Transformers.js (the translator for the browsers that have none) is a chunk of its own,
        // loaded only at the first translation; it is larger than the default limit.
        chunkSizeWarningLimit: 600,
    },
})
