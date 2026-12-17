# Changelog

## Unreleased

- Honor the target path after `--strict`. Strict scans with no Markdown files exit with code `2` and preserve existing reports.
- Report discovery errors from `explain` so an inaccessible path cannot look like a clean result.
- Update the development lockfile to Vite 7.3.8 and cross-spawn 7.1.2.
- Reject `--max-warnings` without a value instead of silently disabling the warning budget.
- Keep fenced code blocks that continue to the end of a Markdown runbook.

## 0.2.0 - 2026-07-01

- Add `scan --max-warnings <count>` for CI warning budgets.
- Keep the default exit behavior unchanged unless a warning budget is configured.
- Refresh GitHub Actions pins to current runtime-compatible releases.
- Add `package:check` to keep local release checks aligned with CI.

## 0.1.0 - 2026-06-12

- Initial public release.
- Added Markdown discovery and lightweight runbook parsing.
- Added ten deterministic runbook executability rules.
- Added Markdown, JSON, and SARIF reports.
- Added `scan`, `demo`, and `explain` commands.
