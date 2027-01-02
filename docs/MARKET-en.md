# dsh-fin-sources Market Brief (English)

## One-Line Positioning

A skill-only read-only finance data-source governance and CUA SOP boundary layer for DSH 0.4.x covering bank, ERP, e-invoice, and Zotero inputs.

## Problems Solved

- **Fragmented Finance Inputs**: Registers the `finance-sources` skill and `/finance-sources` command to inventory bank statements, ERP exports (`dsh-kingdee`), e-invoices (`dsh-einvoice`), and Zotero references (`dsh-zotero-bridge`) with source, format, approval status, evidence hash, and gap tracking.
- **Uncontrolled Screen Automation**: Enforces the three-tier priority ("Official Export / API → Local Authorized Files → Human-Approved CUA SOP"), allowing read-only CUA only after manual sign-in and G0–G3 approval.
- **Silent Fallbacks**: Explicitly reports missing prerequisite tools as "not run" instead of fabricating completion.

## Key Capabilities

- **Skill**: `finance-sources` — standardizes read-only intake order, redaction boundaries, and CUA SOP gates.
- **Command**: `/finance-sources` — starts a period-scoped source inventory, evidence hashing, and gap check.
- **Zero-Config & Zero-Dependency**: Pure ESM with no Schemastery config keys, local database, outbound network calls, or model calls.

## Security & Compliance Boundaries

- **Strictly Read-Only**: Prohibits database writes, approvals/unapprovals, master-data edits, automated transfers/payments, tax filings, and invoice issuance/credit notes.
- **Zero Credential Handling**: Never reads, stores, or forwards passwords, OTPs, UKeys, CAPTCHAs, or API keys.
- **Best For**: Pre-close data scoping, source-evidence alignment, and human-approved read-only CUA governance.
