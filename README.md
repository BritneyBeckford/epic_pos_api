# EpicPOS PocketBase API

PocketBase version: **0.43.0**.

- `bin/pocketbase`: local executable (currently macOS ARM64, excluded from Git).
- `src/main.pb.ts`: route and hook registration.
- `src/handlers/`: TypeScript handler classes.
- `types/pocketbase.d.ts`: PocketBase 0.43.0 runtime declarations, copied from
  `pb_data/types.d.ts`. Refresh this file when upgrading PocketBase.
- `pb_hooks/`: compiled JavaScript (excluded from Git).
- `pb_data/`: local data (excluded from Git).
- `terraform/`: placeholder for infrastructure configuration.

## Run locally

Run from the project root:

```sh
npm ci
npm start
```

```sh
curl -i http://127.0.0.1:8080/health
```

The health route returns HTTP **200** with the plain-text body `ok`.

On another machine, download the PocketBase 0.43.0 executable for your platform
into `bin/pocketbase` and run `chmod +x bin/pocketbase`.

## TypeScript

Write TypeScript hooks in `src/`. The standard TypeScript compiler preserves
the directory structure and emits CommonJS JavaScript into `pb_hooks/`.
Route declarations and handler loading are written directly in the hook file;
there is no custom generator or bundler.

- `npm run build`: compile TypeScript.
- `npm run build:watch`: compile when source changes.
- `npm run typecheck`: check types without emitting JavaScript.
- `npm start`: compile, then start PocketBase using `pb_hooks/`.

For development, keep watch running in one terminal and run PocketBase in another:

```sh
./bin/pocketbase serve --http=127.0.0.1:8080 --dir=./pb_data --hooksDir=./pb_hooks
```

Register class callbacks directly in `src/main.pb.ts`:

```ts
const { HealthHandler }: typeof import("./handlers/health") = require(`${__hooks}/handlers/health.js`);

routerAdd("GET", "/health", HealthHandler.index);
```

Define callbacks as static arrow properties, such as `static index = (e) => ...`,
so PocketBase can serialize them. Callbacks run in isolated scopes: use event
arguments and PocketBase globals directly, and load any additional modules with
`require()` inside the callback. References to outer imports, class names, and
`this` are unavailable there. Keep the hook entry file free of top-level imports
and exports, since it runs as a script. PocketBase runs JavaScript, so TypeScript must be
compiled before execution. See the
[PocketBase JavaScript documentation](https://pocketbase.io/docs/js-overview/).

## Run with Docker

The Docker build compiles TypeScript, then copies only the JavaScript output into
the Alpine image alongside the Linux AMD64 PocketBase executable:

```sh
docker build --platform linux/amd64 -t epicpos-api .
docker run --rm --platform linux/amd64 -p 8080:8080 \
  -v epicpos-pb-data:/pb/pb_data epicpos-api
```

The named volume preserves container data independently of local `pb_data/`.

## SMTP configuration

The startup hook reads SMTP settings from the process environment and saves them
to PocketBase on each startup. Configure these variables in Fly:

| Variable | Value / default |
| --- | --- |
| `SMTP_HOST` | SMTP server hostname; enables configuration when set |
| `SMTP_PORT` | `587` |
| `SMTP_USERNAME` | SMTP username |
| `SMTP_PASSWORD` | SMTP password |
| `SMTP_FROM` | Required sender email address when `SMTP_HOST` is set |
| `SMTP_FROM_NAME` | `EpicPOS` |
| `SMTP_AUTH_METHOD` | `PLAIN` (or `LOGIN`) |
| `SMTP_TLS` | `true`; set `false` for servers using STARTTLS negotiation |

Use Fly secrets for credentials. For example, substitute your provider's values:

```sh
fly secrets set SMTP_HOST=smtp.example.com SMTP_PORT=587 \
  SMTP_USERNAME=your-username SMTP_PASSWORD=your-password \
  SMTP_FROM=notifications@example.com
```

When `SMTP_HOST` is unset, the hook leaves existing PocketBase mail settings alone.
When set, these environment values overwrite the corresponding Dashboard settings
on each startup. PocketBase also persists the settings, including the SMTP password,
in its database.

## Password reset email

Edit `src/templates/reset-password.ts` to change the EpicPOS password reset email.
The startup hook applies its subject and HTML body to the `users` auth collection,
independently of SMTP configuration. Changes made to this template in the Dashboard
are overwritten on the next startup.

The reset link uses PocketBase's built-in password reset page and the `{APP_URL}`
and `{TOKEN}` placeholders. Set the application's public URL in Dashboard >
Settings > Application so emailed links point to your deployed instance.
