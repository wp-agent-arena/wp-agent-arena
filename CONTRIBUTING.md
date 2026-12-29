# Contributing to WP Agent Arena

Thank you for your interest in contributing to WP Agent Arena!

WP Agent Arena is an independent, community-driven open-source project focused on testing and evaluating AI agents operating in controlled WordPress environments.

We welcome contributions from developers, researchers, QA engineers, security researchers, technical writers, and WordPress professionals.

## Project Status

WP Agent Arena is currently in early development.

Its APIs, architecture, and internal interfaces may change as the project evolves.

Please check the current roadmap and open discussions before starting significant work.

## Ways to Contribute

You can contribute in several ways:

- Core engine development
- TypeScript and PHP development
- WordPress runtime integrations
- AI agent adapters
- Evaluation and assertion systems
- Security and permission testing
- Scenario development
- Automated testing
- Documentation improvements
- Bug reports and feature proposals

## Before You Start

1. Check existing Issues to avoid duplicate work.
2. Open a discussion for substantial architectural changes.
3. For significant features, describe the proposed solution before implementation.
4. Keep contributions focused and independently reviewable.

## Development Requirements

- Node.js 26
- npm 11 or compatible version
- Git
- GitHub account

## Local Setup

Clone the repository:

```bash
git clone https://github.com/wp-agent-arena/wp-agent-arena.git
cd wp-agent-arena
```

Install dependencies:

```bash
npm ci
```

Run the complete validation pipeline:

```bash
npm run ci
```

## Branch Naming

Use descriptive branch names:

- `feat/feature-name`
- `fix/bug-name`
- `docs/documentation-name`
- `test/test-name`
- `refactor/module-name`

Do not commit directly to the main branch.

## Commit Convention

We follow Conventional Commits.

Examples:

- `feat: add scenario validation`
- `fix: handle runtime startup errors`
- `test: add evaluator unit tests`
- `docs: improve contributor guide`
- `refactor: simplify agent adapter`
- `chore: update dependencies`

## Pull Request Process

1. Create a branch from the latest main branch.
2. Implement your changes.
3. Add or update relevant tests.
4. Update documentation when necessary.
5. Run `npm run ci`.
6. Commit your changes using Conventional Commits.
7. Push your branch.
8. Open a Pull Request against `main`.

Every Pull Request must explain:

- What was changed?
- Why is the change necessary?
- How was it tested?
- Are there any breaking changes?
- Does the change affect security or permissions?

## Code Quality Standards

All contributions must:

- Follow the project's TypeScript conventions.
- Pass ESLint.
- Pass Prettier checks.
- Pass TypeScript validation.
- Include meaningful tests where applicable.
- Avoid unnecessary dependencies.
- Keep modules focused and maintainable.
- Avoid introducing undocumented behavior.

## Scenario Contributions

Scenario contributions are especially welcome.

Every scenario must eventually provide:

- A clear objective.
- Reproducible environment requirements.
- Deterministic setup data.
- Explicit expected outcomes.
- Independent evaluation criteria.
- Defined safety restrictions.
- Appropriate cleanup behavior.

Scenario specifications and validation rules are subject to the project's versioned contracts.

## Security

Never submit credentials, API keys, private data, or sensitive information.

Please follow the repository's SECURITY.md instructions when reporting vulnerabilities.

## Community Expectations

Be respectful, constructive, and welcoming.

Technical disagreements should focus on evidence, implementation quality, and project goals.

We value contributions regardless of experience level, geographic location, or professional background.

## Recognition

Contributors are valued for their meaningful work, including code, testing, documentation, research, and community support.

## License

By contributing, you agree that your contributions are submitted under the repository's applicable licensing terms, GPL-2.0-or-later, subject to the project's contribution and licensing policies.

Thank you for helping build WP Agent Arena.
