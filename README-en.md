<div align="center">

# dsh-fin-sources

**Read-Only Finance Data-Source & CUA SOP Governance Plugin for DSH 0.4.x**

DSH 0.4.x · v0.1.7 · Skill-Only · Zero-Config

[简体中文](README.md) · **English** · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-fin-sources` (Cordis ID: `perrylink-fin-sources`) is a lightweight skill-only finance source governance plugin for DSH. It registers the `finance-sources` skill and `/finance-sources` command to enforce a strict three-tier read-only intake priority ("Official Export / API → Local Authorized Files → Human-Approved CUA SOP") across bank, ERP, e-invoice, and Zotero inputs, explicitly reporting missing prerequisites as "not run".

## Core Capabilities

- **Three-Tier Read-Only Priority**: Enforces "Official Export / API → Local Authorized Files → CUA SOP", preferring official exports over screen automation.
- **Unified Source Inventory**: Covers bank statements, ERP exports (`dsh-kingdee`), e-invoices (`dsh-einvoice`), and Zotero references (`dsh-zotero-bridge`) with source, format, approval status, evidence hash, and gap tracking.
- **Strict CUA SOP Gates**: Allows read-only CUA only when official exports are unavailable and only after manual sign-in plus G0–G3 human approval with audit evidence.
- **Explicit Degradation**: Clearly reports missing companion tools (such as `dsh-finops-suite` or `dsh-cua-industry-sop`) as "not run" rather than fabricating completion.

## Entry Points

| Type | Name | Description |
| --- | --- | --- |
| Skill | `finance-sources` | Enforces read-only intake order and CUA SOP approval boundaries across bank, ERP, invoice, and Zotero sources. |
| Command | `/finance-sources` | Triggers `finance-sources` to inventory period sources, record evidence hashes, and flag gaps. |

## Installation

Requirements: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (pure ESM, zero runtime dependencies).

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

Pair optionally with `dsh-finops-suite`, `dsh-cua-industry-sop`, and `dsh-finclose-workbench`, or test the read-only intake flow using the bundled synthetic sample `samples/bank.csv`.

## Configuration

This plugin is zero-config with no Schemastery `Config` keys, custom environment variables, or local storage directories. See [docs/configuration.md](docs/configuration.md) for companion package combinations and gate details.

## Security & Privacy

- **Strictly Read-Only Boundary**: Prohibits writes, approvals/unapprovals, deletions, master-data edits, automated transfers/payments, tax filings, and invoice issuance/credit notes; halts immediately on write intent.
- **Zero Credential Handling**: Never reads, stores, or forwards passwords, OTPs, UKeys, CAPTCHAs, or API keys; CUA runs read-only only after manual login.
- **Zero Network & Data Minimization**: Adds no connector engine, local database, outbound network calls, or model calls; raw statements and invoice details stay out of model context, logs, and screenshots.

## Documentation & License

- Chinese Market Brief: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- English Market Brief: [docs/MARKET-en.md](docs/MARKET-en.md)
- Screenshot Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Configuration & Ecosystem: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- License: Apache-2.0, see [LICENSE](LICENSE)
