# Developer Contribution Guidelines

Thank you for contributing to the 3D Printing & Digital Manufacturing project. Follow this workflow to keep development organized and protect the stable codebase.

## Branch Structure

- `main` contains stable, production-ready code.
- `dev` is the shared development branch where completed work is combined and tested.
- Each new feature or task must be developed in its own branch.

> **Simple rule:** Pull from `dev`. Develop from `dev`. Merge features into `dev`. Release `dev` into `main`.

## Keeping Branches Current

Pull the remote branch that corresponds to the local branch you are updating. Commit or stash local changes before switching branches or pulling.

To update local `dev` with the team's latest development work:

```bash
git switch dev
git pull --ff-only origin dev
```

To update local `main` with the latest stable production code:

```bash
git switch main
git pull --ff-only origin main
```

Use `dev` as the source for normal feature work. Pull `main` when checking the stable production version or preparing an approved production hotfix. Do not routinely pull or merge `main` into `dev` or a feature branch.

The normal release direction is `dev` to `main`. If an exceptional hotfix or other unique change is merged directly into `main`, open a follow-up pull request from `main` to `dev` so future development includes that change.

## Creating a Branch

Always create a new branch from the latest version of `dev`.

Feature branches must follow `dev`, not `main`.

1. Switch to `dev`:

   ```bash
   git switch dev
   ```

2. Download the latest changes:

   ```bash
   git pull --ff-only origin dev
   ```

3. Create and switch to your new branch:

   ```bash
   git switch -c <github-username>/<feature-name>
   ```

Branch names must use this format:

```text
github-username/feature-name
```

Use a short, clear, lowercase feature name. Separate multiple words with hyphens.

Example:

```text
R-Tharanka/base
```

This branch was created to build the project's foundation.

## Making Changes

- Keep each branch focused on one feature or task.
- Write clear and meaningful commit messages.
- Do not commit secrets, credentials, generated files, or unrelated changes.
- Test your changes before opening a pull request.
- Update relevant documentation when behavior or setup changes.

## Coding Standards and Engineering Principles

- Follow the established structure and conventions of the project.
- Write clear, readable and maintainable code.
- Use meaningful names for files, classes, functions and variables.
- Keep functions, classes and modules focused on a single responsibility.
- Avoid duplicated code, unnecessary complexity and unrelated changes.
- Follow SOLID, DRY, KISS and separation-of-concerns principles where appropriate.
- Build only the behavior currently required; avoid speculative abstractions and dependencies. Prefer explicit, simple code that another developer can understand and change.
- Respect architecture module boundaries. Keep authoritative business rules in the owning API module, and keep controllers and UI components focused on their own responsibilities.
- Use strict TypeScript checks and validate external data at system boundaries. Explain any necessary type-check or lint suppression in the change.
- Validate inputs and handle errors clearly and securely.
- Keep secrets, credentials and environment-specific values outside the source code.
- Use the project's configured formatter and linter before committing.
- Keep text files in LF format as defined in `.gitattributes`; Windows batch files use CRLF. Run the formatter after editing code. Avoid formatting unrelated documents.
- Run the configured type checks, relevant tests and build checks before requesting review. Keep the lockfile and documented runtime/package-manager versions current.
- Add or update tests when behavior changes.
- Document public APIs and any business logic that is not immediately clear.
- Do not introduce breaking changes without prior discussion and approval.
- Remove obsolete code and temporary debugging. Track necessary follow-up work with an issue or decision ID and an owner; do not silently turn pending business proposals into final behavior.

Code must satisfy the project's automated checks and review requirements before it can be merged.

## Required Merge Checks

Both `dev` and `main` require a pull request, at least one approving review and the passing CI check `verify`. Pull requests into `main` also require `check-source-branch`, which enforces `dev` as their source. CI verifies the frozen install, formatting, lint, types, tests, build and dependency audit. A failed required check blocks merging even when a reviewer approves the change.

These protection settings are managed in GitHub, separately from workflow files. If workflows or check names change, update the required checks on both branches. The Phase 02 enforcement test is recorded in [the implementation plan](<docs/planning/ALT IN ONE – 3D Printing Platform - Implementation Plan.md#phase-02--monorepo-local-environment-and-ci>).

## Pull Request Workflow

1. Before opening a pull request, update your feature branch with the latest `dev`:

   ```bash
   git fetch origin
   git merge origin/dev
   ```

   Resolve any conflicts and run the relevant tests before continuing.

   Use this same fetch-and-merge process whenever an existing feature branch needs recent work from `dev`. Do not merge `main` into the feature branch.

2. Push your feature branch to GitHub:

   ```bash
   git push -u origin <github-username>/<feature-name>
   ```

3. Open a pull request with your feature branch as the source and `dev` as the target.
4. Clearly describe what was changed and how it was tested.
5. Address review comments and make sure all required checks pass.
6. Merge the pull request into `dev` only after it is approved.

Do not merge a feature branch directly into `main`.

## Merging into `main`

Changes must first be merged into and verified on `dev`. When the development branch is stable and ready for release, open a separate pull request from `dev` to `main`.

Do not push or merge directly into `main`. After the release pull request is merged, update a local production checkout with `git pull --ff-only origin main`. `dev` does not need to pull from `main` unless `main` received a unique hotfix or release-only change.

The required flow is:

```text
github-username/feature-name -> dev -> main
```

This workflow ensures that new work is reviewed and tested before it reaches the stable branch.
