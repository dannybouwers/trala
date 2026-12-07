# Contributing to TraLa

Thank you for your interest in contributing to TraLa! Whether you've found a bug, have a feature idea, or want to help improve the documentation—your contributions are valued and welcome.

## Quick Start

The contribution process is straightforward:

1. **Fork** the repository
2. **Create** a branch for your changes
3. **Open** a pull request
4. **Wait** for review—kilo-code-bot will provide automated feedback, and a human reviewer will make the final decision

That's it! Every pull request gets personal attention from a maintainer.

## What We're Looking For

Contributions come in many forms:

- 🐛 **Bug fixes** — Found something broken? Let us know or fix it yourself
- ✨ **New features** — Have an idea for improving TraLa?
- 📖 **Documentation** — Help make the docs clearer or more complete
- 🎨 **UI/UX improvements** — Make the dashboard more usable
- 🔧 **Tests** — Verify things work as expected
- 🌍 **Translations** — Add or improve language support

Don't worry if you're new to open source—this project is a great place to start. We appreciate the effort, and even small contributions make a difference.

## AI-Assisted Coding

TraLa itself was built with AI assistance, and we're open to contributions created with AI tools. If you're using AI to help write code, that's perfectly fine—just make sure you understand what the code does before submitting.

**A note on PR size**: To help reviewers (both automated and human) understand and validate changes effectively, we encourage breaking large changes into smaller, focused pull requests. A PR that addresses a single concern (one feature, one bug fix, one type of improvement) is easier to review and test than one that mixes many unrelated changes. This applies whether you wrote the code yourself or with AI assistance.

## Pull Request Guidelines

When submitting a pull request, consider:

- **Keep it focused** — One PR per concern (e.g., security fixes, frontend improvements, documentation updates)
- **Make it reviewable** — Aim for changes that can be reviewed in a single session
- **Test your changes** — Verify the application works as expected (see Testing section below)
- **Describe what you changed** — A clear summary helps reviewers understand your intent

If your PR touches many files or addresses unrelated concerns, consider splitting it into smaller, incremental PRs. This makes it easier for reviewers to provide meaningful feedback and for you to get your contributions merged faster.

## Code Review Process

All pull requests go through two levels of review:

1. **kilo-code-bot** — An automated review that checks for best practices, consistency, functional comments, project alignment, automation opportunities, and appropriate PR scope. This helps catch issues early.

2. **Human review** — A maintainer will personally review your PR, provide feedback, and make the final decision on merging.

The automated review is never the final word—every PR is accepted or declined by a human. We're happy to work with contributors to get their changes merged.

### Review Criteria

kilo-code-bot evaluates PRs against these priorities:

- **Best Practices** — Code follows industry standards for the language/framework
- **Consistency** — Style, naming, and structure match the codebase
- **Functional Comments** — Clear explanations for complex logic
- **Project Alignment** — Features match TraLa's goals
- **Automation First** — Prefer automated solutions over manual processes
- **PR Size & Scope** — Focused on a single concern, reviewable in one session

## Testing

TraLa has two independent components—changes to one don't require testing the other.

### Application Testing

The application is tested using the demo stack with Docker Compose:

```bash
# Build the application
cd demo && docker compose build

# Start the testing stack
cd demo && docker compose up -d

# Verify the application runs correctly
# Access the dashboard at https://trala.localhost

# Stop when finished
cd demo && docker compose down
```

For custom test configurations, create a `./local/` directory and add your own `docker-compose.yml` and `configuration.yml` files there.

### Test Builds (Dev Images)

Pull requests that change application code automatically build a dev container image, so anyone can test unreleased work without checking out the branch.

- **Same-repository PRs** (branches in this repository) publish automatically. The PR is labeled `dev-build` and a bot comment shows the current pull command.
- **Fork PRs** publish only after a maintainer adds the `dev-build` label. Publishing is driven by a separate workflow run, so the maintainer must add the label and then re-run the latest **Dev Image Build** run for that PR (Actions → the run → *Re-run jobs*). Later pushes then publish automatically while the label stays applied.
- **Bot PRs** (Renovate, Weblate, …) never publish images.

A dev image is built only when a PR changes files that end up in the image (`dockerfile`, `go.mod`/`go.sum`, `cmd/`, `internal/`, `web/`, `translations/`). Documentation, website, and demo changes do not trigger a build. If your PR adds a **new** top-level path that belongs in the image, add it to the `paths` list in [`.github/workflows/dev-image-build.yml`](.github/workflows/dev-image-build.yml) in the same pull request — because the build workflow runs from your branch, that edit applies to your own PR's build, so you never need to ask a maintainer to add it.

Images are tagged with the pull request number:

```bash
docker pull ghcr.io/dannybouwers/trala:dev-pr-215
```

To test one with the demo stack, replace the `trala` service's `build: ../.` line in `demo/docker-compose.yml` with `image: ghcr.io/dannybouwers/trala:dev-pr-215`.

> [!WARNING]
> Dev images are unreviewed and may be broken or incomplete. They move on every push to the PR and are deleted automatically when the PR is closed or merged.

See the [Development Guide](docs/development.md#testing-a-pull-request-build) for the full walkthrough.

### Website Testing

The documentation website (in `website/`) is an Astro project:

```bash
# Install dependencies
cd website && npm install

# Build the website
cd website && npm run build

# Start development server
cd website && npm run dev

# Preview the built site
cd website && npm run preview
```

For complete building and testing instructions, see the [Development Guide](docs/development.md).

## Translations

TraLa uses [Weblate](https://hosted.weblate.org/git/trala/trala/) to manage translations. Here's how the translation workflow works:

- **Submitting translations**: Anonymous users can submit translation suggestions. Registered users can edit existing translations directly.
- **Sync**: Translation updates and new submissions are synced from the linked Weblate repository.
- **Auto-commit schedule**: All translation changes are committed to a pull request at least every 8 hours.
- **Quality gates**: Only translations that do not have the "needs editing", "needs rewriting", or "needs checking" status are committed. Translations marked with these flags are skipped from auto-commit.

To contribute translations, visit the project on Weblate and start translating.

## Development Setup

To set up your local development environment:

1. Install prerequisites: Go 1.21+, Node.js 25+, Docker, Docker Compose
2. Clone your fork
3. Follow the [Development Guide](docs/development.md) for build instructions

The demo stack provides a working example with mock services to test against.

## Reporting Issues

Found a bug or have a feature request? Open an issue! Use the provided templates when available and include:

- A clear description of the issue or feature
- Steps to reproduce (for bugs)
- Expected vs. actual behavior
- Your environment details (OS, browser, TraLa version)

The more information you provide, the faster we can understand and address your input.

## Getting Help

- **Discussions** — Ask questions or share ideas in GitHub Discussions
- **Issues** — Report bugs or request features
- **Docs** — Check [trala.fyi](https://www.trala.fyi) for full documentation

We're here to help and appreciate your interest in making TraLa better. Looking forward to your contributions!