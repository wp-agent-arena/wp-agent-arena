# Security Policy

## Security Commitment

Security is a fundamental requirement of WP Agent Arena.

Because this project executes and evaluates AI agents in WordPress environments, security vulnerabilities may affect sandbox isolation, permissions, test data, runtime execution, and external integrations.

We take security reports seriously.

## Supported Versions

WP Agent Arena is currently in pre-alpha development.

| Version                   | Security Support                 |
| ------------------------- | -------------------------------- |
| Latest main branch        | Supported on a best-effort basis |
| Published stable releases | Not available yet                |

## Reporting a Vulnerability

Please report security vulnerabilities privately.

Use GitHub's private vulnerability reporting feature:

https://github.com/wp-agent-arena/wp-agent-arena/security/advisories/new

**Do not create public Issues or Discussions for undisclosed security vulnerabilities.**

If private reporting is unavailable, contact a project maintainer through a private communication channel.

## What to Include

Please include:

- A clear description of the vulnerability.
- The affected component or package.
- Steps to reproduce the issue.
- Potential security impact.
- Relevant logs or proof of concept.
- Suggested remediation, if available.

Please redact credentials, API keys, personal information, and other sensitive data.

## Security Areas

We are particularly interested in reports involving:

- WordPress sandbox isolation.
- Agent permission boundaries.
- Unauthorized tool execution.
- Arbitrary code execution.
- Scenario validation and execution.
- Secret exposure.
- Unsafe handling of third-party scenarios.
- Network isolation and unintended outbound requests.
- Trace and report data leakage.
- Dependency vulnerabilities.

## Responsible Disclosure

Please allow maintainers an opportunity to investigate and address a reported vulnerability before publicly disclosing it.

Avoid testing vulnerabilities against systems or services that you do not own or have permission to test.

## Response

Maintainers will review reports, assess their severity, and coordinate remediation and disclosure when appropriate.

Response and resolution times may vary depending on severity, complexity, and maintainer availability.

## Security Limitations

WP Agent Arena is under active development.

Until specific isolation and security controls are implemented and independently validated, the project must not be considered safe for executing untrusted agents or scenarios against production systems.
