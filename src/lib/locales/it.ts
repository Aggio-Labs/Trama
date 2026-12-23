// it.ts: the texts of Trama in Italian. Its keys are those of en.ts, so a text missing here fails
// the check of the types.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Messages } from './en'

export const it: Messages = {
    // The bar at the top
    'bar.language': 'Lingua',
    'bar.browserLanguage': 'Lingua del browser ({language})',
    'bar.signOut': 'Esci',

    // The menu of the applications of Aggio Labs, in the bar
    'menu.button': 'Trama, cambia applicazione',
    'menu.label': 'Applicazioni di Aggio Labs',
    'menu.bandolo': 'Un programma in bolle',
    'menu.ordito': 'Un edificio in parole',
    'menu.trama': 'Un repository GitHub come grafo',
    'menu.all': 'Tutte le applicazioni di Aggio Labs',

    // The app
    'app.signingIn': 'Accesso in corso…',
    'app.pickAnother': 'Scegli un altro repository',
    'app.loadingCommits': 'Caricamento dei commit di {name}…',
    'app.resizePanel': 'Trascina per cambiare la larghezza del pannello; doppio clic per la larghezza predefinita',

    // The sign-in
    'signIn.lead': 'Il grafo dei commit e dei branch di un repository GitHub.',
    'signIn.readOnly': 'Sola lettura',
    'signIn.readOnlyText': ': nessun repository viene modificato.',
    'signIn.everyBranch': 'Tutti i branch',
    'signIn.everyBranchText': ' in un solo grafo.',
    'signIn.fast': 'Veloce',
    'signIn.fastText': ', anche con migliaia di commit.',
    'signIn.withGitHub': 'Accedi con GitHub',
    'signIn.appHelp': 'Per vedere un repository privato, installa Trama sul suo proprietario quando GitHub lo chiede.',
    'signIn.tokenLabel': 'Token di accesso personale di GitHub',
    'signIn.checking': 'Verifica…',
    'signIn.submit': 'Accedi',
    'signIn.tokenHelpBefore': 'Questa copia di Trama è stata costruita senza la sua app GitHub, quindi chiede un',
    'signIn.tokenHelpLink': 'token a grana fine',
    'signIn.tokenHelpAfter': ', in sola lettura. Il token resta in questo browser ed è inviato solo a GitHub.',

    // The demo, before the sign-in: the history of a public repository, recorded by the build
    'demo.try': 'Prova la demo',
    'demo.tryHelp': 'Guarda la cronologia di {name} in Trama, senza accedere.',
    'demo.badge': 'Demo',
    'demo.onlyRepository': 'La demo mostra solo {name}. Accedi con GitHub per aprire i tuoi repository.',
    'demo.outside': 'La demo non contiene questo. Accedi con GitHub per vederlo.',
    'demo.unavailable': 'La demo non può essere caricata. Riprova più tardi.',

    // The choice of a repository
    'picker.title': 'Scegli un repository',
    'picker.label': 'Repository',
    'picker.placeholder': 'proprietario/nome, o una parte del nome',
    'picker.open': 'Apri',
    'picker.loading': 'Caricamento dei tuoi repository…',
    'picker.private': 'privato',
    'picker.none': 'Nessuno dei tuoi repository corrisponde. Scrivi proprietario/nome per aprire qualsiasi repository.',
    'picker.missingBefore': 'Manca un repository?',
    'picker.missingLink': 'Installa Trama',
    'picker.missingAfter': 'sul suo proprietario, poi torna qui.',

    // The switcher of repositories in the bar
    'switcher.openOnGitHub': 'Apri su GitHub',
    'switcher.openNamedOnGitHub': 'Apri {name} su GitHub',
    'switcher.placeholder': 'Vai a un repository: proprietario/nome',
    'switcher.field': 'Repository da aprire',
    'switcher.list': 'Repository',
    'switcher.open': 'apri',
    'switcher.recent': 'recente',
    'switcher.loading': 'Caricamento dei tuoi repository…',
    'switcher.none': 'Nessun repository corrisponde. Scrivi proprietario/nome.',

    // The graph
    'graph.label': {
        one: 'Il grafo dei commit: {count} commit caricato',
        other: 'Il grafo dei commit: {count} commit caricati',
    },
    'graph.commits': { one: '{count} commit', other: '{count} commit' },
    'graph.branches': { one: '{count} branch', other: '{count} branch' },
    'graph.tags': { one: '{count} tag', other: '{count} tag' },
    'graph.loading': 'caricamento…',
    'graph.whole': 'tutta la cronologia',

    // The panel of a commit
    'panel.label': 'Il commit scelto',
    'panel.historyOf': 'Cronologia di',
    'panel.backToHistory': '← Cronologia di {path}',
    'panel.commit': 'Commit',
    'panel.close': 'Chiudi il pannello',
    'panel.noCommit': 'Nessun commit ha modificato questo file.',
    'panel.loadingHistory': 'Caricamento della cronologia…',
    'panel.older': 'Commit più vecchi',
    'panel.openOnGitHub': 'Apri su GitHub ↗',
    'panel.openPullRequest': 'Apri la pull request #{number} ↗',
    'panel.wholeId': 'L’identificativo completo del commit',
    'panel.copy': 'Copia',
    'panel.copied': 'Copiato',
    'panel.merge': 'merge di {count} genitori',
    'panel.filesChanged': { one: '{count} file modificato', other: '{count} file modificati' },
    'panel.truncated': 'GitHub fornisce solo i primi {count} file di questo commit.',
    'panel.history': 'Cronologia',
    'panel.loadingCommit': 'Caricamento del commit…',
    'translate.button': 'Traduci',
    'translate.title': 'Mostra i messaggi dei commit nella lingua di Trama',
    'translate.failed': 'La traduzione non è riuscita: il modello non è stato scaricato o avviato. Ricarica la pagina per scaricarlo di nuovo.',
    'translate.original': 'Vedi l’originale',
    'translate.working': 'Traduzione…',
    'translate.italics': 'titoli tradotti in corsivo',
    'translate.downloading': 'Download del modello di traduzione… {percent} %',
    'translate.done': 'Traduzione automatica, in corsivo (lingua d’origine: {language}).',
    'translate.same': 'Questo messaggio è già in {language}.',
    'translate.unknown': 'Non è stato possibile riconoscere la lingua di questo messaggio.',
    'translate.unavailable': 'Questo browser non può tradurre questo messaggio in {language}.',
    'status.added': 'aggiunto',
    'status.removed': 'rimosso',
    'status.modified': 'modificato',
    'status.renamed': 'rinominato',
    'status.copied': 'copiato',
    'status.changed': 'cambiato',
    'status.unchanged': 'invariato',

    // The differences of a file
    'diff.none': 'Nessuna differenza da mostrare: il file è binario, troppo grande o solo rinominato.',

    // The errors
    'error.signInCancelled': 'L’accesso con GitHub è stato annullato.',
    'error.signInForeign': 'L’accesso con GitHub non viene da questa pagina. Riprova.',
    'error.signInFirst': 'Accedi prima con GitHub.',
    'error.signInExpired': 'L’accesso è scaduto. Accedi di nuovo con GitHub.',
    'error.authUnreachable': 'Il server di accesso non è raggiungibile. Riprova più tardi.',
    'error.signInRefused': 'GitHub ha rifiutato l’accesso ({reason}).',
    'error.githubUnreachable': 'GitHub non è raggiungibile. Controlla la connessione e riprova.',
    'error.tokenRefused': 'GitHub ha rifiutato l’accesso. Accedi di nuovo.',
    'error.githubStatus': 'GitHub ha risposto con l’errore {status}.',
    'error.githubStatusMessage': 'GitHub ha risposto con l’errore {status}: {message}.',
    'error.repositoryNotFound':
        'Il repository {name} non è stato trovato, o Trama non può leggerlo. Per un repository privato, installa Trama '
        + 'sul suo proprietario.',

    // The page: its title and its description for the search engines
    'site.title': 'Trama: visualizzatore Git online per i repository GitHub',
    'site.description':
        'Trama mostra nel browser il grafo dei commit e dei branch di un repository GitHub: sola lettura, '
        + 'libero e gratuito, niente da installare.',

    // The home page, under the sign-in: what Trama is, for every visitor and search engine
    'home.whatTitle': 'Un visualizzatore Git sul web',
    'home.what':
        'Trama disegna la cronologia di un repository GitHub come un grafo: ogni commit, ogni branch e ogni '
        + 'tag, con la foto di ogni autore. Scegli un commit per vedere i suoi file e le loro differenze, o '
        + 'segui la cronologia di un file.',
    'home.howTitle': 'Niente da installare',
    'home.how':
        'Trama funziona nel browser. Accedi con GitHub, scegli un repository e appare il suo grafo; i commit '
        + 'si caricano scorrendo, anche in una lunga cronologia. Trama è libero e gratuito.',
    'home.alternative':
        'Un’alternativa libera e gratuita a GitKraken, Sourcetree, GitHub Desktop o Fork per leggere una '
        + 'cronologia: il grafo nel browser, senza installare nulla.',
    'home.more': 'Di più su Trama',
    'home.end': 'Un’applicazione libera di Aggio Labs',

    // The page about Trama (about/), written by the build
    'about.title': 'Informazioni su Trama, visualizzatore Git online per GitHub',
    'about.description':
        'Cos’è Trama: un visualizzatore Git libero e gratuito nel browser che disegna come un grafo i commit, '
        + 'i branch e i tag di un repository GitHub, in sola lettura.',
    'about.heading': 'Informazioni su Trama',
    'about.intro':
        'Trama è un visualizzatore Git sul web, nello spirito dei client Git per il desktop. Mostra nel '
        + 'browser il grafo dei commit e dei branch di un repository GitHub, senza niente da installare.',
    'about.showsTitle': 'Cosa mostra Trama',
    'about.showsGraph': 'Il grafo dei commit, con ogni branch e ogni tag unito al suo commit.',
    'about.showsAuthors': 'La foto e il nome dell’autore di ogni commit, e la sua data.',
    'about.showsChanges': 'I file modificati da un commit, e le differenze di ciascuno.',
    'about.showsHistory': 'La cronologia di un file: ogni commit che lo ha modificato.',
    'about.showsTranslation': 'I messaggi dei commit tradotti nella tua lingua, sul tuo computer.',
    'about.safeTitle': 'Sola lettura e riservatezza',
    'about.safe':
        'Trama legge soltanto: non crea mai un branch, non unisce e non modifica nulla in un repository, e '
        + 'chiede a GitHub solo il permesso di leggere i contenuti. L’accesso passa per una GitHub App; i token '
        + 'restano nel tuo browser e vanno solo a GitHub. Trama non conserva nulla su un server.',
    'about.openTitle': 'Libero e gratuito',
    'about.open':
        'Trama è fatto da Aggio Labs e pubblicato con la GNU General Public License v3. Non chiede alcun '
        + 'servizio a pagamento.',
    'about.source': 'Il codice di Trama su GitHub',
    'about.creditsTitle': 'Riconoscimenti',
    'about.creditsIntro':
        'Trama si basa sul lavoro di altri. Ecco ogni servizio, modello e libreria che usa, e a cosa serve.',
    'about.creditGithub':
        'Di GitHub. L\'accesso, tramite una GitHub App; i commit, i branch e i file, letti con le sue '
        + 'API GraphQL e REST; l\'hosting di questo sito (GitHub Pages) e la sua build (GitHub Actions).',
    'about.creditCloudflare':
        'Di Cloudflare. Il piccolo server dell\'accesso, che scambia il codice dato da GitHub con un '
        + 'token e lo rinnova ogni 8 ore, senza conservare nulla.',
    'about.creditTranslator':
        'Integrata in Chrome (Google) ed Edge (Microsoft). Traduce i messaggi dei commit sul tuo '
        + 'computer, in questi browser.',
    'about.creditOpusMt':
        'Del Language Technology Research Group dell\'Università di Helsinki, sotto CC BY 4.0. I modelli '
        + 'di traduzione usati nei browser senza traduttore integrato (Firefox, Safari, Vivaldi...).',
    'about.creditTransformers':
        'Di Hugging Face, sotto la licenza Apache 2.0. Esegue i modelli Opus-MT nella pagina; Hugging '
        + 'Face ospita anche i modelli, convertiti per il web da Xenova.',
    'about.creditOnnx':
        'Di Microsoft, sotto la licenza MIT. Il motore che esegue i modelli di Transformers.js nel browser.',
    'about.creditFranc':
        'Di Titus Wormer, sotto la licenza MIT. Riconosce la lingua di un messaggio di commit prima di '
        + 'tradurlo.',
    'about.creditSvelte': 'Sotto la licenza MIT. Il framework dell\'app.',
    'about.creditVite': 'Sotto la licenza MIT. Compila l\'app e questo sito.',
    'about.creditTypescript': 'Di Microsoft, sotto la licenza Apache 2.0. Il linguaggio del codice.',
    'about.creditFont': 'Di Florian Karsten, sotto la SIL Open Font License. Il carattere di Trama e di Aggio Labs.',
    'about.creditsNote':
        'Trama non è affiliato a queste aziende o progetti; i loro nomi e marchi appartengono ai '
        + 'rispettivi proprietari.',
    'about.alternativeTitle': 'Un’alternativa open source a GitKraken, Sourcetree e altri client Git',
    'about.alternative':
        'Cerchi un’alternativa libera e gratuita a GitKraken, Sourcetree, GitHub Desktop, Fork o Tower che '
        + 'funzioni nel browser? Trama disegna lo stesso tipo di grafo dei commit, con ogni branch e ogni tag, '
        + 'senza installare nulla e senza altro account che GitHub. Il suo codice è aperto, con la GNU GPL v3. '
        + 'Legge soltanto: per fare commit, unire o fare rebase, tieni il tuo solito client Git. Trama non è '
        + 'affiliato a nessuno di questi prodotti.',
    'about.questionsTitle': 'Domande',
    'about.changeQuestion': 'Trama modifica i miei repository?',
    'about.changeAnswer': 'No. Trama non ha il permesso di scrivere; legge soltanto i commit, i branch e i file.',
    'about.privateQuestion': 'Posso vedere un repository privato?',
    'about.privateAnswer':
        'Sì: installa Trama sull’account o sull’organizzazione a cui appartiene, quando GitHub lo chiede o '
        + 'più tardi dalla lista dei repository. Trama legge solo i repository che gli sono stati dati.',
    'about.otherQuestion': 'Trama funziona con GitLab, o con un repository sul mio computer?',
    'about.otherAnswer': 'Non ancora: Trama legge solo i repository di GitHub.',
    'about.openApp': 'Apri Trama',
    'about.languages': 'Lingue',
}
