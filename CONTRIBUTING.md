# Contributing to Skullmaster

Thanks for your interest in contributing! This guide covers the basics of local development, reporting bugs, proposing features, and submitting pull requests.

## Ways to contribute

- **Report a bug** — open an issue using the [bug report template](https://github.com/ajth-in/skullmaster/issues/new?template=bug_report.yml).
- **Request a feature** — open an issue using the [feature request template](https://github.com/ajth-in/skullmaster/issues/new?template=feature_request.yml).
- **Improve docs** — fixes to documentation are always welcome.
- **Submit code** — fix a bug or implement an approved feature and open a pull request.

For questions or general discussion, please open a GitHub issue or start a discussion rather than emailing maintainers directly.

## Prerequisites

- [Node.js](https://nodejs.org/) 24 (LTS)
- [pnpm](https://pnpm.io/) 11 (`corepack enable` will pick up the version pinned in `packageManager`)

## Local development

1. Fork and clone the repository:

   ```bash
   git clone https://github.com/<your-username>/skullmaster.git
   cd skullmaster
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Run the workspace in development mode:

   ```bash
   pnpm dev
   ```

### Useful scripts

Run these from the repository root:

| Command          | Description                              |
| ---------------- | ---------------------------------------- |
| `pnpm dev`       | Run all packages in development mode     |
| `pnpm build`     | Build all workspace packages             |
| `pnpm lint`      | Lint all packages                        |
| `pnpm typecheck` | Typecheck all packages                   |
| `pnpm fmt`       | Format files with oxfmt                  |
| `pnpm fmt:check` | Check formatting without writing changes |

A `lefthook` pre-commit hook runs formatting, linting, and typechecking automatically when you commit.

## Project structure

```text
apps/       Example applications (React, Preact, Next.js, Vite)
configs/    Shared configuration packages (TypeScript, oxlint)
docs/       Documentation site
packages/   Published packages (CLI, server, React/Preact bindings, etc.)
scripts/    Repository helper scripts
```

## Branching model

- `master` — stable releases
- `releases/beta` — pre-release (`@beta`) channel

Open pull requests against the branch that matches your change. CI runs lint and typecheck on pull requests targeting both branches.

## Making changes

1. Create a topic branch from the appropriate base branch:

   ```bash
   git checkout -b fix/short-description
   ```

2. Keep changes focused. Avoid unrelated refactors or formatting churn.

3. Follow the existing code style and conventions in the package you are editing.

4. Verify your work before pushing:

   ```bash
   pnpm run fmt
   pnpm run lint
   pnpm run typecheck
   pnpm run build
   ```

5. Add a changeset if your change affects a published package. See [Changesets](#changesets) below.

### Commit messages

Use concise, conventional-style commit messages, for example:

```text
fix: handle empty skeleton tree in generator
feat: add pnpm workspace filtering
docs: clarify markAsSkull usage
```

### Changesets

This monorepo uses [Changesets](https://github.com/changesets/changesets) to manage versions and changelogs. If your pull request changes a published package, add a changeset:

```bash
pnpm changeset
```

Select the affected packages, choose the semver bump (`patch`, `minor`, or `major`), and describe the change. Commit the generated `.changeset/*.md` file with your changes.

## Pull requests

- Fill out the pull request template, including a clear summary and testing notes.
- Link any related issues (e.g. `Fixes #123`).
- Keep pull requests small and reviewable; split large changes when possible.
- Ensure CI passes (lint and typecheck).
- For new features or breaking changes, consider updating the documentation in `docs/`.

Thank you for contributing!
