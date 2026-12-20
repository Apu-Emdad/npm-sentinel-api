# Contributing to npm-sentinel API

Thanks for helping. This project is open source under the [MIT license](LICENSE). All kinds of help are welcome: bug reports, new checks, docs and tests.

## Before you start

- Look through the [open issues](https://github.com/Apu-Emdad/npm-sentinel-api/issues) first. Someone may already be on it.
- For a bug or a new idea, open an issue and describe it. For a big change, wait for a reply before you write code.
- Small fixes (typos, docs) can go straight to a pull request.

## Set up

You need Node 24, Yarn 4 (through Corepack), Docker, PostgreSQL and Redis. The full steps are in [docs/local-setup.md](docs/local-setup.md). In short:

```bash
corepack enable
yarn install
cp .env.example .env
yarn docker:deps      # PostgreSQL, Redis, migrations and seed
yarn dev:all          # API and worker with watch mode
```

## Project layout

- `apps/api`: HTTP API
- `apps/worker`: BullMQ worker that runs scans
- `libs/common`, `libs/infra`, `libs/analyzer`: shared code

See [Project structure](README.md#project-structure) for more.

## Code rules

- Services return a `Result` (`{ status, message, data? }`) and throw Nest `HttpException`s for expected failures. No `try/catch` in services.
- Controllers take `@Res() res` and send the result with `res.status(result.status).json(result)`.
- Swagger tags start with a capital letter. No Swagger response decorators on controllers.
- DTO validators always set their own `message`.
- Raw SQL only through tagged `$queryRaw` with parameters. Never interpolate input.
- Never return internal ids (bigint), password hashes or raw Prisma rows.
- **Package code is never executed.** The analyzer only reads files and metadata. Do not add anything that runs or writes package files to disk.
- Change the database only through `prisma/schema.prisma`, then run `yarn migrate:dev`. Do not write migration SQL by hand.
- Add or update tests for what you change.

## Before you open a pull request

Run all of these. CI runs the same checks.

```bash
yarn lint
yarn typecheck
yarn format
yarn test
yarn test:e2e
yarn build
```

## Pull requests

- One issue, one branch, one pull request.
- Branch name: `<type>/<issue>-<short-slug>`, for example `feat/12-new-check`.
- Use conventional commits: `feat:`, `fix:`, `docs:`, `chore:`, `test:`, `ci:`, `refactor:`.
- Link the issue in the pull request body, for example `Closes #12`.
- Keep the change small and focused. Do not mix a refactor with a fix.
- Update the docs and README if behavior changes.

## Reporting a security problem

Do not open a public issue for a security hole. Use [GitHub private vulnerability reporting](https://github.com/Apu-Emdad/npm-sentinel-api/security/advisories/new) instead.
