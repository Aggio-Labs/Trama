// main.ts: the entry point of Trama; mounts the app in the #app element of index.html.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import { mount } from 'svelte'
import './app.css'
import './app-menu.css'
import App from './App.svelte'

const target = document.getElementById('app')
if (!target) {
    throw new Error('index.html has no #app element.')
}

// The text of the home page the build put in #app, for the search engines, gives way to the app.
target.replaceChildren()

export default mount(App, { target })
