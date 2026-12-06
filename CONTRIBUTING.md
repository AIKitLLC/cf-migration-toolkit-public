# Contributing

Thanks for helping build the Cloudflare migration toolkit. This guide covers setup, checks, and conventions for human contributors. For agent-specific notes, see [AGENTS.md](AGENTS.md) — this file does not duplicate it.

## Setup

Requires Node.js >= 22.12 and pnpm 10.

```bash
git clone https://github.com/AIKitLLC/cf-migration-toolkit-public.git
cd cf-migration-toolkit-public
pnpm install
```

## Before a pull request

```bash
pnpm lint
pnpm typecheck
pnpm test
```

CI (`.github/workflows/ci.yml`) runs on a manual trigger; run these locally before pushing.

## Tests

Tests must never call real third-party hosts. Use `127.0.0.1` servers or an in-memory `PageReader`. Live evidence goes to `evidence/live/` and is labelled `E2`.

## Generated files

Never hand-edit generated output. If a change alters it, regenerate and commit:

- `pnpm generate:evidence` — rewrites `examples/redirect-downgrade/` and `examples/convert-redirect-downgrade/`
- `pnpm build:d1` — rewrites `examples/d1-netlify-static-faq/conversion/`
- `pnpm verify:d1` / `pnpm rollback:d1` — rewrite the `parity/` and `rollback/` folders

Do not run `scripts/d1/measure-rto.sh`; it deploys.

## Module boundaries

Keep `url-sources`, `fetcher`, `comparators`, `reporters`, `convert` and `cli` decoupled. `cfmt convert` reuses `src/redirects` and must not import the fetcher or the comparators. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full picture.

## Changelog

Add a line under "Unreleased" in [CHANGELOG.md](CHANGELOG.md) for user-visible changes.

## Labels

- `good first issue` — small, well-scoped tasks for first-time contributors.
- `help wanted` — tasks the maintainers would like help with.

## Pull requests

Keep changes small and focused. Link the issue (`Closes #N`) and say what you verified. `--source fixture|live` is required — do not add a default.
