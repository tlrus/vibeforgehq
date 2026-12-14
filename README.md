# VibeForge / Business Pulse

Cloud development copy prepared from the local `vibeforge-window-assistant` application on 2026-10-17.

The homepage serves the English [recovered landing](public/recovered-landing/README.md).
The standalone pages and their assets are kept together in that folder.

[Computer vision · page and warehouse diagrams](docs/archify/vision/)

## Development

Use Node.js 22 and pnpm 10.12.1.

```sh
corepack enable
corepack prepare pnpm@10.12.1 --activate
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

Checks: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.

The private client journal, credentials, local browser storage, operational logs and CEO diary are not included. The journal module retains its type contract but exports an empty array. Some historical tests may depend on excluded journal data; review those assumptions rather than restoring private records.

## Cloudflare deployment

Cloudflare Workers Builds watches `main` for production releases of the `vibeforge` Worker.
Review changes and get explicit release approval before pushing to `main`.
From the repository root, Cloudflare runs `pnpm run build:vinext` followed by
`pnpm run deploy:vinext --skip-build` to publish the generated Worker and assets.
Check the build result, active version and homepage at https://vibeforgehq.com/ after each release.

Shared project context: https://github.com/tlrus/vibeforge-context (main). The four context documents were reconciled against commit `9645e05ab070e50f7186cd41cdedb9fdf317abfe` on 2026-10-17; consult current remote context before significant product work.
