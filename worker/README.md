# The Sign-In of Trama

Trama signs a user in with GitHub through a GitHub App. GitHub sends the user
back to Trama with a code, and only a server that knows the secret of the app
can trade that code for a token: GitHub Pages cannot. This folder holds that
server, a Cloudflare Worker (`src/index.ts`): it trades the code for a token,
renews the token when it expires (after 8 hours), and keeps nothing.

## Set It Up Once

1. **The GitHub App**, in the settings of Aggio-Labs (Developer settings,
   GitHub Apps, New GitHub App):
    - name: `Trama`; homepage: `https://aggio-labs.github.io/Trama/`;
    - callback URLs: `https://aggio-labs.github.io/Trama/` and
      `http://localhost:5173/`; **Expire user authorization tokens** on;
      **Request user authorization (OAuth) during installation** on;
    - webhook: **Active** off;
    - permissions: Repository, **Contents: Read-only** (Metadata, read only,
      comes with it); nothing else;
    - installed on: **Any account**;
    - then **Generate a new client secret**.
2. **Cloudflare**: an account, its Account ID, and an API token made from the
   template *Edit Cloudflare Workers*.
3. **The repository** (Settings, Secrets and variables, Actions):
    - secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`,
      `TRAMA_CLIENT_SECRET` (the client secret of the app);
    - variables: `TRAMA_CLIENT_ID` (the Client ID of the app) and
      `TRAMA_APP_SLUG` (its name in its address, `github.com/apps/<slug>`).
4. **Deploy the Worker**: run the workflow *Worker* (Actions tab). Its log
   gives the address of the Worker (`https://trama-auth.<account>.workers.dev`):
   put it in the variable `TRAMA_AUTH_URL`.
5. **Publish Trama again**: run the workflow *Pages*. The page then shows
   *Sign in with GitHub*; without these variables it asks for a personal access
   token.

## Try It While Writing It

In `worker`, with `CLIENT_SECRET=...` in a file `.dev.vars` (never committed)
and the Client ID in `wrangler.toml` or `--var`:

```sh
npx wrangler dev --var CLIENT_ID:<client id>
```

Then build the app with `VITE_GITHUB_CLIENT_ID`, `VITE_GITHUB_APP_SLUG` and
`VITE_AUTH_URL=http://localhost:8787` in a `.env.local` at the root.
