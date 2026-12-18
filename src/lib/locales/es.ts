// es.ts: the texts of Trama in Spanish. Its keys are those of en.ts, so a text missing here fails
// the check of the types.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Messages } from './en'

export const es: Messages = {
    // The bar at the top
    'bar.language': 'Idioma',
    'bar.signOut': 'Cerrar sesión',

    // The app
    'app.signingIn': 'Iniciando sesión…',
    'app.pickAnother': 'Elegir otro repositorio',
    'app.loadingCommits': 'Cargando los commits de {name}…',
    'app.resizePanel': 'Arrastre para cambiar el ancho del panel; doble clic para su ancho por defecto',

    // The sign-in
    'signIn.lead': 'El grafo de los commits y las ramas de un repositorio de GitHub, en la web.',
    'signIn.readOnly': 'Solo lectura',
    'signIn.readOnlyText': ': Trama nunca modifica un repositorio.',
    'signIn.everyBranch': 'Todas las ramas',
    'signIn.everyBranchText': ', dibujadas en un solo grafo.',
    'signIn.fast': 'Rápido',
    'signIn.fastText': ', incluso con miles de commits.',
    'signIn.withGitHub': 'Iniciar sesión con GitHub',
    'signIn.appHelp':
        'Trama solo pide a GitHub leer los repositorios: nunca modifica ninguno. Para ver un repositorio privado, '
        + 'instale Trama en su propietario cuando GitHub lo pida, o más tarde desde la lista de repositorios.',
    'signIn.tokenLabel': 'Token de acceso personal de GitHub',
    'signIn.checking': 'Comprobando…',
    'signIn.submit': 'Iniciar sesión',
    'signIn.tokenHelpBefore': 'Esta copia de Trama se construyó sin su aplicación de GitHub, así que pide un',
    'signIn.tokenHelpLink': 'token de grano fino',
    'signIn.tokenHelpAfter': ', de solo lectura. El token se queda en este navegador y solo se envía a GitHub.',

    // The choice of a repository
    'picker.title': 'Elegir un repositorio',
    'picker.label': 'Repositorio',
    'picker.placeholder': 'propietario/nombre, o una parte del nombre',
    'picker.open': 'Abrir',
    'picker.loading': 'Cargando sus repositorios…',
    'picker.private': 'privado',
    'picker.none': 'Ninguno de sus repositorios coincide. Escriba propietario/nombre para abrir cualquier repositorio.',
    'picker.missingBefore': '¿Falta un repositorio?',
    'picker.missingLink': 'Instale Trama',
    'picker.missingAfter': 'en su propietario y vuelva.',

    // The switcher of repositories in the bar
    'switcher.openOnGitHub': 'Abrir en GitHub',
    'switcher.openNamedOnGitHub': 'Abrir {name} en GitHub',
    'switcher.placeholder': 'Ir a un repositorio: propietario/nombre',
    'switcher.field': 'Repositorio que abrir',
    'switcher.list': 'Repositorios',
    'switcher.open': 'abrir',
    'switcher.recent': 'reciente',
    'switcher.loading': 'Cargando sus repositorios…',
    'switcher.none': 'Ningún repositorio coincide. Escriba propietario/nombre.',

    // The graph
    'graph.label': {
        one: 'El grafo de los commits: {count} commit cargado',
        other: 'El grafo de los commits: {count} commits cargados',
    },
    'graph.commits': { one: '{count} commit', other: '{count} commits' },
    'graph.branches': { one: '{count} rama', other: '{count} ramas' },
    'graph.tags': { one: '{count} etiqueta', other: '{count} etiquetas' },
    'graph.loading': 'cargando…',
    'graph.whole': 'todo el historial',

    // The panel of a commit
    'panel.label': 'El commit elegido',
    'panel.historyOf': 'Historial de',
    'panel.backToHistory': '← Historial de {path}',
    'panel.commit': 'Commit',
    'panel.close': 'Cerrar el panel',
    'panel.noCommit': 'Ningún commit modificó este archivo.',
    'panel.loadingHistory': 'Cargando el historial…',
    'panel.older': 'Commits más antiguos',
    'panel.openOnGitHub': 'Abrir en GitHub ↗',
    'panel.openPullRequest': 'Abrir la pull request #{number} ↗',
    'panel.wholeId': 'El identificador completo del commit',
    'panel.copy': 'Copiar',
    'panel.copied': 'Copiado',
    'panel.merge': 'fusión de {count} padres',
    'panel.filesChanged': { one: '{count} archivo modificado', other: '{count} archivos modificados' },
    'panel.truncated': 'GitHub solo da los {count} primeros archivos de este commit.',
    'panel.history': 'Historial',
    'panel.loadingCommit': 'Cargando el commit…',
    'translate.button': 'Traducir',
    'translate.title': 'Mostrar los mensajes de los commits en el idioma de Trama',
    'translate.failed': 'La traducción falló: no se pudo descargar o ejecutar el modelo. Recargue la página para descargarlo de nuevo.',
    'translate.original': 'Ver el original',
    'translate.working': 'Traduciendo…',
    'translate.downloading': 'Descargando el modelo de traducción… {percent} %',
    'translate.done': 'Traducido en este ordenador (idioma de origen: {language}).',
    'translate.same': 'Este mensaje ya está en {language}.',
    'translate.unknown': 'No se pudo reconocer el idioma de este mensaje.',
    'translate.unavailable': 'Este navegador no puede traducir este mensaje al {language}.',
    'status.added': 'añadido',
    'status.removed': 'eliminado',
    'status.modified': 'modificado',
    'status.renamed': 'renombrado',
    'status.copied': 'copiado',
    'status.changed': 'cambiado',
    'status.unchanged': 'sin cambios',

    // The differences of a file
    'diff.none': 'No hay diferencias que mostrar: el archivo es binario, demasiado grande o solo se renombró.',

    // The errors
    'error.signInCancelled': 'Se canceló el inicio de sesión con GitHub.',
    'error.signInForeign': 'El inicio de sesión con GitHub no vino de esta página. Inténtelo de nuevo.',
    'error.signInFirst': 'Inicie sesión con GitHub primero.',
    'error.signInExpired': 'La sesión ha caducado. Vuelva a iniciar sesión con GitHub.',
    'error.authUnreachable': 'No se puede contactar con el servidor de inicio de sesión. Inténtelo más tarde.',
    'error.signInRefused': 'GitHub rechazó el inicio de sesión ({reason}).',
    'error.githubUnreachable': 'No se puede contactar con GitHub. Compruebe la conexión e inténtelo de nuevo.',
    'error.tokenRefused': 'GitHub rechazó el inicio de sesión. Vuelva a iniciar sesión.',
    'error.githubStatus': 'GitHub respondió con el error {status}.',
    'error.githubStatusMessage': 'GitHub respondió con el error {status}: {message}.',
    'error.repositoryNotFound':
        'No se encuentra el repositorio {name}, o Trama no puede leerlo. Para un repositorio privado, instale Trama en '
        + 'su propietario.',
}
