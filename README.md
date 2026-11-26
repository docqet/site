# <picture><source media="(prefers-color-scheme: dark)" srcset="assets/logo/docqet-lockup-dark.svg"><img src="assets/logo/docqet-lockup-light.svg" alt="docqet" height="44"></picture>

The marketing and informational site for [Docqet](https://github.com/docqet/docqet),
served at [docqet.io](https://docqet.io). React and MUI, built by Vite into
static files, served by a Cloudflare Worker that OpenTofu deploys along with
the domain's DNS and settings.

## Develop

Needs Node 24.

```sh
npm install
npm run dev      # http://localhost:5173
```

| Script                 | Does                                         |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Serves the site with hot reload              |
| `npm run build`        | Type checks and builds the site into `dist/` |
| `npm run preview`      | Serves `dist/`                               |
| `npm run lint`         | ESLint                                       |
| `npm run format`       | Formats everything with Prettier             |
| `npm run format:check` | Fails if anything isn't formatted            |

The site needs no configuration.

## Layout

| Path                   | Holds                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------- |
| `src/pages/home/`      | The home page, one component per section in `components/`                              |
| `src/pages/not-found/` | The page served, with a 404, for any path that isn't a file                            |
| `src/components/`      | What every page shares: header, footer, logo, code blocks, and the links out to Docqet |
| `src/theme.ts`         | The MUI theme, light and dark, with Docqet's brand colors                              |
| `public/`              | Served as is: favicons and the social preview image                                    |
| `assets/logo/`         | Docqet's logo files, copied from its repository                                        |
| `infra/`               | OpenTofu for the Worker, the domain and its DNS                                        |

Each page is its own HTML entry in `vite.config.ts`, so the 404 page is a real
file with a real status.

## Deploy

`infra/` holds everything on Cloudflare:

- **The Worker**, `docqet-site`, serving `dist/` as static assets, with its
  security and caching headers. Its workers.dev address is turned off.
- **docqet.io**, the Worker's custom domain. Cloudflare creates the apex's DNS
  record and certificate for it.
- **www.docqet.io**, a proxied record and a redirect rule sending it to the
  apex, keeping the path and query.
- **Zone settings**: HTTPS only, TLS 1.2 or later.

Needs [OpenTofu](https://opentofu.org/docs/intro/install/) 1.10 or later.
Build first, since the assets are uploaded from `dist/`:

```sh
npm run build
cd infra
tofu init
tofu plan
tofu apply
```

### Environment

| Variable                                     | Is                                                                           |
| -------------------------------------------- | ---------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`                       | A Cloudflare API token with the permissions below                            |
| `TF_VAR_account_id`                          | The Cloudflare account ID that owns docqet.io                                |
| `AWS_ENDPOINT_URL_S3`                        | The state bucket's endpoint: `https://<account id>.r2.cloudflarestorage.com` |
| `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | An R2 API token's keys, with Object Read & Write on the state bucket         |

None have defaults. The API token needs:

- Account: **Workers Scripts: Edit**
- Zone (docqet.io): **Zone: Read**, **Zone Settings: Edit**, **DNS: Edit**,
  **Workers Routes: Edit**, **Single Redirect: Edit**

### The first time

The state lives in an R2 bucket, `docqet-tofu-state`, on the same account.
Create it once, before the first `tofu init`, in the dashboard or with:

```sh
npx wrangler r2 bucket create docqet-tofu-state
```

Then create the R2 API token for the variables above, under R2 → Manage API
tokens.

Two things in the zone can make the first apply fail:

- **A record already at the apex**, such as a parking page's A or CNAME.
  Delete it: the custom domain brings its own.
- **A redirect ruleset already in the zone**, made in the dashboard (Rules →
  Redirect Rules). A zone has only one, so import it and let `tofu apply`
  replace its rules:

  ```sh
  tofu import cloudflare_ruleset.redirects zones/<zone id>/<ruleset id>
  ```

## License

[MIT](LICENSE).
