// site.ts: what the build of Trama adds for the search engines and the links shared. From the texts
// of src/lib/locales, it fills the home page (its title, its description, its Open Graph card, and
// the text of the home page, shown until the app starts), writes the page about Trama in every
// language (about/, fr/about/...) and the sitemap.xml that lists them.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { HtmlTagDescriptor, Plugin } from 'vite'
import { de } from './src/lib/locales/de'
import { en, type Messages } from './src/lib/locales/en'
import { es } from './src/lib/locales/es'
import { fr } from './src/lib/locales/fr'
import { it } from './src/lib/locales/it'

/** The address of Trama online, with its slash at the end. */
export const siteUrl = 'https://aggio-labs.github.io/Trama/'

// The code of Trama, linked from the page about it.
const sourceUrl = 'https://github.com/Aggio-Labs/Trama'

// What Trama uses of others, credited on the page about Trama: its name, the page of its platform or
// its documentation, and the key of what it is used for (conventions/Credits.md of Aggio Labs).
const credits = [
    { name: 'GitHub', url: 'https://docs.github.com/', key: 'about.creditGithub' },
    { name: 'Cloudflare Workers', url: 'https://developers.cloudflare.com/workers/', key: 'about.creditCloudflare' },
    {
        name: 'Translator API',
        url: 'https://developer.chrome.com/docs/ai/translator-api',
        key: 'about.creditTranslator',
    },
    { name: 'Opus-MT', url: 'https://github.com/Helsinki-NLP/Opus-MT', key: 'about.creditOpusMt' },
    {
        name: 'Transformers.js',
        url: 'https://huggingface.co/docs/transformers.js',
        key: 'about.creditTransformers',
    },
    { name: 'ONNX Runtime Web', url: 'https://onnxruntime.ai/docs/tutorials/web/', key: 'about.creditOnnx' },
    { name: 'franc', url: 'https://github.com/wooorm/franc', key: 'about.creditFranc' },
    { name: 'Svelte', url: 'https://svelte.dev/', key: 'about.creditSvelte' },
    { name: 'Vite', url: 'https://vite.dev/', key: 'about.creditVite' },
    { name: 'TypeScript', url: 'https://www.typescriptlang.org/', key: 'about.creditTypescript' },
    { name: 'Space Grotesk', url: 'https://github.com/floriankarsten/space-grotesk', key: 'about.creditFont' },
] as const

// The picture of a link shared (1200 by 630 pixels), in public.
const socialImage = 'social.png'

// The languages of the page about Trama: English first, the language of the home page.
const catalogs = { en, fr, es, de, it } satisfies Record<string, Messages>
type Language = keyof typeof catalogs
const languages = Object.keys(catalogs) as Language[]

// The names of the languages, each in itself, as the app shows them.
const languageNames: Record<Language, string> = {
    en: 'English',
    fr: 'Français',
    es: 'Español',
    de: 'Deutsch',
    it: 'Italiano',
}

// The locale of Open Graph of each language.
const ogLocales: Record<Language, string> = { en: 'en_US', fr: 'fr_FR', es: 'es_ES', de: 'de_DE', it: 'it_IT' }

// The texts of the keys that are strings (none of the page is plural).
type TextKey = { [Key in keyof Messages]: Messages[Key] extends string ? Key : never }[keyof Messages]

// The path of the page about Trama in a language, from the root of the site.
function aboutPath(language: Language): string {
    return language === 'en' ? 'about/' : `${language}/about/`
}

