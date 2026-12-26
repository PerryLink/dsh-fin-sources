# dsh-fin-sources

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md)

Read-only finance data source and CUA SOP skill-only plugin for DeepSeek Harness (DSH). Registers the `finance-sources` skill and `/finance-sources` command to enforce official-export-first ingestion and human-approved CUA boundaries for bank, ERP, invoice, and Zotero inputs.

## Overview

`dsh-fin-sources` is a lightweight skill-only plugin that standardizes read-only financial data intake across DeepSeek Harness workflows. It enforces the precedence order **official export / API → local authorized files → human-approved CUA SOP**, tracks source formats, read-only/approval status, evidence hashes, and missing gaps, and explicitly reports "not run" when prerequisite tools are absent. The package adds no connector engine, tools, local storage, network calls, or model invocations of its own.

## Quick Start

1. Install the plugin in your DSH profile:

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

2. Install prerequisite execution plugins as needed (the skill loads standalone, reporting "not run" for missing tools):

```bash
dsh plugin --profile <name> add dsh-finops-suite
dsh plugin --profile <name> add dsh-cua-industry-sop
```

3. Start `dsh web` or `dsh tui` and run:

```text
/finance-sources import 2026-11 bank statements
```

> **Before you start**: This is a **skill-only SOP plugin (CLI-installed; showing `not-bundle` in Desktop GUI is expected)** and registers zero tools of its own; steps missing companion plugins (such as `dsh-finops-suite`) are explicitly reported as "not run".

You can test the input shape with the bundled synthetic fixture `samples/bank.csv`.

## Core Capabilities

- **Three-Tier Read-Only Precedence**: Enforces **official export / API → local files → CUA SOP**, avoiding unnecessary UI automation.
- **Unified Source Inventory**: Covers bank statements, ERP exports (e.g. read-only `dsh-kingdee` queries), e-invoices (`dsh-einvoice`), and Zotero (`dsh-zotero-bridge` read-only), summarizing formats, approval status, evidence hashes, and gaps.
- **Strict CUA SOP Gates**: Allows CUA only as a fallback with manual login, G0–G3 human approval, read-only actions, and evidence trails.
- **Explicit Degradation**: Reports "not run" whenever a required companion tool is not installed instead of faking success.

## How It Works

The plugin registers the `finance-sources` skill and the `/finance-sources` slash command. Invoking `/finance-sources` forwards a structured user prompt to the assistant so the skill guides existing host tools under strict read-only rules; the command and skill themselves never read, modify, or transmit business files.

## Commands, Tools & UI

This plugin registers 1 skill and 1 command, with no new tools or Web UI:

| Type | Name | Description |
| --- | --- | --- |
| Skill | `finance-sources` | Guides read-only bank, ERP, invoice, and Zotero intake and CUA SOP approval boundaries |
| Command | `/finance-sources` | Activates the `finance-sources` workflow in the current session |

See [docs/configuration.md](docs/configuration.md) for recommended companion packages and gating rules.

## Configuration

No Schemastery config keys, environment variables, or local storage directories are defined. See [docs/configuration.md](docs/configuration.md) for companion plugin options.

## Security Boundaries, Permissions & Known Limitations

- **Read-Only Operations**: Prohibits database writes, approvals/un-approvals, deletions, master-data edits, automated transfers/payments, tax filing, and invoicing/credit-note issuance; stops immediately if write semantics appear.
- **Zero Credential Handling**: Never reads, stores, or forwards passwords, OTPs, UKeys, CAPTCHAs, or API keys; CUA runs strictly after manual human login.
- **Data Minimization & Zero Telemetry**: Performs zero network calls and collects no telemetry; raw statements, invoices, and line items stay out of model context, logs, and screenshots.
- **Verification Scope**: Automated tests cover skill loading, frontmatter boundaries, and command registration; `samples/` contains synthetic fixtures only and has not been field-tested against live banking or ERP systems.

## Compatibility

<!-- automd:compat -->
Node >=24.9.0 <25 | DSH >=0.4.0-alpha.1 <0.5.0-0 | License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **727** (2026-12-19 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-fin-sources); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

Pure ESM with zero runtime dependencies.

## Extensions & Advanced Usage

- **Month-End Close Integration**: Pair with `dsh-finclose-workbench` and `dsh-finops-suite` so `/finance-sources` locks periods, authorization, and file hashes before tie-out and reconciliation.
- **Optional Read-Only Connectors**: Add `dsh-kingdee` (query/export tools only) or `dsh-zotero-bridge` (read-only) as needed.

## FAQ

**Can I install `dsh-fin-sources` without `dsh-finops-suite`?**
Yes. The skill loads independently and explicitly reports "not run" for any step whose companion tool is missing.

**Does `/finance-sources` read my local bank files directly?**
No. It only dispatches a prompt to the assistant; actual file reads occur through installed, user-authorized host tools.

**Will CUA automatically log into online banking if no export exists?**
No. Entering passwords, OTPs, UKeys, or verification codes is strictly prohibited; CUA operates only after manual login and G0–G3 human approval.

## Ecosystem & Interoperability

`dsh-fin-sources` serves as the read-only source-governance layer in the PerryLink DSH finance suite, complementing `dsh-finclose-workbench`, `dsh-finops-suite`, `dsh-cua-industry-sop`, and `dsh-fin-statement`. Browse the full catalog in [docs/family.md](docs/family.md).

## Development & License

```bash
npm test
# or
node --test test/*.test.mjs
```

Released under the [Apache-2.0](LICENSE) license. Community plugin, not affiliated with DeepSeek.

<!-- automd:footer -->
