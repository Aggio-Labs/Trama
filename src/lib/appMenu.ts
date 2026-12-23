// appMenu.ts: the menu of the bar that goes from one web application of Aggio Labs to another, as
// HTML: the app (App.svelte) and the pages written by the build (site.ts) show the same. It is copied
// from assets/web/app-menu.html of Aggio-Labs/.github (conventions/WebDesign.md), its look in
// src/app-menu.css: change it there first.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Messages } from './locales/en'
import type { Language } from './locales/languages'

/** The button of the bar and its menu, with the texts of a language. */
export function appMenu(texts: Messages, language: Language): string {
    // A text of the menu, made safe to put in HTML.
    const t = (key: 'menu.button' | 'menu.label' | 'menu.bandolo' | 'menu.ordito' | 'menu.trama' | 'menu.all') =>
        texts[key].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
    // The page of all the applications is in French and in English.
    const home = language === 'fr' ? 'https://aggiolabs.app/' : 'https://aggiolabs.app/en/'
    return `<button type="button" class="app-menu-button" popovertarget="app-menu" aria-label="${t('menu.button')}">
    <svg class="app-menu-mark" viewBox="0 0 32 32" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M3.5 14h9M8 14v12" opacity=".7"></path><path d="M14.5 6h14M21.5 6v20"></path></g>
    </svg>
    <span>Trama</span>
    <svg class="app-menu-chevron" viewBox="0 0 16 16" aria-hidden="true">
        <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
    </svg>
</button>
<nav id="app-menu" class="app-menu" popover aria-label="${t('menu.label')}">
    <ul>
        <li>
            <a class="app-menu-bandolo" href="https://bandolo.aggiolabs.app/">
                <svg viewBox="0 0 32 32" aria-hidden="true">
                    <path d="M11 12 24 8M12 14 22 25" stroke="currentColor" stroke-width="2.4"></path>
                    <g fill="currentColor"><circle cx="11" cy="13" r="8"></circle><circle cx="25" cy="8" r="4.8"></circle><circle cx="22" cy="25" r="5.8"></circle></g>
                </svg>
                <span><strong>Bandolo</strong> ${t('menu.bandolo')}</span>
            </a>
        </li>
        <li>
            <a class="app-menu-ordito" href="https://ordito.aggiolabs.app/">
                <svg viewBox="13 56 173 89" aria-hidden="true">
                    <defs><mask id="app-menu-behind" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200"><rect width="200" height="200" fill="#fff"></rect>
                    <circle cx="100" cy="100" r="48.5" fill="#000"></circle></mask><mask id="app-menu-before" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200"><rect width="200" height="200" fill="#fff"></rect>
                    <path d="M179.7 67.8 L180 68.9 L179.9 70.2 L179.5 71.7 L178.8 73.2 L177.7 74.9 L176.2 76.6 L174.5 78.5 L172.4 80.4 L170.1 82.5 L167.4 84.6 L164.4 86.8 L161.2 89 L157.6 91.3 L153.9 93.6 L149.9 96 L145.7 98.3 L141.3 100.7 L136.7 103.1 L132 105.5 L127.2 107.8 L122.2 110.1 L117.1 112.3 L111.9 114.5 L106.7 116.7 L101.5 118.8 L96.3 120.8 L91.1 122.7 L85.9 124.5 L80.8 126.2 L75.7 127.8 L70.8 129.2 L66 130.6 L61.3 131.8 L56.8 132.8 L52.5 133.8 L48.4 134.6 L44.5 135.2 L40.8 135.7 L37.5 136.1 L34.3 136.2 L31.5 136.3 L28.9 136.2 L26.7 135.9 L24.7 135.4 L23.1 134.8 L21.8 134.1 L20.9 133.2 L20.3 132.2" fill="none" stroke="#000" stroke-width="21"></path></mask>
                    </defs>
                    <path d="M20.3 132.2 L20 131.1 L20.1 129.8 L20.5 128.3 L21.2 126.8 L22.3 125.1 L23.8 123.4 L25.5 121.5 L27.6 119.6 L29.9 117.5 L32.6 115.4 L35.6 113.2 L38.9 111 L42.4 108.7 L46.1 106.4 L50.1 104 L54.3 101.7 L58.7 99.3 L63.3 96.9 L68 94.5 L72.8 92.2 L77.8 89.9 L82.9 87.7 L88.1 85.5 L93.3 83.3 L98.5 81.2 L103.7 79.2 L108.9 77.3 L114.1 75.5 L119.2 73.8 L124.3 72.2 L129.2 70.8 L134 69.4 L138.7 68.2 L143.2 67.2 L147.5 66.2 L151.6 65.4 L155.5 64.8 L159.2 64.3 L162.6 63.9 L165.7 63.8 L168.5 63.7 L171.1 63.9 L173.3 64.1 L175.3 64.6 L176.9 65.2 L178.2 65.9 L179.1 66.8 L179.7 67.8" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" mask="url(#app-menu-behind)"></path>
                    <circle cx="100" cy="100" r="38" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" mask="url(#app-menu-before)"></circle>
                    <path d="M179.7 67.8 L180 68.9 L179.9 70.2 L179.5 71.7 L178.8 73.2 L177.7 74.9 L176.2 76.6 L174.5 78.5 L172.4 80.4 L170.1 82.5 L167.4 84.6 L164.4 86.8 L161.2 89 L157.6 91.3 L153.9 93.6 L149.9 96 L145.7 98.3 L141.3 100.7 L136.7 103.1 L132 105.5 L127.2 107.8 L122.2 110.1 L117.1 112.3 L111.9 114.5 L106.7 116.7 L101.5 118.8 L96.3 120.8 L91.1 122.7 L85.9 124.5 L80.8 126.2 L75.7 127.8 L70.8 129.2 L66 130.6 L61.3 131.8 L56.8 132.8 L52.5 133.8 L48.4 134.6 L44.5 135.2 L40.8 135.7 L37.5 136.1 L34.3 136.2 L31.5 136.3 L28.9 136.2 L26.7 135.9 L24.7 135.4 L23.1 134.8 L21.8 134.1 L20.9 133.2 L20.3 132.2" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round"></path>
                </svg>
                <span><strong>Ordito</strong> ${t('menu.ordito')}</span>
            </a>
        </li>
        <li>
            <a class="app-menu-trama" href="https://trama.aggiolabs.app/" aria-current="page">
                <svg viewBox="0 0 32 32" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M3.5 14h9M8 14v12" opacity=".7"></path><path d="M14.5 6h14M21.5 6v20"></path></g>
                </svg>
                <span><strong>Trama</strong> ${t('menu.trama')}</span>
            </a>
        </li>
        <li class="app-menu-home">
            <a href="${home}">${t('menu.all')}</a>
        </li>
    </ul>
</nav>`
}
