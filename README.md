<h1>
    <picture>
        <source media="(prefers-color-scheme: dark)"
            srcset=".github/assets/banner-dark.svg">
        <img alt="Trama" src=".github/assets/banner-light.svg" width="453">
    </picture>
</h1>

A Git viewer on the web: sign in with GitHub, pick a repository, and see the
graph of its commits and branches. Trama only reads; it never changes a
repository.

Trama is an open-source project of Aggio Labs, under the GNU GPL v3.

**Try it: <https://aggio-labs.github.io/Trama/>**

![The graph and the panel of a commit](.github/assets/screenshot.png)

## What It Does

- **The graph of the commits**: each branch in a lane of its own colour, its
  name at its tip, the default branch labelled apart; each row gives the
  message, the author, the date and the short hash of its commit.
- **Any size of repository**: the commits load by pages as the graph scrolls,
  and only the rows on the screen are drawn, so a history of thousands of
  commits stays smooth.
- **A click on a commit** opens it on GitHub.
- **An address for each repository** (`#/<owner>/<name>`), to come back to it
  or to send it to someone.
- **The dark mode** of the computer, followed by itself.

For whom: anyone who works with Git on GitHub and wants to see how the branches
of a repository grew and joined, without installing anything.

## Use It

1. Open <https://aggio-labs.github.io/Trama/> and choose **Sign in with
   GitHub**.
2. Pick a repository in the list, or type a part of its name to find it.
3. Scroll down the graph to go back in time. The branches and tags are at
   the left, joined to their commits.
4. Click a commit to see the files it changed and their differences; the
   *History* button of a file lists the commits that changed it.

To see a private repository, install Trama on its owner (your account or an
organization) when GitHub asks, or later from the link under the list of
repositories.

## What Trama Can See

- Trama signs in through a GitHub App that asks for one permission only:
  **Contents: Read-only**. It cannot create a branch, push, merge or change
  anything.
- It reads only the repositories you can read, and a private one only where
  you installed it.
- Your token stays in your browser. It goes only to GitHub, and to the small
  server of the sign-in (`worker`), which renews it every 8 hours and keeps
  nothing.

## Build It

With Node.js 22 or later:

```sh
npm install
npm run dev      # serves the app at http://localhost:5173
npm run check    # checks the TypeScript and the Svelte
npm run build    # builds the app in dist
```

A copy built without the settings of the GitHub App asks for a fine-grained
personal access token, read only, instead of the sign-in with GitHub, so it can
be tried at once. To set up the sign-in of your own copy, follow
[worker/README.md](worker/README.md).

## Contribute

Issues and pull requests are welcome. Read first the
[conventions of this repository](Conventions/README.md) and those of
[Aggio Labs](https://github.com/Aggio-Labs/.github/tree/main/conventions), and
run the checks listed in [AGENTS.md](AGENTS.md) before each commit.

## Credits

Trama stands on the work of others. Each service, model and library it uses,
and what for:

| What | By | What Trama uses it for |
| --- | --- | --- |
| [GitHub](https://docs.github.com/) | GitHub | The sign-in, through a [GitHub App](https://docs.github.com/en/apps); the commits, branches and files, read by its [GraphQL](https://docs.github.com/en/graphql) and [REST](https://docs.github.com/en/rest) APIs; the hosting of the site ([GitHub Pages](https://docs.github.com/en/pages)) and its build ([GitHub Actions](https://docs.github.com/en/actions)) |
| [Cloudflare Workers](https://developers.cloudflare.com/workers/) | Cloudflare | The small server of the sign-in (`worker`), which trades the code GitHub gives for a token and renews it, keeping nothing |
| [Translator API](https://developer.chrome.com/docs/ai/translator-api) | Google (Chrome), Microsoft ([Edge](https://learn.microsoft.com/microsoft-edge/web-ai/translator-api)) | Translates the messages of the commits on the computer of the user, in the browsers that have it built in |
| [Opus-MT](https://github.com/Helsinki-NLP/Opus-MT) | Language Technology Research Group, University of Helsinki (CC BY 4.0) | The translation models of the other browsers (Firefox, Safari, Vivaldi...) |
| [Transformers.js](https://huggingface.co/docs/transformers.js) | Hugging Face (Apache 2.0) | Runs the Opus-MT models in the page; the [Hugging Face Hub](https://huggingface.co/Xenova) hosts the models, converted for the web by Xenova |
| [ONNX Runtime Web](https://onnxruntime.ai/docs/tutorials/web/) | Microsoft (MIT) | The engine that runs the models of Transformers.js in the browser |
| [franc](https://github.com/wooorm/franc) | Titus Wormer (MIT) | Finds the language a commit message is written in, before it is translated |
| [Svelte](https://svelte.dev/) | The Svelte contributors (MIT) | The framework of the app |
| [Vite](https://vite.dev/) | The Vite contributors (MIT) | Builds the app and its site |
| [TypeScript](https://www.typescriptlang.org/) | Microsoft (Apache 2.0) | The language of the code |
| [Space Grotesk](https://github.com/floriankarsten/space-grotesk) | Florian Karsten (SIL Open Font License) | The font of Trama and of Aggio Labs |

Trama is not affiliated with these companies or projects; their names and marks
belong to their owners. The page about Trama
(<https://aggio-labs.github.io/Trama/about/>) credits them in each language.

## Licence

Trama is free software, under the [GNU General Public License v3](LICENSE).

## The Folders

| Folder or file | What it holds |
| --- | --- |
| `AGENTS.md` | What an AI model reads first in this repository |
| `src` | The code of the app: `App.svelte`, and in `lib` the client of GitHub, the loading of the history, the layout and the drawing of the graph |
| `public` | The files served as they are: the icon, the logo and the font |
| `worker` | The server of the sign-in with GitHub, and how to set it up |
| `Conventions` | The rules of this repository |
| `.github/workflows` | The checks of Aggio Labs and the publication on GitHub Pages |
| `.github/assets` | The banner of this README, for a light and a dark page, and its screenshot |
| `.github/linters` | The copies of the settings of HTML and CSS of Aggio Labs |
