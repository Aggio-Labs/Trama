// it.ts: the texts of Trama in Italian. Its keys are those of en.ts, so a text missing here fails
// the check of the types.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Messages } from './en'

export const it: Messages = {
    // The bar at the top
    'bar.language': 'Lingua',
    'bar.signOut': 'Esci',

    // The app
    'app.signingIn': 'Accesso in corso…',
    'app.pickAnother': 'Scegli un altro repository',
    'app.loadingCommits': 'Caricamento dei commit di {name}…',
    'app.resizePanel': 'Trascina per cambiare la larghezza del pannello; doppio clic per la larghezza predefinita',

    // The sign-in
    'signIn.lead': 'Il grafo dei commit e dei branch di un repository GitHub, sul web.',
    'signIn.readOnly': 'Sola lettura',
    'signIn.readOnlyText': ': Trama non modifica mai un repository.',
    'signIn.everyBranch': 'Tutti i branch',
    'signIn.everyBranchText': ', disegnati in un solo grafo.',
    'signIn.fast': 'Veloce',
    'signIn.fastText': ', anche con migliaia di commit.',
    'signIn.withGitHub': 'Accedi con GitHub',
    'signIn.appHelp':
        'Trama chiede a GitHub solo di leggere i repository: non ne modifica mai nessuno. Per vedere un repository '
        + 'privato, installa Trama sul suo proprietario quando GitHub lo chiede, o più tardi dalla lista dei repository.',
    'signIn.tokenLabel': 'Token di accesso personale di GitHub',
    'signIn.checking': 'Verifica…',
    'signIn.submit': 'Accedi',
    'signIn.tokenHelpBefore': 'Questa copia di Trama è stata costruita senza la sua app GitHub, quindi chiede un',
    'signIn.tokenHelpLink': 'token a grana fine',
    'signIn.tokenHelpAfter': ', in sola lettura. Il token resta in questo browser ed è inviato solo a GitHub.',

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
    'translate.downloading': 'Download del modello di traduzione… {percent} %',
    'translate.done': 'Tradotto su questo computer (lingua d’origine: {language}).',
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
}
