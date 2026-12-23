// fr.ts: the texts of Trama in French. Its keys are those of en.ts, so a text missing here fails
// the check of the types.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Messages } from './en'

export const fr: Messages = {
    // The bar at the top
    'bar.language': 'Langue',
    'bar.browserLanguage': 'Langue du navigateur ({language})',
    'bar.signOut': 'Se déconnecter',

    // The menu of the applications of Aggio Labs, in the bar
    'menu.button': 'Trama, changer d’application',
    'menu.label': 'Applications d’Aggio Labs',
    'menu.bandolo': 'Un programme en bulles',
    'menu.ordito': 'Un bâtiment en mots',
    'menu.trama': 'Un dépôt GitHub en graphe',
    'menu.all': 'Toutes les applications d’Aggio Labs',

    // The app
    'app.signingIn': 'Connexion…',
    'app.pickAnother': 'Choisir un autre dépôt',
    'app.loadingCommits': 'Chargement des commits de {name}…',
    'app.resizePanel': 'Glisser pour changer la largeur du panneau ; double-cliquer pour sa largeur par défaut',

    // The sign-in
    'signIn.lead': 'Le graphe des commits et des branches d’un dépôt GitHub.',
    'signIn.readOnly': 'Lecture seule',
    'signIn.readOnlyText': ' : aucun dépôt n’est modifié.',
    'signIn.everyBranch': 'Toutes les branches',
    'signIn.everyBranchText': ' en un seul graphe.',
    'signIn.fast': 'Rapide',
    'signIn.fastText': ', même avec des milliers de commits.',
    'signIn.withGitHub': 'Se connecter avec GitHub',
    'signIn.appHelp': 'Pour voir un dépôt privé, installez Trama sur son propriétaire quand GitHub le demande.',
    'signIn.tokenLabel': 'Jeton d’accès personnel GitHub',
    'signIn.checking': 'Vérification…',
    'signIn.submit': 'Se connecter',
    'signIn.tokenHelpBefore': 'Cette copie de Trama a été construite sans son application GitHub : elle demande donc un',
    'signIn.tokenHelpLink': 'jeton à granularité fine',
    'signIn.tokenHelpAfter': ', en lecture seule. Le jeton reste dans ce navigateur et n’est envoyé qu’à GitHub.',

    // The demo, before the sign-in: the history of a public repository, recorded by the build
    'demo.try': 'Essayer la démo',
    'demo.tryHelp': 'Voir l’historique de {name} dans Trama, sans se connecter.',
    'demo.badge': 'Démo',
    'demo.onlyRepository': 'La démo montre seulement {name}. Connectez-vous avec GitHub pour ouvrir vos dépôts.',
    'demo.outside': 'La démo ne contient pas cela. Connectez-vous avec GitHub pour le voir.',
    'demo.unavailable': 'La démo ne peut pas être chargée. Réessayez plus tard.',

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
    'translate.italics': 'titres traduits en italique',
    'translate.downloading': 'Téléchargement du modèle de traduction… {percent} %',
    'translate.done': 'Traduction automatique, en italique (langue d’origine : {language}).',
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

    // The page: its title and its description for the search engines
    'site.title': 'Trama : visualiseur Git en ligne pour les dépôts GitHub',
    'site.description':
        'Trama affiche dans le navigateur le graphe des commits et des branches d’un dépôt GitHub : lecture '
        + 'seule, libre et gratuit, rien à installer.',

    // The home page, under the sign-in: what Trama is, for every visitor and search engine
    'home.whatTitle': 'Un visualiseur Git en ligne',
    'home.what':
        'Trama dessine l’historique d’un dépôt GitHub en graphe : chaque commit, chaque branche et chaque '
        + 'étiquette, avec la photo de chaque auteur. Choisissez un commit pour voir ses fichiers et leurs '
        + 'différences, ou suivez l’historique d’un fichier.',
    'home.howTitle': 'Rien à installer',
    'home.how':
        'Trama fonctionne dans le navigateur. Connectez-vous avec GitHub, choisissez un dépôt, et son graphe '
        + 'apparaît ; les commits se chargent au défilement, même dans un long historique. Trama est libre et '
        + 'gratuit.',
    'home.alternative':
        'Une alternative libre et gratuite à GitKraken, Sourcetree, GitHub Desktop ou Fork pour lire un '
        + 'historique : le graphe dans le navigateur, sans rien installer.',
    'home.more': 'En savoir plus sur Trama',
    'home.end': 'Une application libre d’Aggio Labs',

    // The page about Trama (about/), written by the build
    'about.title': 'À propos de Trama, visualiseur Git en ligne pour GitHub',
    'about.description':
        'Ce qu’est Trama : un visualiseur Git libre et gratuit dans le navigateur, qui dessine en graphe les '
        + 'commits, les branches et les étiquettes d’un dépôt GitHub, en lecture seule.',
    'about.heading': 'À propos de Trama',
    'about.intro':
        'Trama est un visualiseur Git en ligne, dans l’esprit des clients Git de bureau. Il affiche dans le '
        + 'navigateur le graphe des commits et des branches d’un dépôt GitHub, sans rien à installer.',
    'about.showsTitle': 'Ce que Trama affiche',
    'about.showsGraph': 'Le graphe des commits, avec chaque branche et chaque étiquette reliée à son commit.',
    'about.showsAuthors': 'La photo et le nom de l’auteur de chaque commit, et sa date.',
    'about.showsChanges': 'Les fichiers modifiés par un commit, et les différences de chacun.',
    'about.showsHistory': 'L’historique d’un fichier : chaque commit qui l’a modifié.',
    'about.showsTranslation': 'Les messages des commits traduits dans votre langue, sur votre propre ordinateur.',
    'about.safeTitle': 'Lecture seule et confidentialité',
    'about.safe':
        'Trama ne fait que lire : il ne crée jamais de branche, ne fusionne rien et ne modifie rien dans un '
        + 'dépôt, et ne demande à GitHub que la permission de lire le contenu. La connexion passe par une '
        + 'application GitHub ; les jetons restent dans votre navigateur et ne vont qu’à GitHub. Trama ne garde '
        + 'rien sur un serveur.',
    'about.openTitle': 'Libre et gratuit',
    'about.open':
        'Trama est fait par Aggio Labs et publié sous la licence publique générale GNU v3. Il ne demande '
        + 'aucun service payant.',
    'about.source': 'Le code de Trama sur GitHub',
    'about.creditsTitle': 'Crédits',
    'about.creditsIntro':
        'Trama s\'appuie sur le travail d\'autres. Voici chaque service, modèle et bibliothèque qu\'il '
        + 'utilise, et à quoi il sert.',
    'about.creditGithub':
        'Par GitHub. La connexion, par une GitHub App ; les commits, branches et fichiers, lus par ses '
        + 'API GraphQL et REST ; l\'hébergement de ce site (GitHub Pages) et sa construction (GitHub '
        + 'Actions).',
    'about.creditCloudflare':
        'Par Cloudflare. Le petit serveur de la connexion, qui échange le code donné par GitHub contre '
        + 'un jeton et le renouvelle toutes les 8 heures, sans rien garder.',
    'about.creditTranslator':
        'Intégrée à Chrome (Google) et Edge (Microsoft). Traduit les messages des commits sur votre '
        + 'ordinateur, dans ces navigateurs.',
    'about.creditOpusMt':
        'Par le Language Technology Research Group de l\'Université d\'Helsinki, sous CC BY 4.0. Les '
        + 'modèles de traduction utilisés dans les navigateurs sans traducteur intégré (Firefox, Safari, '
        + 'Vivaldi...).',
    'about.creditTransformers':
        'Par Hugging Face, sous licence Apache 2.0. Fait tourner les modèles Opus-MT dans la page ; '
        + 'Hugging Face héberge aussi les modèles, convertis pour le web par Xenova.',
    'about.creditOnnx':
        'Par Microsoft, sous licence MIT. Le moteur qui fait tourner les modèles de Transformers.js dans '
        + 'le navigateur.',
    'about.creditFranc':
        'Par Titus Wormer, sous licence MIT. Reconnaît la langue d\'un message de commit avant sa traduction.',
    'about.creditSvelte': 'Sous licence MIT. Le framework de l\'application.',
    'about.creditVite': 'Sous licence MIT. Construit l\'application et ce site.',
    'about.creditTypescript': 'Par Microsoft, sous licence Apache 2.0. Le langage du code.',
    'about.creditFont': 'Par Florian Karsten, sous SIL Open Font License. La police de Trama et d\'Aggio Labs.',
    'about.creditsNote':
        'Trama n\'est affilié à aucune de ces entreprises ni à aucun de ces projets ; leurs noms et '
        + 'marques appartiennent à leurs propriétaires.',
    'about.alternativeTitle': 'Une alternative open source à GitKraken, Sourcetree et aux autres clients Git',
    'about.alternative':
        'Vous cherchez une alternative libre et gratuite à GitKraken, Sourcetree, GitHub Desktop, Fork ou '
        + 'Tower qui fonctionne dans le navigateur ? Trama dessine le même genre de graphe des commits, avec '
        + 'chaque branche et chaque étiquette, sans rien installer et sans autre compte que GitHub. Son code '
        + 'est ouvert, sous licence GNU GPL v3. Il ne fait que lire : pour committer, fusionner ou rebaser, '
        + 'gardez votre client Git habituel. Trama n’est affilié à aucun de ces produits.',
    'about.questionsTitle': 'Questions',
    'about.changeQuestion': 'Trama modifie-t-il mes dépôts ?',
    'about.changeAnswer':
        'Non. Trama n’a aucune permission d’écriture ; il lit seulement les commits, les branches et les '
        + 'fichiers.',
    'about.privateQuestion': 'Puis-je voir un dépôt privé ?',
    'about.privateAnswer':
        'Oui : installez Trama sur le compte ou l’organisation qui en est propriétaire, quand GitHub le '
        + 'demande ou plus tard depuis la liste des dépôts. Trama ne lit que les dépôts qui lui ont été donnés.',
    'about.otherQuestion': 'Trama fonctionne-t-il avec GitLab, ou avec un dépôt sur mon ordinateur ?',
    'about.otherAnswer': 'Pas encore : Trama lit seulement les dépôts de GitHub.',
    'about.openApp': 'Ouvrir Trama',
    'about.languages': 'Langues',
}
