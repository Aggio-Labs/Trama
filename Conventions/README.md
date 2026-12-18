# Conventions of Trama

The rules of this repository only, each with its reason. The rules every
repository of Aggio Labs follows (Git, Files, Markdown, HTML, CSS) are in
<https://github.com/Aggio-Labs/.github/tree/main/conventions> and are not
repeated here.

## What Trama Is

- **Online, on GitHub**: a person signs in with their GitHub account; there are
  no local repositories. *Why: the repositories to look at already live on
  GitHub, and the app needs no install.*
- **Read only**: Trama shows commits and branches, and never creates a branch,
  merges or changes anything. The permissions it asks of GitHub stay minimal.
  *Why: a viewer that cannot change a repository can be trusted with any of
  them.*
- **The first version**: sign in, pick a repository, see the graph of its
  commits with its branches. Later: the history of a file, the differences
  between versions.

## The Code

- **Svelte and TypeScript, built by Vite.** *Why: a small, fast app with types,
  and a build with nothing to set up.*
- **The data from the GraphQL API of GitHub**, which gives the commits and the
  branches in few requests.
- **The graph drawn on a canvas**, never in SVG. *Why: a canvas keeps up with
  thousands of commits, where thousands of SVG elements slow the page.*
- **The commits loaded by pages** as the graph scrolls, never all at once.
  *Why: a large repository has hundreds of thousands of commits.* The default
  branch is paged to its first commit; each other branch until it reaches a
  commit already loaded.
- **The styles in `src/app.css`**, never in a `<style>` of a component, so
  Stylelint checks them all; the graph reads its colours there, as custom
  properties, so it follows the dark mode.
- **Every file starts with its header** (conventions/Files.md of Aggio Labs):
  its name, what it holds, then `Copyright (C) <year> Samuel` and the licence,
  GNU GPL v3.

## The Sign-In

- **For now, a personal access token**, read only, kept in the browser
  (`localStorage`) and sent to GitHub only. *Why: the sign-in with OAuth needs
  the OAuth app of Aggio Labs and a small server that trades its code for a
  token, since GitHub does not let a page do it alone; the token lets the app
  be tried on GitHub Pages until then.*

## The Folders

| Folder | What it holds |
| --- | --- |
| `src` | The code of the app |
| `src/lib` | The client of GitHub, the history, the layout and the graph |
| `public` | The files served as they are: the icon, the font |
| `Conventions` | These rules |
| `.github/workflows` | The checks and the publication on GitHub Pages |
