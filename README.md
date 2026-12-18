# Trama

A Git viewer on the web: sign in with GitHub, pick a repository, and see the
graph of its commits and branches. Trama only reads; it never changes a
repository.

Trama is an open-source project of Aggio Labs, under the GNU GPL v3.

## Use It

Open <https://aggio-labs.github.io/Trama/>, sign in, and pick a repository. Until
the sign-in with a GitHub account is in place, Trama asks for a [fine-grained
personal access token](https://github.com/settings/personal-access-tokens/new),
read only; it stays in the browser and is sent to GitHub only.

## Build It

With Node.js 22 or later:

```sh
npm install
npm run dev      # serves the app at http://localhost:5173
npm run check    # checks the TypeScript and the Svelte
npm run build    # builds the app in dist
```

## The Folders

| Folder or file | What it holds |
| --- | --- |
| `AGENTS.md` | What an AI model reads first in this repository |
| `src` | The code of the app: `App.svelte`, and in `lib` the client of GitHub, the loading of the history, the layout and the drawing of the graph |
| `public` | The files served as they are: the icon and the font |
| `Conventions` | The rules of this repository |
| `.github/workflows` | The checks of Aggio Labs and the publication on GitHub Pages |
| `.github/linters` | The copies of the settings of HTML and CSS of Aggio Labs |
