# Developer Contribution Guidelines

Thank you for contributing to the 3D Printing & Digital Manufacturing project. Follow this workflow to keep development organized and protect the stable codebase.

## Branch Structure

- `main` contains stable, production-ready code.
- `dev` is the shared development branch where completed work is combined and tested.
- Each new feature or task must be developed in its own branch.

## Creating a Branch

Always create a new branch from the latest version of `dev`.

Feature branches must follow `dev`, not `main`. Do not routinely pull or merge `main` into a feature branch.

1. Switch to `dev`:

   ```bash
   git switch dev
   ```

2. Download the latest changes:

   ```bash
   git pull origin dev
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
- Validate inputs and handle errors clearly and securely.
- Keep secrets, credentials and environment-specific values outside the source code.
- Use the project's configured formatter and linter before committing.
- Add or update tests when behavior changes.
- Document public APIs and any business logic that is not immediately clear.
- Do not introduce breaking changes without prior discussion and approval.

Code must satisfy the project's automated checks and review requirements before it can be merged.

## Pull Request Workflow

1. Before opening a pull request, update your feature branch with the latest `dev`:

   ```bash
   git fetch origin
   git merge origin/dev
   ```

   Resolve any conflicts and run the relevant tests before continuing.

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

The required flow is:

```text
github-username/feature-name -> dev -> main
```

This workflow ensures that new work is reviewed and tested before it reaches the stable branch.
