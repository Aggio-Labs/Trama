// vite-env.d.ts: the types of the settings Vite gives the build (import.meta.env).
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

interface ImportMetaEnv {
    /** The Client ID of the GitHub App of Trama. */
    readonly VITE_GITHUB_CLIENT_ID?: string
    /** The name of the GitHub App in its address (github.com/apps/<slug>). */
    readonly VITE_GITHUB_APP_SLUG?: string
    /** The address of the Worker that trades the codes of GitHub for tokens. */
    readonly VITE_AUTH_URL?: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
