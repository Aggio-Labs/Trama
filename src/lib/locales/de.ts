// de.ts: the texts of Trama in German. Its keys are those of en.ts, so a text missing here fails
// the check of the types.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Messages } from './en'

export const de: Messages = {
    // The bar at the top
    'bar.language': 'Sprache',
    'bar.signOut': 'Abmelden',

    // The app
    'app.signingIn': 'Anmeldung…',
    'app.pickAnother': 'Ein anderes Repository wählen',
    'app.loadingCommits': 'Commits von {name} werden geladen…',
    'app.resizePanel': 'Ziehen, um die Breite des Bereichs zu ändern; Doppelklick für die Standardbreite',

    // The sign-in
    'signIn.lead': 'Der Graph der Commits und Branches eines GitHub-Repositorys, im Web.',
    'signIn.readOnly': 'Nur lesen',
    'signIn.readOnlyText': ': Trama ändert nie ein Repository.',
    'signIn.everyBranch': 'Alle Branches',
    'signIn.everyBranchText': ', in einem einzigen Graphen gezeichnet.',
    'signIn.fast': 'Schnell',
    'signIn.fastText': ', selbst mit Tausenden von Commits.',
    'signIn.withGitHub': 'Mit GitHub anmelden',
    'signIn.appHelp':
        'Trama bittet GitHub nur darum, die Repositorys zu lesen: Es ändert nie eines. Um ein privates Repository zu '
        + 'sehen, installieren Sie Trama bei seinem Besitzer, wenn GitHub danach fragt, oder später aus der Liste der '
        + 'Repositorys.',
    'signIn.tokenLabel': 'Persönliches Zugriffstoken von GitHub',
    'signIn.checking': 'Wird geprüft…',
    'signIn.submit': 'Anmelden',
    'signIn.tokenHelpBefore': 'Diese Kopie von Trama wurde ohne ihre GitHub-App gebaut, daher verlangt sie ein',
    'signIn.tokenHelpLink': 'feingranulares Token',
    'signIn.tokenHelpAfter': ', nur lesend. Das Token bleibt in diesem Browser und wird nur an GitHub gesendet.',

    // The choice of a repository
    'picker.title': 'Ein Repository wählen',
    'picker.label': 'Repository',
    'picker.placeholder': 'Besitzer/Name oder ein Teil des Namens',
    'picker.open': 'Öffnen',
    'picker.loading': 'Ihre Repositorys werden geladen…',
    'picker.private': 'privat',
    'picker.none': 'Keines Ihrer Repositorys passt. Geben Sie Besitzer/Name ein, um ein beliebiges Repository zu öffnen.',
    'picker.missingBefore': 'Fehlt ein Repository?',
    'picker.missingLink': 'Installieren Sie Trama',
    'picker.missingAfter': 'bei seinem Besitzer und kommen Sie dann zurück.',

    // The switcher of repositories in the bar
    'switcher.openOnGitHub': 'Auf GitHub öffnen',
    'switcher.openNamedOnGitHub': '{name} auf GitHub öffnen',
    'switcher.placeholder': 'Zu einem Repository: Besitzer/Name',
    'switcher.field': 'Zu öffnendes Repository',
    'switcher.list': 'Repositorys',
    'switcher.open': 'öffnen',
    'switcher.recent': 'zuletzt',
    'switcher.loading': 'Ihre Repositorys werden geladen…',
    'switcher.none': 'Kein Repository passt. Geben Sie Besitzer/Name ein.',

    // The graph
    'graph.label': {
        one: 'Der Graph der Commits: {count} Commit geladen',
        other: 'Der Graph der Commits: {count} Commits geladen',
    },
    'graph.commits': { one: '{count} Commit', other: '{count} Commits' },
    'graph.branches': { one: '{count} Branch', other: '{count} Branches' },
    'graph.tags': { one: '{count} Tag', other: '{count} Tags' },
    'graph.loading': 'wird geladen…',
    'graph.whole': 'der ganze Verlauf',

    // The panel of a commit
    'panel.label': 'Der gewählte Commit',
    'panel.historyOf': 'Verlauf von',
    'panel.backToHistory': '← Verlauf von {path}',
    'panel.commit': 'Commit',
    'panel.close': 'Bereich schließen',
    'panel.noCommit': 'Kein Commit hat diese Datei geändert.',
    'panel.loadingHistory': 'Verlauf wird geladen…',
    'panel.older': 'Ältere Commits',
    'panel.openOnGitHub': 'Auf GitHub öffnen ↗',
    'panel.openPullRequest': 'Pull-Request #{number} öffnen ↗',
    'panel.wholeId': 'Die vollständige ID des Commits',
    'panel.copy': 'Kopieren',
    'panel.copied': 'Kopiert',
    'panel.merge': 'Merge von {count} Eltern',
    'panel.filesChanged': { one: '{count} Datei geändert', other: '{count} Dateien geändert' },
    'panel.truncated': 'GitHub liefert nur die ersten {count} Dateien dieses Commits.',
    'panel.history': 'Verlauf',
    'panel.loadingCommit': 'Commit wird geladen…',
    'translate.button': 'Übersetzen',
    'translate.title': 'Die Nachrichten der Commits in der Sprache von Trama zeigen',
    'translate.failed':
        'Die Übersetzung ist fehlgeschlagen: Das Modell konnte nicht geladen oder ausgeführt werden. Laden Sie die '
        + 'Seite neu, um es erneut herunterzuladen.',
    'translate.original': 'Original zeigen',
    'translate.working': 'Wird übersetzt…',
    'translate.downloading': 'Übersetzungsmodell wird geladen… {percent} %',
    'translate.done': 'Auf diesem Computer übersetzt (Ausgangssprache: {language}).',
    'translate.same': 'Diese Nachricht ist bereits auf {language}.',
    'translate.unknown': 'Die Sprache dieser Nachricht wurde nicht erkannt.',
    'translate.unavailable': 'Dieser Browser kann diese Nachricht nicht übersetzen (Zielsprache: {language}).',
    'status.added': 'hinzugefügt',
    'status.removed': 'entfernt',
    'status.modified': 'geändert',
    'status.renamed': 'umbenannt',
    'status.copied': 'kopiert',
    'status.changed': 'verändert',
    'status.unchanged': 'unverändert',

    // The differences of a file
    'diff.none': 'Keine Unterschiede zu zeigen: Die Datei ist binär, zu groß oder nur umbenannt.',

    // The errors
    'error.signInCancelled': 'Die Anmeldung mit GitHub wurde abgebrochen.',
    'error.signInForeign': 'Die Anmeldung mit GitHub kam nicht von dieser Seite. Versuchen Sie es erneut.',
    'error.signInFirst': 'Melden Sie sich zuerst mit GitHub an.',
    'error.signInExpired': 'Die Anmeldung ist abgelaufen. Melden Sie sich erneut mit GitHub an.',
    'error.authUnreachable': 'Der Anmeldeserver ist nicht erreichbar. Versuchen Sie es später erneut.',
    'error.signInRefused': 'GitHub hat die Anmeldung abgelehnt ({reason}).',
    'error.githubUnreachable': 'GitHub ist nicht erreichbar. Prüfen Sie die Verbindung und versuchen Sie es erneut.',
    'error.tokenRefused': 'GitHub hat die Anmeldung abgelehnt. Melden Sie sich erneut an.',
    'error.githubStatus': 'GitHub hat mit dem Fehler {status} geantwortet.',
    'error.githubStatusMessage': 'GitHub hat mit dem Fehler {status} geantwortet: {message}.',
    'error.repositoryNotFound':
        'Das Repository {name} wurde nicht gefunden, oder Trama kann es nicht lesen. Für ein privates Repository '
        + 'installieren Sie Trama bei seinem Besitzer.',
}
