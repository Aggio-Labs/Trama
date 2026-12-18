# Trama — notes de projet

Trama est un visualiseur Git web publié sous la bannière **Aggio Labs** (projets open source, non commerciaux, de Samuel). L'idée : une version web, dans l'esprit de GitKraken, pour voir le graphe des commits et des branches d'un dépôt GitHub.

Langue de travail : français.

## Décisions prises

- **En ligne, branché sur GitHub.** Pas de dépôts locaux. L'utilisateur se connecte avec son compte GitHub (OAuth).
- **Lecture seule.** On visualise seulement : pas de création de branches, de fusions ni d'autres actions. Les permissions OAuth demandées restent donc minimales.
- **Pile technique :** Svelte + TypeScript, monté avec Vite.
- **Données :** l'API GraphQL de GitHub, pour aller chercher commits et branches en peu de requêtes.
- **Graphe rendu en canvas** (pas en SVG), pour tenir le coup avec des milliers de commits.
- **Chargement par morceaux :** sur les gros dépôts, les commits se chargent au fil du défilement, pas tous d'un coup.
- **Licence :** GPL-3.0 (fichier LICENSE du dépôt).

## Première version visée

Une page où on se connecte, on choisit un dépôt, et on voit le graphe des commits avec ses branches. Rien d'autre pour commencer.

Pour plus tard : historique d'un fichier, différences entre versions.

## Prochaines étapes

1. Créer l'application OAuth GitHub (paramètres développeur, sous Aggio-Labs). Samuel s'en charge.
2. Monter la base du projet : Vite + Svelte + TypeScript, structure des dossiers, connexion GitHub, première requête GraphQL, premier rendu du graphe en canvas.
