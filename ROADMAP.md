# Project Roadmap

WP Agent Arena aims to become an open-source testing and evaluation infrastructure for AI agents operating on controlled WordPress environments.

This roadmap describes the intended development direction.

Roadmap items represent plans, not completed or guaranteed features.

## Current Status

**Project Stage: Early Development — Pre-Alpha**

Completed foundation work:

- [x] Public GitHub repository.
- [x] Initial monorepo structure.
- [x] npm workspace configuration.
- [x] TypeScript development environment.
- [x] ESLint and Prettier.
- [x] Vitest testing infrastructure.
- [x] Initial JSON value contracts.
- [x] GitHub Actions CI workflow.
- [x] Initial community documentation.

## Phase 1 — Core Architecture

Goal: Establish the technical contracts and architecture.

Planned:

- [ ] Define Scenario contracts.
- [ ] Define AgentAdapter interfaces.
- [ ] Define RuntimeAdapter interfaces.
- [ ] Define Evaluation contracts.
- [ ] Define structured execution events.
- [ ] Document architecture decisions.
- [ ] Add scenario validation.

## Phase 2 — WordPress Sandbox

Goal: Create reproducible WordPress testing environments.

Planned:

- [ ] WordPress Playground integration.
- [ ] Blueprint-based environment configuration.
- [ ] Synthetic test data.
- [ ] Runtime lifecycle management.
- [ ] Environment metadata collection.
- [ ] Reliable cleanup and failure handling.

## Phase 3 — Agent Execution

Goal: Execute agents against controlled WordPress tasks.

Planned:

- [ ] Scripted Demo Agent.
- [ ] Agent execution interface.
- [ ] Tool interaction recording.
- [ ] Execution timeout handling.
- [ ] Agent termination handling.
- [ ] Extensible adapter architecture.

## Phase 4 — Evaluation & Safety

Goal: Independently verify agent behavior.

Planned:

- [ ] Deterministic task assertions.
- [ ] WordPress state inspection.
- [ ] Invariant verification.
- [ ] Unexpected side-effect detection.
- [ ] Permission boundary checks.
- [ ] Structured failure reporting.

## Phase 5 — Reporting & Observability

Goal: Make execution results understandable and reproducible.

Planned:

- [ ] Structured JSON reports.
- [ ] Execution trace format.
- [ ] Environment metadata.
- [ ] Console reporting.
- [ ] HTML reports.
- [ ] Report versioning.

## Phase 6 — Community Ecosystem

Goal: Enable independent developers to extend the project.

Planned:

- [ ] Community scenario contributions.
- [ ] Scenario authoring documentation.
- [ ] Custom AgentAdapter examples.
- [ ] Integration guidelines.
- [ ] Contribution automation.
- [ ] Public scenario collections.

## Phase 7 — Extended Integrations

Potential future integrations:

- [ ] WooCommerce scenarios.
- [ ] Gutenberg scenarios.
- [ ] WordPress REST API evaluation.
- [ ] MCP integrations.
- [ ] Additional WordPress runtime providers.
- [ ] External Agent integrations.

## Long-Term Vision

Build an open, reproducible, extensible, and community-maintained environment for testing the reliability and safety of AI agents across the WordPress ecosystem.

## Roadmap Policy

The roadmap is subject to change based on:

- Technical research.
- Community feedback.
- Security findings.
- Existing ecosystem developments.
- Project resources and priorities.
