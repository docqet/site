# <picture><source media="(prefers-color-scheme: dark)" srcset="assets/logo/docqet-lockup-dark.svg"><img src="assets/logo/docqet-lockup-light.svg" alt="docqet" height="44"></picture>

The marketing and informational site for [Docqet](https://github.com/docqet/docqet),
served at [docqet.io](https://docqet.io). React and MUI, built by Vite into
static files, served by a Cloudflare Worker that OpenTofu deploys along with
the domain's DNS and settings, from CI on every push to `main`.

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
| `.tofu/`               | OpenTofu for the Worker, the domain and its DNS                                        |

Each page is its own HTML entry in `vite.config.ts`, so the 404 page is a real
file with a real status.

## Deploy

Every push to `main` deploys: after CI passes, `deploy.yml` builds the site
and applies `.tofu/`, OpenTofu for everything on Cloudflare:

- **The Worker**, `docqet-site`, serving `dist/` as static assets, with its
  security and caching headers. Its workers.dev address is turned off.
- **docqet.io**, the Worker's custom domain. Cloudflare creates the apex's DNS
  record and certificate for it.
- **www.docqet.io**, a proxied record and a redirect rule sending it to the
  apex, keeping the path and query.
- **Zone settings**: HTTPS only, TLS 1.2 or later.

On a pull request, CI's `OpenTofu plan` job is the review for infrastructure
changes: read its plan before merging. The deploy refuses any plan that
deletes or replaces a resource; to apply one on purpose, run Deploy from the
Actions tab on `main` with `allow_destroy`.

State is in the Google Cloud Storage bucket `docqet-site-tofu-state` (project
`exalynt`), prefix `site`. It's versioned, and GCS locks it during a plan or
apply. CI signs in to Google Cloud with Workload Identity Federation: GitHub's
OIDC token is exchanged for the `tofu-docqet-site` service account, which can
read and write objects in that bucket and nothing else. No Google key is
stored anywhere.

### Repository configuration

| Kind         | Name                                                    | Purpose                                                                                                              |
| ------------ | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Org secret   | `CLOUDFLARE_TOFU_TOKEN`                                 | Cloudflare account token `tofu-docqet-site`, shared with this repo only. See [Cloudflare token](#3-cloudflare-token) |
| Org variable | `CLOUDFLARE_ACCOUNT_ID`                                 | The Cloudflare account that owns docqet.io                                                                           |
| Variable     | `GCP_WORKLOAD_IDENTITY_PROVIDER`, `GCP_SERVICE_ACCOUNT` | Workload Identity Federation for the state bucket                                                                    |

### Planning locally

Needs [OpenTofu](https://opentofu.org/docs/intro/install/) 1.13, and
`gcloud auth application-default login` for the state bucket. Build first,
since the plan compares `dist/` with what's deployed:

```sh
export CLOUDFLARE_API_TOKEN=...   # a token like tofu-docqet-site's
export TF_VAR_account_id=...      # the Cloudflare account ID
npm run build
tofu -chdir=.tofu init
tofu -chdir=.tofu plan
```

Don't apply locally; push to `main` so CI applies.

### First deploy

These steps are only needed once, or to rebuild from nothing. You need
`gcloud`, `cf`, `gh` and `jq`. Every secret goes from the command that creates
it straight into `gh secret set`, and is never printed.

#### 1. Google Cloud: state bucket and CI sign-in

The `github` Workload Identity pool already exists (Exalynt's monitoring repo
made it).

```sh
PROJECT_ID=exalynt
REPO=docqet/site
BUCKET=docqet-site-tofu-state
SA=tofu-docqet-site
SA_EMAIL="$SA@$PROJECT_ID.iam.gserviceaccount.com"
PROJECT_NUMBER=$(gcloud projects describe "$PROJECT_ID" --format='value(projectNumber)')

gcloud storage buckets create "gs://$BUCKET" --project="$PROJECT_ID" \
    --default-storage-class=STANDARD --location=US-CENTRAL1 \
    --uniform-bucket-level-access --public-access-prevention
gcloud storage buckets update "gs://$BUCKET" --update-labels=environment=production --versioning

gcloud iam service-accounts create "$SA" --project="$PROJECT_ID" --display-name="OpenTofu for $REPO"
sleep 15
gcloud storage buckets add-iam-policy-binding "gs://$BUCKET" \
    --member="serviceAccount:$SA_EMAIL" --role=roles/storage.objectAdmin

gcloud iam workload-identity-pools providers create-oidc docqet-site --project="$PROJECT_ID" \
    --location=global --workload-identity-pool=github \
    --issuer-uri=https://token.actions.githubusercontent.com \
    --attribute-mapping=google.subject=assertion.sub,attribute.repository=assertion.repository \
    --attribute-condition="assertion.repository == '$REPO'"
gcloud iam service-accounts add-iam-policy-binding "$SA_EMAIL" --project="$PROJECT_ID" \
    --role=roles/iam.workloadIdentityUser \
    --member="principalSet://iam.googleapis.com/projects/$PROJECT_NUMBER/locations/global/workloadIdentityPools/github/attribute.repository/$REPO"

gh variable set GCP_WORKLOAD_IDENTITY_PROVIDER --repo "$REPO" \
    --body "projects/$PROJECT_NUMBER/locations/global/workloadIdentityPools/github/providers/docqet-site"
gh variable set GCP_SERVICE_ACCOUNT --repo "$REPO" --body "$SA_EMAIL"
```

#### 2. Cloudflare account ID

```sh
gh variable set CLOUDFLARE_ACCOUNT_ID --org docqet --visibility all --body <account id>
```

#### 3. Cloudflare token

An account token, owned by the Cloudflare account rather than a person, so it
keeps working whoever leaves. Creating one needs `cf` logged in with the
`account-api-tokens.write` scope. It can edit every Worker on the account,
since Cloudflare has no narrower Workers permission, and on docqet.io only:
read the zone, and edit its settings, DNS, Worker routes and redirects.

```sh
set -o pipefail
export CLOUDFLARE_ACCOUNT_ID=<account id>
ZONE_ID=3d5f6f1b1679337198ff2225f02be9c9   # docqet.io
pg() { cf accounts tokens permission-groups list --name "$1" | jq -er '.[0].id'; }
POLICIES=$(jq -nc \
  --arg account "com.cloudflare.api.account.$CLOUDFLARE_ACCOUNT_ID" \
  --arg zone "com.cloudflare.api.account.zone.$ZONE_ID" \
  --arg w "$(pg 'Workers Scripts Write')" \
  --arg a "$(pg 'Zone Read')" --arg b "$(pg 'Zone Settings Write')" --arg c "$(pg 'DNS Write')" \
  --arg d "$(pg 'Workers Routes Write')" --arg e "$(pg 'Dynamic URL Redirects Write')" \
  '[{effect: "allow", resources: {($account): "*"}, permission_groups: [{id: $w}]},
    {effect: "allow", resources: {($zone): "*"}, permission_groups: [{id: $a}, {id: $b}, {id: $c}, {id: $d}, {id: $e}]}]')

cf accounts tokens create --name tofu-docqet-site --policies "$POLICIES" --dry-run

cf accounts tokens create --name tofu-docqet-site --policies "$POLICIES" 2>/dev/null \
  | jq -er '.value' 2>/dev/null \
  | gh secret set CLOUDFLARE_TOFU_TOKEN --org docqet --visibility selected --repos site >/dev/null 2>&1 \
  && echo "CLOUDFLARE_TOFU_TOKEN set" || echo "creating or setting CLOUDFLARE_TOFU_TOKEN failed"
```

#### 4. Push

The zone had no records and no redirect rules when this was written, so the
first apply only creates. If it fails because something now exists at the
apex (an A, AAAA or CNAME record) delete it, since the custom domain brings
its own. If a redirect rule was made in the dashboard, import the zone's
redirect ruleset first:
`tofu -chdir=.tofu import cloudflare_ruleset.redirects zones/<zone id>/<ruleset id>`.

## License

[MIT](LICENSE).
