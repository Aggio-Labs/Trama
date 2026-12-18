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
    'bar.signOut': 'Sign out',

    // The app
    'app.signingIn': 'Signing in…',
    'app.pickAnother': 'Pick another repository',
    'app.loadingCommits': 'Loading the commits of {name}…',
    'app.resizePanel': 'Drag to change the width of the panel; double-click for its width by default',

    // The sign-in
    'signIn.lead': 'The graph of the commits and branches of a GitHub repository, on the web.',
    'signIn.readOnly': 'Read only',
    'signIn.readOnlyText': ': Trama never changes a repository.',
    'signIn.everyBranch': 'Every branch',
    'signIn.everyBranchText': ', drawn as one graph.',
    'signIn.fast': 'Fast',
    'signIn.fastText': ', even with thousands of commits.',
    'signIn.withGitHub': 'Sign in with GitHub',
    'signIn.appHelp':
        'Trama asks GitHub to read the repositories only: it never changes one. To see a private repository, '
        + 'install Trama on its owner when GitHub asks, or later from the list of repositories.',
    'signIn.tokenLabel': 'Personal access token of GitHub',
    'signIn.checking': 'Checking…',
    'signIn.submit': 'Sign in',
    'signIn.tokenHelpBefore': 'This copy of Trama was built without its GitHub App, so it asks for a',
    'signIn.tokenHelpLink': 'fine-grained token',
    'signIn.tokenHelpAfter': ', read only. The token stays in this browser and is sent to GitHub only.',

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
    'translate.downloading': 'Downloading the translation model… {percent}%',
    'translate.done': 'Translated on this computer, from {language}.',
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
}

/** The key of a text. */
export type MessageKey = keyof typeof en

/** The texts of a language: every key of English, each a string or a pair of plural forms. */
export type Messages = { [Key in MessageKey]: (typeof en)[Key] extends Plural ? Plural : string }
