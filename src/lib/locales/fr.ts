// fr.ts: the texts of Trama in French. Its keys are those of en.ts, so a text missing here fails
// the check of the types.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Messages } from './en'

export const fr: Messages = {
    // The bar at the top
    'bar.language': 'Langue',
    'bar.signOut': 'Se déconnecter',

    // The app
    'app.signingIn': 'Connexion…',
    'app.pickAnother': 'Choisir un autre dépôt',
    'app.loadingCommits': 'Chargement des commits de {name}…',
    'app.resizePanel': 'Glisser pour changer la largeur du panneau ; double-cliquer pour sa largeur par défaut',

    // The sign-in
    'signIn.lead': 'Le graphe des commits et des branches d’un dépôt GitHub, sur le web.',
    'signIn.readOnly': 'Lecture seule',
    'signIn.readOnlyText': ' : Trama ne modifie jamais un dépôt.',
    'signIn.everyBranch': 'Toutes les branches',
    'signIn.everyBranchText': ', dessinées en un seul graphe.',
    'signIn.fast': 'Rapide',
    'signIn.fastText': ', même avec des milliers de commits.',
    'signIn.withGitHub': 'Se connecter avec GitHub',
    'signIn.appHelp':
        'Trama demande à GitHub de lire les dépôts seulement : il n’en modifie jamais aucun. Pour voir un dépôt '
        + 'privé, installez Trama sur son propriétaire quand GitHub le demande, ou plus tard depuis la liste des '
        + 'dépôts.',
    'signIn.tokenLabel': 'Jeton d’accès personnel GitHub',
    'signIn.checking': 'Vérification…',
    'signIn.submit': 'Se connecter',
    'signIn.tokenHelpBefore': 'Cette copie de Trama a été construite sans son application GitHub : elle demande donc un',
    'signIn.tokenHelpLink': 'jeton à granularité fine',
    'signIn.tokenHelpAfter': ', en lecture seule. Le jeton reste dans ce navigateur et n’est envoyé qu’à GitHub.',

    // The choice of a repository
    'picker.title': 'Choisir un dépôt',
    'picker.label': 'Dépôt',
    'picker.placeholder': 'propriétaire/nom, ou une partie du nom',
    'picker.open': 'Ouvrir',
    'picker.loading': 'Chargement de vos dépôts…',
    'picker.private': 'privé',
    'picker.none': 'Aucun de vos dépôts ne correspond. Tapez propriétaire/nom pour ouvrir n’importe quel dépôt.',
    'picker.missingBefore': 'Un dépôt manque ?',
    'picker.missingLink': 'Installez Trama',
    'picker.missingAfter': 'sur son propriétaire, puis revenez.',

    // The switcher of repositories in the bar
    'switcher.openOnGitHub': 'Ouvrir sur GitHub',
    'switcher.openNamedOnGitHub': 'Ouvrir {name} sur GitHub',
    'switcher.placeholder': 'Aller à un dépôt : propriétaire/nom',
    'switcher.field': 'Dépôt à ouvrir',
    'switcher.list': 'Dépôts',
    'switcher.open': 'ouvrir',
    'switcher.recent': 'récent',
    'switcher.loading': 'Chargement de vos dépôts…',
    'switcher.none': 'Aucun dépôt ne correspond. Tapez propriétaire/nom.',

    // The graph
    'graph.label': {
        one: 'Le graphe des commits : {count} commit chargé',
        other: 'Le graphe des commits : {count} commits chargés',
    },
    'graph.commits': { one: '{count} commit', other: '{count} commits' },
    'graph.branches': { one: '{count} branche', other: '{count} branches' },
    'graph.tags': { one: '{count} étiquette', other: '{count} étiquettes' },
    'graph.loading': 'chargement…',
    'graph.whole': 'tout l’historique',

    // The panel of a commit
    'panel.label': 'Le commit choisi',
    'panel.historyOf': 'Historique de',
    'panel.backToHistory': '← Historique de {path}',
    'panel.commit': 'Commit',
    'panel.close': 'Fermer le panneau',
    'panel.noCommit': 'Aucun commit n’a modifié ce fichier.',
    'panel.loadingHistory': 'Chargement de l’historique…',
    'panel.older': 'Commits plus anciens',
    'panel.openOnGitHub': 'Ouvrir sur GitHub ↗',
    'panel.openPullRequest': 'Ouvrir la pull request #{number} ↗',
    'panel.wholeId': 'L’identifiant complet du commit',
    'panel.copy': 'Copier',
    'panel.copied': 'Copié',
    'panel.merge': 'fusion de {count} parents',
    'panel.filesChanged': { one: '{count} fichier modifié', other: '{count} fichiers modifiés' },
    'panel.truncated': 'GitHub ne donne que les {count} premiers fichiers de ce commit.',
    'panel.history': 'Historique',
    'panel.loadingCommit': 'Chargement du commit…',
    'translate.button': 'Traduire',
    'translate.title': 'Afficher les messages des commits dans la langue de Trama',
    'translate.failed':
        'La traduction a échoué : le modèle n’a pas pu être téléchargé ou lancé. Rechargez la page pour le '
        + 'télécharger à nouveau.',
    'translate.original': 'Voir l’original',
    'translate.working': 'Traduction…',
    'translate.downloading': 'Téléchargement du modèle de traduction… {percent} %',
    'translate.done': 'Traduit sur cet ordinateur (langue d’origine : {language}).',
    'translate.same': 'Ce message est déjà en {language}.',
    'translate.unknown': 'La langue de ce message n’a pas pu être reconnue.',
    'translate.unavailable': 'Ce navigateur ne sait pas traduire ce message en {language}.',
    'status.added': 'ajouté',
    'status.removed': 'supprimé',
    'status.modified': 'modifié',
    'status.renamed': 'renommé',
    'status.copied': 'copié',
    'status.changed': 'changé',
    'status.unchanged': 'inchangé',

    // The differences of a file
    'diff.none': 'Aucune différence à montrer : le fichier est binaire, trop gros, ou seulement renommé.',

    // The errors
    'error.signInCancelled': 'La connexion avec GitHub a été annulée.',
    'error.signInForeign': 'La connexion avec GitHub ne vient pas de cette page. Réessayez.',
    'error.signInFirst': 'Connectez-vous d’abord avec GitHub.',
    'error.signInExpired': 'La connexion a expiré. Reconnectez-vous avec GitHub.',
    'error.authUnreachable': 'Le serveur de connexion est injoignable. Réessayez plus tard.',
    'error.signInRefused': 'GitHub a refusé la connexion ({reason}).',
    'error.githubUnreachable': 'GitHub est injoignable. Vérifiez la connexion et réessayez.',
    'error.tokenRefused': 'GitHub a refusé la connexion. Reconnectez-vous.',
    'error.githubStatus': 'GitHub a répondu par l’erreur {status}.',
    'error.githubStatusMessage': 'GitHub a répondu par l’erreur {status} : {message}.',
    'error.repositoryNotFound':
        'Le dépôt {name} est introuvable, ou Trama ne peut pas le lire. Pour un dépôt privé, installez Trama sur son '
        + 'propriétaire.',
}
