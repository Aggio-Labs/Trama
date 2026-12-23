// en.ts: the texts of Trama in English, the language every other one is checked against. A text
// is a string, where {name} is a value put in, or a pair of forms picked by the value count.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

/** A text with a singular and a plural form, picked by the value count. */
export interface Plural {
    one: string
    other: string
}

export const en = {
    // The bar at the top
    'bar.language': 'Language',
    'bar.browserLanguage': 'Language of the browser ({language})',
    'bar.signOut': 'Sign out',

    // The menu of the applications of Aggio Labs, in the bar
    'menu.button': 'Trama, change application',
    'menu.label': 'Applications of Aggio Labs',
    'menu.bandolo': 'A program in bubbles',
    'menu.ordito': 'A building in words',
    'menu.trama': 'A GitHub repository as a graph',
    'menu.all': 'All the applications of Aggio Labs',

    // The app
    'app.signingIn': 'Signing in…',
    'app.pickAnother': 'Pick another repository',
    'app.loadingCommits': 'Loading the commits of {name}…',
    'app.resizePanel': 'Drag to change the width of the panel; double-click for its width by default',

    // The sign-in
    'signIn.lead': 'The graph of the commits and branches of a GitHub repository.',
    'signIn.readOnly': 'Read only',
    'signIn.readOnlyText': ': no repository is changed.',
    'signIn.everyBranch': 'Every branch',
    'signIn.everyBranchText': ' in one graph.',
    'signIn.fast': 'Fast',
    'signIn.fastText': ', even with thousands of commits.',
    'signIn.withGitHub': 'Sign in with GitHub',
    'signIn.appHelp': 'To see a private repository, install Trama on its owner when GitHub asks.',
    'signIn.tokenLabel': 'Personal access token of GitHub',
    'signIn.checking': 'Checking…',
    'signIn.submit': 'Sign in',
    'signIn.tokenHelpBefore': 'This copy of Trama was built without its GitHub App, so it asks for a',
    'signIn.tokenHelpLink': 'fine-grained token',
    'signIn.tokenHelpAfter': ', read only. The token stays in this browser and is sent to GitHub only.',

    // The demo, before the sign-in: the history of a public repository, recorded by the build
    'demo.try': 'Try the demo',
    'demo.tryHelp': 'See the history of {name} in Trama, without signing in.',
    'demo.badge': 'Demo',
    'demo.onlyRepository': 'The demo shows only {name}. Sign in with GitHub to open your repositories.',
    'demo.outside': 'The demo does not have this. Sign in with GitHub to see it.',
    'demo.unavailable': 'The demo cannot be loaded. Try again later.',

    // The choice of a repository
    'picker.title': 'Pick a repository',
    'picker.label': 'Repository',
    'picker.placeholder': 'owner/name, or a part of the name',
    'picker.open': 'Open',
    'picker.loading': 'Loading your repositories…',
    'picker.private': 'private',
    'picker.none': 'No repository of yours matches. Type owner/name to open any repository.',
    'picker.missingBefore': 'A repository is missing?',
    'picker.missingLink': 'Install Trama',
    'picker.missingAfter': 'on its owner, then come back.',

    // The switcher of repositories in the bar
    'switcher.openOnGitHub': 'Open on GitHub',
    'switcher.openNamedOnGitHub': 'Open {name} on GitHub',
    'switcher.placeholder': 'Go to a repository: owner/name',
    'switcher.field': 'Repository to open',
    'switcher.list': 'Repositories',
    'switcher.open': 'open',
    'switcher.recent': 'recent',
    'switcher.loading': 'Loading your repositories…',
    'switcher.none': 'No repository matches. Type owner/name.',

    // The graph
    'graph.label': { one: 'The graph of the commits: {count} commit loaded', other: 'The graph of the commits: {count} commits loaded' } as Plural,
    'graph.commits': { one: '{count} commit', other: '{count} commits' } as Plural,
    'graph.branches': { one: '{count} branch', other: '{count} branches' } as Plural,
    'graph.tags': { one: '{count} tag', other: '{count} tags' } as Plural,
    'graph.loading': 'loading…',
    'graph.whole': 'the whole history',

    // The panel of a commit
    'panel.label': 'The commit picked',
    'panel.historyOf': 'History of',
    'panel.backToHistory': '← History of {path}',
    'panel.commit': 'Commit',
    'panel.close': 'Close the panel',
    'panel.noCommit': 'No commit changed this file.',
    'panel.loadingHistory': 'Loading the history…',
    'panel.older': 'Older commits',
    'panel.openOnGitHub': 'Open on GitHub ↗',
    'panel.openPullRequest': 'Open pull request #{number} ↗',
    'panel.wholeId': 'The whole id of the commit',
    'panel.copy': 'Copy',
    'panel.copied': 'Copied',
    'panel.merge': 'merge of {count} parents',
    'panel.filesChanged': { one: '{count} file changed', other: '{count} files changed' } as Plural,
    'panel.truncated': 'GitHub gives only the first {count} files of this commit.',
    'panel.history': 'History',
    'panel.loadingCommit': 'Loading the commit…',
    'translate.button': 'Translate',
    'translate.title': 'Show the messages of the commits in the language of Trama',
    'translate.failed':
        'The translation failed: the model could not be downloaded or run. Reload the page to download it again.',
    'translate.original': 'Show the original',
    'translate.working': 'Translating…',
    'translate.italics': 'translated headlines in italics',
    'translate.downloading': 'Downloading the translation model… {percent}%',
    'translate.done': 'Machine translated, in italics, from {language}.',
    'translate.same': 'This message is already in {language}.',
    'translate.unknown': 'The language of this message cannot be recognized.',
    'translate.unavailable': 'This browser cannot translate this message into {language}.',
    'status.added': 'added',
    'status.removed': 'removed',
    'status.modified': 'modified',
    'status.renamed': 'renamed',
    'status.copied': 'copied',
    'status.changed': 'changed',
    'status.unchanged': 'unchanged',

    // The differences of a file
    'diff.none': 'No differences to show: the file is binary, too large, or only renamed.',

    // The errors
    'error.signInCancelled': 'The sign-in with GitHub was cancelled.',
    'error.signInForeign': 'The sign-in with GitHub did not come from this page. Try again.',
    'error.signInFirst': 'Sign in with GitHub first.',
    'error.signInExpired': 'The sign-in has expired. Sign in with GitHub again.',
    'error.authUnreachable': 'The sign-in server cannot be reached. Try again later.',
    'error.signInRefused': 'GitHub refused the sign-in ({reason}).',
    'error.githubUnreachable': 'GitHub cannot be reached. Check the connection and try again.',
    'error.tokenRefused': 'GitHub refused the sign-in. Sign in again.',
    'error.githubStatus': 'GitHub answered with the error {status}.',
    'error.githubStatusMessage': 'GitHub answered with the error {status}: {message}.',
    'error.repositoryNotFound':
        'The repository {name} cannot be found, or Trama cannot read it. For a private repository, install Trama on its owner.',

    // The page: its title and its description for the search engines
    'site.title': 'Trama: a Git viewer on the web for GitHub repositories',
    'site.description':
        'Trama shows the graph of the commits and branches of a GitHub repository in the browser: read only, '
        + 'free and open source, nothing to install.',

    // The home page, under the sign-in: what Trama is, for every visitor and search engine
    'home.whatTitle': 'A Git viewer on the web',
    'home.what':
        'Trama draws the history of a GitHub repository as a graph: every commit, every branch and every tag, '
        + 'with the picture of each author. Pick a commit to see its files and their differences, or follow the '
        + 'history of one file.',
    'home.howTitle': 'Nothing to install',
    'home.how':
        'Trama runs in the browser. Sign in with GitHub, pick a repository, and its graph appears; the '
        + 'commits load as you scroll, even in a long history. Trama is free and open source.',
    'home.alternative':
        'A free, open source alternative to GitKraken, Sourcetree, GitHub Desktop or Fork for reading a '
        + 'history: the graph in the browser, with nothing to install.',
    'home.more': 'More about Trama',
    'home.end': 'A free and open source application by Aggio Labs',

    // The page about Trama (about/), written by the build
    'about.title': 'About Trama, a Git viewer on the web for GitHub',
    'about.description':
        'What Trama is: a free and open source Git viewer in the browser that draws the commits, branches and '
        + 'tags of a GitHub repository as a graph, in read only.',
    'about.heading': 'About Trama',
    'about.intro':
        'Trama is a Git viewer on the web, in the spirit of the Git clients for the desktop. It shows the '
        + 'graph of the commits and branches of a GitHub repository in the browser, with nothing to install.',
    'about.showsTitle': 'What Trama shows',
    'about.showsGraph': 'The graph of the commits, with every branch and every tag joined to its commit.',
    'about.showsAuthors': 'The picture and the name of the author of each commit, and its date.',
    'about.showsChanges': 'The files a commit changed, and the differences in each of them.',
    'about.showsHistory': 'The history of a file: every commit that changed it.',
    'about.showsTranslation': 'The messages of the commits translated into your language, on your own computer.',
    'about.safeTitle': 'Read only and private',
    'about.safe':
        'Trama only reads: it never creates a branch, merges or changes anything in a repository, and asks '
        + 'GitHub for the permission to read the contents only. The sign-in goes through a GitHub App; the '
        + 'tokens stay in your browser and go to GitHub only. Trama keeps nothing on a server.',
    'about.openTitle': 'Free and open source',
    'about.open':
        'Trama is made by Aggio Labs and published under the GNU General Public License v3. It asks for no '
        + 'paid service.',
    'about.source': 'The code of Trama on GitHub',
    'about.creditsTitle': 'Credits',
    'about.creditsIntro':
        'Trama stands on the work of others. Here is each service, model and library it uses, and what for.',
    'about.creditGithub':
        'By GitHub. The sign-in, through a GitHub App; the commits, branches and files, read by its '
        + 'GraphQL and REST APIs; the hosting of this site (GitHub Pages) and its build (GitHub Actions).',
    'about.creditCloudflare':
        'By Cloudflare. The small server of the sign-in, which trades the code GitHub gives for a token '
        + 'and renews it every 8 hours, keeping nothing.',
    'about.creditTranslator':
        'Built into Chrome (Google) and Edge (Microsoft). Translates the messages of the commits on your '
        + 'computer, in these browsers.',
    'about.creditOpusMt':
        'By the Language Technology Research Group of the University of Helsinki, under CC BY 4.0. The '
        + 'translation models used in the browsers that have no translator built in (Firefox, Safari, '
        + 'Vivaldi...).',
    'about.creditTransformers':
        'By Hugging Face, under the Apache License 2.0. Runs the Opus-MT models in the page; Hugging '
        + 'Face also hosts the models, converted for the web by Xenova.',
    'about.creditOnnx':
        'By Microsoft, under the MIT License. The engine that runs the models of Transformers.js in the '
        + 'browser.',
    'about.creditFranc':
        'By Titus Wormer, under the MIT License. Finds the language a commit message is written in, '
        + 'before it is translated.',
    'about.creditSvelte': 'Under the MIT License. The framework of the app.',
    'about.creditVite': 'Under the MIT License. Builds the app and this site.',
    'about.creditTypescript': 'By Microsoft, under the Apache License 2.0. The language of the code.',
    'about.creditFont': 'By Florian Karsten, under the SIL Open Font License. The font of Trama and of Aggio Labs.',
    'about.creditsNote':
        'Trama is not affiliated with these companies or projects; their names and marks belong to their '
        + 'owners.',
    'about.alternativeTitle': 'An open source alternative to GitKraken, Sourcetree and other Git clients',
    'about.alternative':
        'Looking for a free, open source alternative to GitKraken, Sourcetree, GitHub Desktop, Fork or Tower '
        + 'that runs in the browser? Trama draws the same kind of commit graph, with every branch and every '
        + 'tag, with nothing to install and no account but GitHub. Its code is open, under the GNU GPL v3. It '
        + 'only reads: to commit, merge or rebase, keep your usual Git client. Trama is not affiliated with any '
        + 'of these products.',
    'about.questionsTitle': 'Questions',
    'about.changeQuestion': 'Does Trama change my repositories?',
    'about.changeAnswer':
        'No. Trama has no permission to write; it only reads the commits, the branches and the files.',
    'about.privateQuestion': 'Can I see a private repository?',
    'about.privateAnswer':
        'Yes: install Trama on the account or the organization that owns it, when GitHub asks or later from '
        + 'the list of repositories. Trama reads only the repositories it was given.',
    'about.otherQuestion': 'Does Trama work with GitLab, or with a repository on my computer?',
    'about.otherAnswer': 'Not yet: Trama reads the repositories of GitHub only.',
    'about.openApp': 'Open Trama',
    'about.languages': 'Languages',
}

/** The key of a text. */
export type MessageKey = keyof typeof en

/** The texts of a language: every key of English, each a string or a pair of plural forms. */
export type Messages = { [Key in MessageKey]: (typeof en)[Key] extends Plural ? Plural : string }
