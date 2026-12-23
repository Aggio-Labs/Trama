# Trama

Instructions for any AI model or coding agent working in this repository (Claude
Code, Codex, Cursor, Copilot, Gemini...).

Trama is a Git viewer on the web, in the spirit of GitKraken: a person signs in
with GitHub, picks a repository and sees the graph of its commits and branches.
It only reads: it never creates a branch, merges or changes anything.

## Read the conventions first

- [Conventions/README.md](Conventions/README.md): the rules of this repository,
  then the file of each topic it lists before changing what it covers.
- The conventions of Aggio Labs, in
  <https://github.com/Aggio-Labs/.github/tree/main/conventions>: Git, Files,
  Markdown, HTML, CSS, Web Design and Credits.

## Checks to run

- `npm run check` after changing a TypeScript or Svelte file.
- `npm run build` before each commit that changes the app.
- `npx html-validate@latest -c .github/linters/.htmlvalidate.json --ext
  htm,html index.html` after changing `index.html`.
- `stylelint --config .github/linters/.stylelintrc.json --config-basedir
  "$(npm root -g)" "src/**/*.css"` after changing a style sheet (see CSS in the
  conventions of Aggio Labs for its install).
- `npx markdownlint-cli2@latest "**/*.md" "#node_modules"` after changing a
  Markdown file.

## The conventions of this repository

@Conventions/README.md
