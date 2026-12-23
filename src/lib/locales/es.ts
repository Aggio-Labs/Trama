// es.ts: the texts of Trama in Spanish. Its keys are those of en.ts, so a text missing here fails
// the check of the types.
//
// Copyright (C) 2026 Samuel
// Licensed under the GNU General Public License v3.0 (see LICENSE).

import type { Messages } from './en'

export const es: Messages = {
    // The bar at the top
    'bar.language': 'Idioma',
    'bar.browserLanguage': 'Idioma del navegador ({language})',
    'bar.signOut': 'Cerrar sesión',

    // The menu of the applications of Aggio Labs, in the bar
    'menu.button': 'Trama, cambiar de aplicación',
    'menu.label': 'Aplicaciones de Aggio Labs',
    'menu.bandolo': 'Un programa en burbujas',
    'menu.ordito': 'Un edificio en palabras',
    'menu.trama': 'Un repositorio de GitHub en grafo',
    'menu.all': 'Todas las aplicaciones de Aggio Labs',

    // The app
    'app.signingIn': 'Iniciando sesión…',
    'app.pickAnother': 'Elegir otro repositorio',
    'app.loadingCommits': 'Cargando los commits de {name}…',
    'app.resizePanel': 'Arrastre para cambiar el ancho del panel; doble clic para su ancho por defecto',

    // The sign-in
    'signIn.lead': 'El grafo de los commits y las ramas de un repositorio de GitHub.',
    'signIn.readOnly': 'Solo lectura',
    'signIn.readOnlyText': ': ningún repositorio se modifica.',
    'signIn.everyBranch': 'Todas las ramas',
    'signIn.everyBranchText': ' en un solo grafo.',
    'signIn.fast': 'Rápido',
    'signIn.fastText': ', incluso con miles de commits.',
    'signIn.withGitHub': 'Iniciar sesión con GitHub',
    'signIn.appHelp': 'Para ver un repositorio privado, instale Trama en su propietario cuando GitHub lo pida.',
    'signIn.tokenLabel': 'Token de acceso personal de GitHub',
    'signIn.checking': 'Comprobando…',
    'signIn.submit': 'Iniciar sesión',
    'signIn.tokenHelpBefore': 'Esta copia de Trama se construyó sin su aplicación de GitHub, así que pide un',
    'signIn.tokenHelpLink': 'token de grano fino',
    'signIn.tokenHelpAfter': ', de solo lectura. El token se queda en este navegador y solo se envía a GitHub.',

    // The demo, before the sign-in: the history of a public repository, recorded by the build
    'demo.try': 'Probar la demo',
    'demo.tryHelp': 'Vea el historial de {name} en Trama, sin iniciar sesión.',
    'demo.badge': 'Demo',
    'demo.onlyRepository': 'La demo solo muestra {name}. Inicie sesión con GitHub para abrir sus repositorios.',
    'demo.outside': 'La demo no contiene esto. Inicie sesión con GitHub para verlo.',
    'demo.unavailable': 'La demo no se puede cargar. Inténtelo más tarde.',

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
    'translate.italics': 'títulos traducidos en cursiva',
    'translate.downloading': 'Descargando el modelo de traducción… {percent} %',
    'translate.done': 'Traducción automática, en cursiva (idioma de origen: {language}).',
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

    // The page: its title and its description for the search engines
    'site.title': 'Trama: visor de Git en línea para repositorios de GitHub',
    'site.description':
        'Trama muestra en el navegador el grafo de los commits y las ramas de un repositorio de GitHub: solo '
        + 'lectura, libre y gratuito, nada que instalar.',

    // The home page, under the sign-in: what Trama is, for every visitor and search engine
    'home.whatTitle': 'Un visor de Git en la web',
    'home.what':
        'Trama dibuja el historial de un repositorio de GitHub como un grafo: cada commit, cada rama y cada '
        + 'etiqueta, con la foto de cada autor. Elija un commit para ver sus archivos y sus diferencias, o siga '
        + 'el historial de un archivo.',
    'home.howTitle': 'Nada que instalar',
    'home.how':
        'Trama funciona en el navegador. Inicie sesión con GitHub, elija un repositorio y aparece su grafo; '
        + 'los commits se cargan al desplazarse, incluso en un historial largo. Trama es libre y gratuito.',
    'home.alternative':
        'Una alternativa libre y gratuita a GitKraken, Sourcetree, GitHub Desktop o Fork para leer un '
        + 'historial: el grafo en el navegador, sin instalar nada.',
    'home.more': 'Más sobre Trama',
    'home.end': 'Una aplicación libre de Aggio Labs',

    // The page about Trama (about/), written by the build
    'about.title': 'Acerca de Trama, visor de Git en línea para GitHub',
    'about.description':
        'Qué es Trama: un visor de Git libre y gratuito en el navegador que dibuja como un grafo los commits, '
        + 'las ramas y las etiquetas de un repositorio de GitHub, en solo lectura.',
    'about.heading': 'Acerca de Trama',
    'about.intro':
        'Trama es un visor de Git en la web, en el espíritu de los clientes de Git de escritorio. Muestra en '
        + 'el navegador el grafo de los commits y las ramas de un repositorio de GitHub, sin nada que instalar.',
    'about.showsTitle': 'Lo que muestra Trama',
    'about.showsGraph': 'El grafo de los commits, con cada rama y cada etiqueta unida a su commit.',
    'about.showsAuthors': 'La foto y el nombre del autor de cada commit, y su fecha.',
    'about.showsChanges': 'Los archivos que cambió un commit, y las diferencias de cada uno.',
    'about.showsHistory': 'El historial de un archivo: cada commit que lo cambió.',
    'about.showsTranslation': 'Los mensajes de los commits traducidos a su idioma, en su propio ordenador.',
    'about.safeTitle': 'Solo lectura y privacidad',
    'about.safe':
        'Trama solo lee: nunca crea una rama, ni fusiona, ni cambia nada en un repositorio, y solo pide a '
        + 'GitHub permiso para leer el contenido. El inicio de sesión pasa por una GitHub App; los tokens se '
        + 'quedan en su navegador y solo van a GitHub. Trama no guarda nada en un servidor.',
    'about.openTitle': 'Libre y gratuito',
    'about.open':
        'Trama está hecho por Aggio Labs y publicado bajo la Licencia Pública General de GNU v3. No pide '
        + 'ningún servicio de pago.',
    'about.source': 'El código de Trama en GitHub',
    'about.creditsTitle': 'Créditos',
    'about.creditsIntro':
        'Trama se apoya en el trabajo de otros. Aquí está cada servicio, modelo y biblioteca que usa, y '
        + 'para qué.',
    'about.creditGithub':
        'De GitHub. El inicio de sesión, mediante una GitHub App; los commits, ramas y archivos, leídos '
        + 'con sus API GraphQL y REST; el alojamiento de este sitio (GitHub Pages) y su compilación '
        + '(GitHub Actions).',
    'about.creditCloudflare':
        'De Cloudflare. El pequeño servidor del inicio de sesión, que cambia el código que da GitHub por '
        + 'un token y lo renueva cada 8 horas, sin guardar nada.',
    'about.creditTranslator':
        'Integrada en Chrome (Google) y Edge (Microsoft). Traduce los mensajes de los commits en tu '
        + 'ordenador, en esos navegadores.',
    'about.creditOpusMt':
        'Del Language Technology Research Group de la Universidad de Helsinki, bajo CC BY 4.0. Los '
        + 'modelos de traducción usados en los navegadores sin traductor integrado (Firefox, Safari, '
        + 'Vivaldi...).',
    'about.creditTransformers':
        'De Hugging Face, bajo la licencia Apache 2.0. Ejecuta los modelos Opus-MT en la página; Hugging '
        + 'Face también aloja los modelos, convertidos para la web por Xenova.',
    'about.creditOnnx':
        'De Microsoft, bajo la licencia MIT. El motor que ejecuta los modelos de Transformers.js en el '
        + 'navegador.',
    'about.creditFranc':
        'De Titus Wormer, bajo la licencia MIT. Reconoce el idioma de un mensaje de commit antes de '
        + 'traducirlo.',
    'about.creditSvelte': 'Bajo la licencia MIT. El framework de la aplicación.',
    'about.creditVite': 'Bajo la licencia MIT. Compila la aplicación y este sitio.',
    'about.creditTypescript': 'De Microsoft, bajo la licencia Apache 2.0. El lenguaje del código.',
    'about.creditFont': 'De Florian Karsten, bajo la SIL Open Font License. La tipografía de Trama y de Aggio Labs.',
    'about.creditsNote':
        'Trama no está afiliado a estas empresas ni proyectos; sus nombres y marcas pertenecen a sus dueños.',
    'about.alternativeTitle': 'Una alternativa de código abierto a GitKraken, Sourcetree y otros clientes de Git',
    'about.alternative':
        '¿Busca una alternativa libre y gratuita a GitKraken, Sourcetree, GitHub Desktop, Fork o Tower que '
        + 'funcione en el navegador? Trama dibuja el mismo tipo de grafo de commits, con cada rama y cada '
        + 'etiqueta, sin instalar nada y sin otra cuenta que GitHub. Su código es abierto, bajo la GNU GPL v3. '
        + 'Solo lee: para hacer commit, fusionar o rebasar, mantenga su cliente de Git habitual. Trama no está '
        + 'afiliado a ninguno de estos productos.',
    'about.questionsTitle': 'Preguntas',
    'about.changeQuestion': '¿Trama cambia mis repositorios?',
    'about.changeAnswer': 'No. Trama no tiene permiso de escritura; solo lee los commits, las ramas y los archivos.',
    'about.privateQuestion': '¿Puedo ver un repositorio privado?',
    'about.privateAnswer':
        'Sí: instale Trama en la cuenta o la organización a la que pertenece, cuando GitHub lo pida o más '
        + 'tarde desde la lista de repositorios. Trama solo lee los repositorios que se le dieron.',
    'about.otherQuestion': '¿Trama funciona con GitLab, o con un repositorio en mi ordenador?',
    'about.otherAnswer': 'Todavía no: Trama solo lee los repositorios de GitHub.',
    'about.openApp': 'Abrir Trama',
    'about.languages': 'Idiomas',
}
