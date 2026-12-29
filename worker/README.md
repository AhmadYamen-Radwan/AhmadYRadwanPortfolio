# GitHub sign-in for the portfolio admin

The admin page uses a GitHub OAuth App with a popup sign-in. GitHub's token endpoint cannot be called from a browser (no CORS and it needs the client secret), so a tiny Cloudflare Worker does the code-to-token exchange.

## 1. Create the OAuth App (once)

GitHub -> Settings -> Developer settings -> OAuth Apps -> New OAuth App

- Application name: `Portfolio Admin`
- Homepage URL: `https://ahmadyamen-radwan.github.io/AhmadYRadwanPortfolio/panel-e10f89e0/`
- Authorization callback URL: `https://ahmadyamen-radwan.github.io/AhmadYRadwanPortfolio/panel-e10f89e0/oauth-callback.html`

Register, copy the **Client ID**, then click **Generate a new client secret** and copy the secret (shown once).

## 2. Deploy the Worker (once)

Cloudflare dashboard -> Workers & Pages -> Create -> Worker. Name it e.g. `portfolio-admin-auth`, Deploy, then Edit code and replace the default code with `github-oauth-worker.js` from this folder. Deploy again.

Worker -> Settings -> Variables and Secrets -> add two variables:

- `GITHUB_CLIENT_ID` (text)
- `GITHUB_CLIENT_SECRET` (type: Secret)

Deploy, then copy the Worker URL, e.g. `https://portfolio-admin-auth.<your-subdomain>.workers.dev`.

## 3. Wire it into the admin page

In `panel-e10f89e0/admin.js` set:

```js
const OAUTH_CLIENT_ID = '<client id>';
const OAUTH_PROXY_URL = 'https://portfolio-admin-auth.<your-subdomain>.workers.dev';
```

Commit and push. The admin connect screen then shows **Sign in with GitHub**; the personal access token form stays available under "Use a personal access token instead".

## Notes

- The OAuth token asks for the `public_repo` scope (this repo is public), which allows reading and writing repository contents.
- The client secret lives only in the Cloudflare Worker. The client ID is public.
- The Worker only answers requests from `https://ahmadyamen-radwan.github.io` and only exchanges codes for the exact callback URL above.
