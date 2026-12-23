// de.ts: the texts of Trama in German. Its keys are those of en.ts, so a text missing here fails
// the check of the types.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Messages } from './en'

export const de: Messages = {
    // The bar at the top
    'bar.language': 'Sprache',
    'bar.browserLanguage': 'Sprache des Browsers ({language})',
    'bar.signOut': 'Abmelden',

    // The menu of the applications of Aggio Labs, in the bar
    'menu.button': 'Trama, Anwendung wechseln',
    'menu.label': 'Anwendungen von Aggio Labs',
    'menu.bandolo': 'Ein Raumprogramm in Blasen',
    'menu.ordito': 'Ein Gebäude in Worten',
    'menu.trama': 'Ein GitHub-Repository als Graph',
    'menu.all': 'Alle Anwendungen von Aggio Labs',

    // The app
    'app.signingIn': 'Anmeldung…',
    'app.pickAnother': 'Ein anderes Repository wählen',
    'app.loadingCommits': 'Commits von {name} werden geladen…',
    'app.resizePanel': 'Ziehen, um die Breite des Bereichs zu ändern; Doppelklick für die Standardbreite',

    // The sign-in
    'signIn.lead': 'Der Graph der Commits und Branches eines GitHub-Repositorys.',
    'signIn.readOnly': 'Nur lesen',
    'signIn.readOnlyText': ': Kein Repository wird geändert.',
    'signIn.everyBranch': 'Alle Branches',
    'signIn.everyBranchText': ' in einem einzigen Graphen.',
    'signIn.fast': 'Schnell',
    'signIn.fastText': ', selbst mit Tausenden von Commits.',
    'signIn.withGitHub': 'Mit GitHub anmelden',
    'signIn.appHelp':
        'Um ein privates Repository zu sehen, installieren Sie Trama bei seinem Besitzer, wenn GitHub danach fragt.',
    'signIn.tokenLabel': 'Persönliches Zugriffstoken von GitHub',
    'signIn.checking': 'Wird geprüft…',
    'signIn.submit': 'Anmelden',
    'signIn.tokenHelpBefore': 'Diese Kopie von Trama wurde ohne ihre GitHub-App gebaut, daher verlangt sie ein',
    'signIn.tokenHelpLink': 'feingranulares Token',
    'signIn.tokenHelpAfter': ', nur lesend. Das Token bleibt in diesem Browser und wird nur an GitHub gesendet.',

    // The demo, before the sign-in: the history of a public repository, recorded by the build
    'demo.try': 'Demo ausprobieren',
    'demo.tryHelp': 'Die Geschichte von {name} in Trama ansehen, ohne Anmeldung.',
    'demo.badge': 'Demo',
    'demo.onlyRepository': 'Die Demo zeigt nur {name}. Melden Sie sich mit GitHub an, um Ihre Repositorys zu öffnen.',
    'demo.outside': 'Die Demo enthält das nicht. Melden Sie sich mit GitHub an, um es zu sehen.',
    'demo.unavailable': 'Die Demo kann nicht geladen werden. Versuchen Sie es später erneut.',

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
    'translate.italics': 'übersetzte Titel kursiv',
    'translate.downloading': 'Übersetzungsmodell wird geladen… {percent} %',
    'translate.done': 'Maschinell übersetzt, in Kursivschrift (Ausgangssprache: {language}).',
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

    // The page: its title and its description for the search engines
    'site.title': 'Trama: Git-Viewer im Browser für GitHub-Repositorys',
    'site.description':
        'Trama zeigt im Browser den Graphen der Commits und Branches eines GitHub-Repositorys: nur lesend, '
        + 'frei und kostenlos, ohne Installation.',

    // The home page, under the sign-in: what Trama is, for every visitor and search engine
    'home.whatTitle': 'Ein Git-Viewer im Web',
    'home.what':
        'Trama zeichnet die Geschichte eines GitHub-Repositorys als Graphen: jeden Commit, jeden Branch und '
        + 'jeden Tag, mit dem Bild jedes Autors. Wählen Sie einen Commit, um seine Dateien und ihre '
        + 'Unterschiede zu sehen, oder verfolgen Sie die Geschichte einer Datei.',
    'home.howTitle': 'Nichts zu installieren',
    'home.how':
        'Trama läuft im Browser. Melden Sie sich mit GitHub an, wählen Sie ein Repository, und sein Graph '
        + 'erscheint; die Commits laden beim Scrollen, auch bei einer langen Geschichte. Trama ist frei und '
        + 'kostenlos.',
    'home.alternative':
        'Eine freie, quelloffene Alternative zu GitKraken, Sourcetree, GitHub Desktop oder Fork, um eine '
        + 'Geschichte zu lesen: der Graph im Browser, ohne Installation.',
    'home.more': 'Mehr über Trama',
    'home.end': 'Eine freie Anwendung von Aggio Labs',

    // The page about Trama (about/), written by the build
    'about.title': 'Über Trama, den Git-Viewer im Browser für GitHub',
    'about.description':
        'Was Trama ist: ein freier und kostenloser Git-Viewer im Browser, der die Commits, Branches und Tags '
        + 'eines GitHub-Repositorys als Graphen zeichnet, nur lesend.',
    'about.heading': 'Über Trama',
    'about.intro':
        'Trama ist ein Git-Viewer im Web, im Geist der Git-Clients für den Desktop. Er zeigt im Browser den '
        + 'Graphen der Commits und Branches eines GitHub-Repositorys, ohne dass etwas installiert werden muss.',
    'about.showsTitle': 'Was Trama zeigt',
    'about.showsGraph': 'Den Graphen der Commits, mit jedem Branch und jedem Tag an seinem Commit.',
    'about.showsAuthors': 'Das Bild und den Namen des Autors jedes Commits, und sein Datum.',
    'about.showsChanges': 'Die Dateien, die ein Commit geändert hat, und die Unterschiede in jeder.',
    'about.showsHistory': 'Die Geschichte einer Datei: jeden Commit, der sie geändert hat.',
    'about.showsTranslation': 'Die Nachrichten der Commits in Ihre Sprache übersetzt, auf Ihrem eigenen Computer.',
    'about.safeTitle': 'Nur lesend und privat',
    'about.safe':
        'Trama liest nur: Es erstellt nie einen Branch, führt nichts zusammen und ändert nichts in einem '
        + 'Repository, und bittet GitHub nur um die Berechtigung, die Inhalte zu lesen. Die Anmeldung läuft '
        + 'über eine GitHub App; die Tokens bleiben in Ihrem Browser und gehen nur an GitHub. Trama speichert '
        + 'nichts auf einem Server.',
    'about.openTitle': 'Frei und kostenlos',
    'about.open':
        'Trama wird von Aggio Labs entwickelt und unter der GNU General Public License v3 veröffentlicht. Es '
        + 'verlangt keinen kostenpflichtigen Dienst.',
    'about.source': 'Der Code von Trama auf GitHub',
    'about.creditsTitle': 'Danksagungen',
    'about.creditsIntro':
        'Trama baut auf der Arbeit anderer auf. Hier steht jeder Dienst, jedes Modell und jede '
        + 'Bibliothek, die es nutzt, und wofür.',
    'about.creditGithub':
        'Von GitHub. Die Anmeldung über eine GitHub App; die Commits, Branches und Dateien, gelesen über '
        + 'seine GraphQL- und REST-APIs; das Hosting dieser Seite (GitHub Pages) und ihr Build (GitHub '
        + 'Actions).',
    'about.creditCloudflare':
        'Von Cloudflare. Der kleine Server der Anmeldung, der den Code von GitHub gegen ein Token '
        + 'tauscht und es alle 8 Stunden erneuert, ohne etwas zu speichern.',
    'about.creditTranslator':
        'In Chrome (Google) und Edge (Microsoft) eingebaut. Übersetzt die Commit-Nachrichten auf deinem '
        + 'Computer, in diesen Browsern.',
    'about.creditOpusMt':
        'Von der Language Technology Research Group der Universität Helsinki, unter CC BY 4.0. Die '
        + 'Übersetzungsmodelle für Browser ohne eingebauten Übersetzer (Firefox, Safari, Vivaldi...).',
    'about.creditTransformers':
        'Von Hugging Face, unter der Apache-Lizenz 2.0. Führt die Opus-MT-Modelle in der Seite aus; '
        + 'Hugging Face hostet auch die Modelle, von Xenova für das Web umgewandelt.',
    'about.creditOnnx':
        'Von Microsoft, unter der MIT-Lizenz. Die Engine, die die Modelle von Transformers.js im Browser '
        + 'ausführt.',
    'about.creditFranc':
        'Von Titus Wormer, unter der MIT-Lizenz. Erkennt die Sprache einer Commit-Nachricht, bevor sie '
        + 'übersetzt wird.',
    'about.creditSvelte': 'Unter der MIT-Lizenz. Das Framework der App.',
    'about.creditVite': 'Unter der MIT-Lizenz. Baut die App und diese Seite.',
    'about.creditTypescript': 'Von Microsoft, unter der Apache-Lizenz 2.0. Die Sprache des Codes.',
    'about.creditFont': 'Von Florian Karsten, unter der SIL Open Font License. Die Schrift von Trama und Aggio Labs.',
    'about.creditsNote':
        'Trama ist mit diesen Firmen und Projekten nicht verbunden; ihre Namen und Marken gehören ihren '
        + 'Inhabern.',
    'about.alternativeTitle': 'Eine Open-Source-Alternative zu GitKraken, Sourcetree und anderen Git-Clients',
    'about.alternative':
        'Suchen Sie eine freie, quelloffene Alternative zu GitKraken, Sourcetree, GitHub Desktop, Fork oder '
        + 'Tower, die im Browser läuft? Trama zeichnet die gleiche Art von Commit-Graphen, mit jedem Branch und '
        + 'jedem Tag, ohne Installation und ohne ein anderes Konto als GitHub. Sein Code ist offen, unter der '
        + 'GNU GPL v3. Es liest nur: Zum Committen, Zusammenführen oder Rebasen behalten Sie Ihren gewohnten '
        + 'Git-Client. Trama ist mit keinem dieser Produkte verbunden.',
    'about.questionsTitle': 'Fragen',
    'about.changeQuestion': 'Ändert Trama meine Repositorys?',
    'about.changeAnswer':
        'Nein. Trama hat keine Schreibberechtigung; es liest nur die Commits, die Branches und die Dateien.',
    'about.privateQuestion': 'Kann ich ein privates Repository sehen?',
    'about.privateAnswer':
        'Ja: Installieren Sie Trama auf dem Konto oder der Organisation, der es gehört, wenn GitHub danach '
        + 'fragt oder später aus der Liste der Repositorys. Trama liest nur die Repositorys, die ihm gegeben '
        + 'wurden.',
    'about.otherQuestion': 'Funktioniert Trama mit GitLab oder mit einem Repository auf meinem Computer?',
    'about.otherAnswer': 'Noch nicht: Trama liest nur die Repositorys von GitHub.',
    'about.openApp': 'Trama öffnen',
    'about.languages': 'Sprachen',
}