// A text made safe to put in HTML, in an element or an attribute.
function escape(text: string): string {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

// The mark of Trama, as Logo.svelte draws it.
function logo(size: number): string {
    return (
        `<svg class="logo" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">`
        + '<path class="logo-small" d="M3.5 14h9M8 14v12"/><path d="M14.5 6h14M21.5 6v20"/></svg>'
    )
}

// The mark of GitHub, as SignIn.svelte draws it.
const githubMark =
    'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7'
    + '-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.6'
    + '6.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 '
    + '0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1'
    + '.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c'
    + '0-4.42-3.58-8-8-8'

// The link to the code of Trama in the bar, as SourceLink.svelte draws it.
function sourceLink(label: string): string {
    return (
        `<a class="source-link" href="${sourceUrl}" title="${escape(label)}" aria-label="${escape(label)}">`
        + '<svg class="github-mark" width="20" height="20" viewBox="0 0 16 16" aria-hidden="true">'
        + `<path d="${githubMark}"/></svg></a>`
    )
}

// The description of Trama for the search engines (schema.org), in the home page.
function structuredData(): string {
    const data = {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Trama',
        url: siteUrl,
        description: en['site.description'],
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (web browser)',
        inLanguage: languages,
        isAccessibleForFree: true,
        license: 'https://www.gnu.org/licenses/gpl-3.0.html',
        codeRepository: sourceUrl,
        image: siteUrl + socialImage,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@type': 'Organization', name: 'Aggio Labs', url: 'https://github.com/Aggio-Labs' },
    }
    // A </script> in a text would end the element: < is written as an escape of JSON.
    return JSON.stringify(data).replace(/</g, '\\u003c')
}

// The tags of the head of a page: its description, its address and its card for the links shared.
function headTags(texts: Messages, language: Language, url: string, title: string, description: string) {
    const meta = (attributes: Record<string, string>): HtmlTagDescriptor => ({ tag: 'meta', attrs: attributes })
    return [
        meta({ name: 'description', content: description }),
        { tag: 'link', attrs: { rel: 'canonical', href: url } },
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:site_name', content: 'Trama' }),
        meta({ property: 'og:title', content: title }),
        meta({ property: 'og:description', content: description }),
        meta({ property: 'og:url', content: url }),
        meta({ property: 'og:image', content: siteUrl + socialImage }),
        meta({ property: 'og:image:width', content: '1200' }),
        meta({ property: 'og:image:height', content: '630' }),
        meta({ property: 'og:image:alt', content: texts['signIn.lead'] }),
        meta({ property: 'og:locale', content: ogLocales[language] }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
    ] satisfies HtmlTagDescriptor[]
}

// The tags as HTML, for a page written here rather than by Vite.
function tagsToHtml(tags: HtmlTagDescriptor[]): string {
    return tags
        .map((tag) => {
            const attributes = Object.entries(tag.attrs ?? {})
                .map(([name, value]) => ` ${name}="${escape(String(value))}"`)
                .join('')
            return `        <${tag.tag}${attributes}>\n`
        })
        .join('')
}

// The text of the home page, as SignIn.svelte shows it before the sign-in: in the page itself, so a
// search engine reads it without running the app, which replaces it as it starts.
function homeContent(): string {
    const t = (key: TextKey) => escape(en[key])
    return `
            <header class="top-bar">
                <a class="brand" href="./">${logo(22)}Trama</a>
                <span class="viewer">${sourceLink(en['bar.source'])}</span>
            </header>
            <main class="content">
                <section class="panel hero">
                    <div class="hero-mark">${logo(72)}</div>
                    <h1 class="hero-title">Trama</h1>
                    <p class="lead">${t('signIn.lead')}</p>
                    <ul class="features">
                        <li><strong>${t('signIn.readOnly')}</strong>${t('signIn.readOnlyText')}</li>
                        <li><strong>${t('signIn.everyBranch')}</strong>${t('signIn.everyBranchText')}</li>
                        <li><strong>${t('signIn.fast')}</strong>${t('signIn.fastText')}</li>
                    </ul>
                    <div class="landing">
                        <h2>${t('home.whatTitle')}</h2>
                        <p>${t('home.what')}</p>
                        <h2>${t('home.howTitle')}</h2>
                        <p>${t('home.how')}</p>
                        <p>${t('home.alternative')}</p>
                        <p><a href="./${aboutPath('en')}">${t('home.more')}</a></p>
                    </div>
                </section>
            </main>
        `
}

// The page about Trama in a language: plain HTML, readable without the app.
function aboutPage(language: Language, styleSheets: string[]): string {
    const texts = catalogs[language]
    const t = (key: TextKey) => escape(texts[key])
    const path = aboutPath(language)
    // The way back to the root of the site, from the folder of the page.
    const root = '../'.repeat(path.split('/').length - 1)
    const url = siteUrl + path
    const alternates = languages
        .map((other) => `        <link rel="alternate" hreflang="${other}" href="${siteUrl + aboutPath(other)}">\n`)
        .join('')
    const links = languages
        .map((other) =>
            other === language
                ? `                <a href="./" aria-current="page" lang="${other}">${languageNames[other]}</a>\n`
                : `                <a href="${root + aboutPath(other)}" hreflang="${other}" lang="${other}">`
                  + `${languageNames[other]}</a>\n`,
        )
        .join('')
    const shows = (['showsGraph', 'showsAuthors', 'showsChanges', 'showsHistory', 'showsTranslation'] as const)
        .map((key) => `                    <li>${t(`about.${key}`)}</li>\n`)
        .join('')
    const questions = (['change', 'private', 'other'] as const)
        .map(
            (key) =>
                `                    <dt>${t(`about.${key}Question`)}</dt>\n`
                + `                    <dd>${t(`about.${key}Answer`)}</dd>\n`,
        )
        .join('')
    const credited = credits
        .map(
            (credit) =>
                `                    <dt><a href="${credit.url}">${credit.name}</a></dt>\n`
                + `                    <dd>${t(credit.key)}</dd>\n`,
        )
        .join('')
    return `<!DOCTYPE html>
<!--
    ${path}index.html: the page about Trama (${language}), written by the build (site.ts)
    from src/lib/locales; never edited by hand.
-->
<html lang="${language}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${t('about.title')}</title>
${tagsToHtml(headTags(texts, language, url, texts['about.title'], texts['about.description']))}${alternates}\
        <link rel="alternate" hreflang="x-default" href="${siteUrl + aboutPath('en')}">
        <link rel="icon" type="image/svg+xml" href="${root}favicon.svg">
${styleSheets.map((sheet) => `        <link rel="stylesheet" href="${root + sheet}">\n`).join('')}\
    </head>
    <body>
        <header class="top-bar">
            <a class="brand" href="${root}">${logo(22)}Trama</a>
            <nav class="about-languages" aria-label="${t('about.languages')}">
${links}\
            </nav>
            ${sourceLink(texts['bar.source'])}
        </header>
        <main class="content">
            <article class="panel about">
                <h1>${t('about.heading')}</h1>
                <p class="lead">${t('about.intro')}</p>
                <h2>${t('about.showsTitle')}</h2>
                <ul class="features">
${shows}\
                </ul>
                <h2>${t('about.safeTitle')}</h2>
                <p>${t('about.safe')}</p>
                <h2>${t('about.alternativeTitle')}</h2>
                <p>${t('about.alternative')}</p>
                <h2>${t('about.openTitle')}</h2>
                <p>${t('about.open')}</p>
                <p><a href="${sourceUrl}">${t('about.source')}</a></p>
                <h2>${t('about.creditsTitle')}</h2>
                <p>${t('about.creditsIntro')}</p>
                <dl class="questions credits">
${credited}\
                </dl>
                <p class="credits-note">${t('about.creditsNote')}</p>
                <h2>${t('about.questionsTitle')}</h2>
                <dl class="questions">
${questions}\
                </dl>
                <p class="about-open"><a class="button primary" href="${root}">${t('about.openApp')}</a></p>
            </article>
        </main>
    </body>
</html>
`
}

// The sitemap: the home page, and the page about Trama in each language with its translations.
function sitemap(): string {
    const today = new Date().toISOString().slice(0, 10)
    const alternates = languages
        .map((other) => `        <xhtml:link rel="alternate" hreflang="${other}" href="${siteUrl + aboutPath(other)}"/>\n`)
        .join('')
    const abouts = languages
        .map((language) => `    <url>\n        <loc>${siteUrl + aboutPath(language)}</loc>\n`
            + `        <lastmod>${today}</lastmod>\n${alternates}    </url>\n`)
        .join('')
    return `<?xml version="1.0" encoding="UTF-8"?>
<!-- sitemap.xml: the pages of Trama, written by the build (site.ts). -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
    <url>
        <loc>${siteUrl}</loc>
        <lastmod>${today}</lastmod>
    </url>
${abouts}</urlset>
`
}

/** The plugin of Vite that adds to the build what the search engines read (see the top of this file). */
export function site(): Plugin {
    return {
        name: 'trama-site',
        transformIndexHtml: {
            order: 'pre',
            handler(html) {
                return {
                    html: html
                        .replace(/<title>.*<\/title>/, `<title>${escape(en['site.title'])}</title>`)
                        .replace('<div id="app"></div>', `<div id="app">${homeContent()}</div>`),
                    // At the end of the head, after its charset, which must come first.
                    tags: [
                        ...headTags(en, 'en', siteUrl, en['site.title'], en['site.description']),
                        { tag: 'script', attrs: { type: 'application/ld+json' }, children: structuredData() },
                    ].map((tag) => ({ ...tag, injectTo: 'head' as const })),
                }
            },
        },
        generateBundle(_options, bundle) {
            // The style sheets of the app, which the pages about Trama share.
            const styleSheets = Object.values(bundle)
                .filter((file) => file.type === 'chunk' && file.isEntry)
                .flatMap((chunk) => (chunk.type === 'chunk' ? [...(chunk.viteMetadata?.importedCss ?? [])] : []))
            for (const language of languages) {
                this.emitFile({
                    type: 'asset',
                    fileName: `${aboutPath(language)}index.html`,
                    source: aboutPage(language, styleSheets),
                })
            }
            this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() })
        },
    }
}
