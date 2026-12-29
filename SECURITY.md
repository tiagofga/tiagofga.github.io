# Security Policy

## Supported versions

Security fixes are maintained on the default branch (`main`). The experimental `feat/cloudflare-workers-deployment` branch receives relevant fixes while the Cloudflare migration is in progress. Historical releases are not independently maintained.

## Reporting a vulnerability

Please do not publish exploitable vulnerabilities, credentials, or personal data in public issues. Contact the maintainer privately through the contact page at https://tiagofga.com.br/. If GitHub private vulnerability reporting is available, use the repository's Security tab.

Include the affected URL or component, reproduction steps, impact, and relevant version or commit. Avoid accessing other users' data or disrupting services. No fixed response or remediation deadline is guaranteed.

## Security controls

- Dependabot monitors npm and GitHub Actions dependencies, with weekly version updates.
- Security CI runs `npm ci --ignore-scripts --no-audit` and `npm audit --audit-level=high`.
- Dependency Review rejects newly introduced high or critical vulnerabilities.
- CodeQL analyzes JavaScript and TypeScript with security-extended queries.
- Protected branches require pull requests and CI checks.
- External GitHub Actions are pinned to full commit SHAs, including the Pages artifact upload dependency.
- Commitlint enforces Conventional Commits; long body lines are warnings to accommodate generated dependency-update URLs.

These controls reduce risk but do not guarantee that the application or its dependencies are free of vulnerabilities.

## Temporary npm overrides

The following scoped overrides in `package.json` address the vulnerable transitive dependency chain under SVGO:

| Package | Forced version |
| --- | --- |
| css-select | 7.0.0 |
| css-what | 8.1.0 |
| domutils | 4.1.2 |

These overrides were introduced in the December 2026 dependency remediation (PRs #28 and #39). They intentionally select versions outside SVGO's original dependency ranges and therefore carry compatibility risk.

Initial validation included a clean npm installation, full and production-only npm audits, Astro build, automated tests on the experimental branch, and a basic SVG optimization smoke test. This is not exhaustive SVG compatibility testing.

When Astro or SVGO releases compatible upstream dependency ranges:

1. Review upstream dependency metadata and security advisories.
2. Remove the scoped overrides in a dedicated pull request and regenerate the lockfile.
3. Run `npm ci`, `npm audit`, `npm audit --omit=dev`, and `npm run build`.
4. Run the automated tests where present and check representative SVG assets and rendered pages.
5. Merge only after required checks and regression validation pass.

Do not use `npm audit fix --force` without reviewing the resulting dependency changes.

## Maintenance

Review dependency updates individually, preserve SHA pinning, and validate production deployment after workflow changes. Investigate moderate and low findings even when they do not block the high-severity CI gate.
