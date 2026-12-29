# WP Agent Arena

### The Open Testing Ground for WordPress AI Agents

**Build. Test. Evaluate. Compare.**

WP Agent Arena is an open-source testing and evaluation infrastructure for AI agents operating on controlled WordPress environments.

Our goal is to help developers build, test, compare, and improve reliable WordPress AI agents through reproducible scenarios and independent evaluation.

## Project Status

**Early Development — Pre-Alpha**

This project is under active development. APIs, architecture, and internal interfaces may change.

It is not production-ready yet.

## Vision

WP Agent Arena aims to provide:

- Reproducible WordPress testing environments.
- Extensible agent integration interfaces.
- Standardized, community-maintained scenarios.
- Independent task evaluation.
- Safety and permission verification.
- Structured execution traces.
- Shareable test reports.

## Core Principles

- Open source and community driven.
- Reproducible and independently verifiable results.
- Modular architecture.
- Security-first execution.
- Transparent limitations.
- No vendor lock-in.

## Technology Stack

- TypeScript
- Node.js
- WordPress Playground
- PHP
- MCP integrations
- Playwright
- Vitest
- GitHub Actions

## Repository Structure

```text
apps/       Applications and CLI
packages/   Shared packages and contracts
scenarios/  Community evaluation scenarios
fixtures/   Test environments and synthetic data
docs/       Technical documentation
tests/      Automated tests
.github/    Repository automation
```

## Getting Started

Requirements:

- Node.js 26
- npm 11 or compatible version

Clone the repository:

```bash
git clone https://github.com/wp-agent-arena/wp-agent-arena.git
cd wp-agent-arena
```

Install dependencies:

```bash
npm ci
```

Run the development checks:

```bash
npm run ci
```

## Current Development Scope

The initial foundation includes:

- npm workspace architecture.
- TypeScript project configuration.
- ESLint and Prettier.
- Vitest testing infrastructure.
- Initial shared JSON value contracts.
- GitHub Actions CI workflow.

WordPress runtime integration and real agent execution are not implemented yet.

## Contributing

Contributions, ideas, documentation, tests, and technical discussions are welcome.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting changes.

## Security

Please report security vulnerabilities privately according to [SECURITY.md](SECURITY.md).

## License

WP Agent Arena is licensed under GPL-2.0-or-later.

See the [LICENSE](LICENSE) file.

## Independence

WP Agent Arena is an independent open-source community project. It is not an official WordPress project and is not endorsed by the WordPress Foundation.

## License and Legal Information

WP Agent Arena is licensed under the GNU General Public License
v2.0 or any later version (GPL-2.0-or-later).

The complete and unmodified license text is provided in the
[LICENSE](LICENSE) file.

### About the License Text

The Free Software Foundation address appearing in the
standard GPL license document belongs to the Free Software
Foundation (FSF).

It is part of the original license text and does not represent
the location, mailing address, or legal domicile of WP Agent Arena,
its maintainers, or its contributors.

The original GPL license text is reproduced without modification.
Project-specific information is maintained separately in this
repository.

### Project Independence

WP Agent Arena is an independent, community-driven open-source
project.

It is not affiliated with, operated by, or officially endorsed by:

- The Free Software Foundation (FSF).
- The WordPress Foundation.
- The official WordPress project.

### Third-Party Software

Third-party dependencies, tools, assets, and integrations may
be distributed under their own respective licenses.

Their license terms remain applicable to those components.

Please refer to the relevant dependency and license documentation
before redistributing third-party materials.

---

**Test. Evaluate. Compare. Improve.**
