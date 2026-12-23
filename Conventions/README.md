# Conventions of Trama

The rules of this repository only, each with its reason. The rules every
repository of Aggio Labs follows (Git, Files, Markdown, HTML, CSS, Web Design,
Credits) are in <https://github.com/Aggio-Labs/.github/tree/main/conventions>
and are not repeated here.

## What Trama Is

- **Online, on GitHub**: a person signs in with their GitHub account; there are
  no local repositories. *Why: the repositories to look at already live on
  GitHub, and the app needs no install.*
- **Read only**: Trama shows commits and branches, and never creates a branch,
  merges or changes anything. The permissions it asks of GitHub stay minimal.
  *Why: a viewer that cannot change a repository can be trusted with any of
  them.*
- **What it shows**: the graph of the commits of a repository, its branches
  and tags in a column at the left joined to their commits, the picture of the
  author in each commit; a commit picked opens its files and their
  differences, and the history of each file.

## The Code

- **Svelte and TypeScript, built by Vite.** *Why: a small, fast app with types,
  and a build with nothing to set up.*
- **The data from the GraphQL API of GitHub**, which gives the commits and the
  branches in few requests.
- **The graph drawn on a canvas**, never in SVG. *Why: a canvas keeps up with
  thousands of commits, where thousands of SVG elements slow the page.*
- **The commits loaded by pages** as the graph scrolls, never all at once.
  *Why: a large repository has hundreds of thousands of commits.* The default
  branch is paged to its first commit; each other branch until it reaches a
  commit already loaded.
- **The details of a commit from the REST API** (its files and their
  differences), the history of a file from the GraphQL API. *Why: the GraphQL
  API of GitHub gives no differences.*
- **The styles in `src/app.css`**, never in a `<style>` of a component, so
  Stylelint checks them all; the graph reads its colours there, as custom
  properties, so it follows the dark mode.
- **The menu of the applications copied** from `assets/web` of
  `Aggio-Labs/.github` (convention Web Design): its HTML in
  `src/lib/appMenu.ts`, for the app and the pages the build writes, its look in
  `src/app-menu.css`. *Why: it is the same in every application, so it is
  changed there first.*
- **Every text shown in a catalog of `src/lib/locales`**, read with `t()` of
  `src/lib/i18n.svelte.ts`, never written in a component: English (`en.ts`),
  French, Spanish, German and Italian. A key missing in a language fails
  `npm run check`. Trama starts in the language the user chose, else the
  first of their browser it speaks, else English; the first choice of the
  bar, *Language of the browser*, forgets the language chosen. *Why: Trama
  is open to anyone; with every text in one place, a new language is one
  more file.*
- **The messages of the commits translated on the computer of the user**,
  never by a server: by the translator built in the browser (Chrome, Edge),
  else by the Opus-MT models of the University of Helsinki (CC BY 4.0), run
  in the page by Transformers.js and loaded only at the first translation.
  *Why: the messages of a private repository must not leave the computer,
  and Trama asks for no paid service.*
- **A translation shown in italics**, in the graph and in the panel, with a
  note that says so. *Why: a text translated by a machine must never be taken
  for what its author wrote.*
- **A text translated once**: the translations are kept in the browser
  (`src/lib/translationCache.ts`), the demo is translated by the build into
  every language of Trama (`demoTranslations.ts`, its lines kept in the cache
  of the workflow), and once signed in, the last 50 headlines of the 10
  repositories pushed last are translated quietly ahead of time. *Why: the
  models are slow on a phone or a tablet; a translation already made shows at
  once.*
- **What the search engines read is written by the build** (`site.ts`, a
  plugin of Vite), from the catalogs of `src/lib/locales`: the title, the
  description and the Open Graph card of the home page, the text of the home
  page in `#app` (the app replaces it as it starts), the page about Trama in
  each language (`about/`, `fr/about/`...) and `sitemap.xml`. `public/robots.txt`
  names the sitemap, and `public/social.png` is the card of a link shared.
  *Why: an app drawn by JavaScript shows a search engine an empty page; text in
  the HTML itself, in every language, lets Trama be found.*
- **The mark of Trama in the favourites and on a home screen**:
  `public/favicon.svg` is the source; `favicon.ico`, `apple-touch-icon.png` and
  `icon-192.png`, `icon-512.png` (named in `site.webmanifest`) are drawn from
  it, the last three on a whole blue square with the mark at 76 %. A change of
  the mark changes them all. *Why: iPhone, iPad and Android do not use the SVG
  there; they show a letter or a picture of the page instead, and they round
  the square themselves.*
- **Published at <https://trama.aggiolabs.app/>**, by GitHub Pages. The domain
  is set in Settings, Pages; the address is also in `site.ts` (`siteUrl`),
  `public/CNAME`, `public/robots.txt`, the `ALLOWED_ORIGINS` of the Worker and
  the callback URLs of the GitHub App. *Why: each app of Aggio Labs has its own
  address on aggiolabs.app; where one of these is missed, the sign-in or the
  search engines still point to the old address.*
- **A demo without signing in**, offered under the sign-in only: the build
  (`demo.ts`, a plugin of Vite) records the history of Trama itself with the
  read-only token of the workflow, into `demo.json` (every commit, the files
  each changed, their differences up to 20,000 characters), and names it in
  `<meta name="trama-demo">`. `src/lib/demo.ts` answers from it what GitHub
  answers otherwise. Without a token the build has no demo, and the app offers
  none. *Why: a visitor sees what Trama does before giving it access to their
  account; no token of anyone is ever in the page.*
- **Every file starts with its header** (conventions/Files.md of Aggio Labs):
  its name, what it holds, then `Copyright (C) <year> Samuel` and the licence,
  GNU GPL v3.

## The Sign-In

- **With GitHub, through a GitHub App** asking only *Contents: Read-only*.
  *Why: an OAuth App can read a private repository only with the scope `repo`,
  which can also write; a GitHub App reads only what it is given, and only
  where the user installs it.*
- **A Cloudflare Worker trades the code for a token** (`worker`), and renews it
  every 8 hours; it keeps nothing. *Why: the trade needs the secret of the app,
  which a page cannot hold, and GitHub Pages runs no server.*
- **The tokens stay in the browser** (`localStorage`) and go only to GitHub and
  to the Worker.
- **A build without the settings of the app** (`TRAMA_CLIENT_ID`,
  `TRAMA_APP_SLUG`, `TRAMA_AUTH_URL`) asks for a personal access token instead,
  so a copy can be tried without the app.

## The Folders

| Folder | What it holds |
| --- | --- |
| `src` | The code of the app |
| `src/lib` | The client of GitHub, the history, the layout and the graph |
| `src/lib/locales` | The texts of the app, one file per language |
| `public` | The files served as they are: the icons, the logo, the font, `robots.txt`, the card of a link shared |
| `worker` | The Worker of the sign-in, and how to set it up |
| `Conventions` | These rules |
| `.github/workflows` | The checks and the publication on GitHub Pages |
