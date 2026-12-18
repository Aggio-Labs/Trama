// vite.config.ts: the settings of Vite, which serves Trama while it is written (npm run dev) and
// builds it for GitHub Pages (npm run build, into dist).
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

export default defineConfig({
    // Relative paths, so the build runs under https://aggio-labs.github.io/Trama/ as anywhere else.
    base: './',
    plugins: [svelte()],
    build: {
        // Transformers.js (the translator for the browsers that have none) is a chunk of its own,
        // loaded only at the first translation; it is larger than the default limit.
        chunkSizeWarningLimit: 600,
    },
})
