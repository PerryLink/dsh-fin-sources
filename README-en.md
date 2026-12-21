# dsh-fin-sources

A finance source / connector + CUA SOP **skill-only plugin** for DeepSeek Harness. It registers one `finance-sources` skill and the `/finance-sources` command. The skill defines how to connect read-only to bank, ERP, invoice and literature sources, preferring official exports and using a human-approved CUA SOP only when export is impossible. It adds no connector engine, tools, storage, network access or model calls.

> **Unofficial plugin**: community-maintained, not affiliated with or endorsed by DeepSeek; not reviewed, certified or security-audited by DeepSeek.
> 中文: [README.md](README.md)

Last verified: 2026-12-19 · DeepSeek Harness `0.3.0-rc.4` (`dsh --version`) · Node `v24.22.3`.

## Install (npm)

Version 0.1.3 is available on npm:

```sh
dsh plugin --profile <name> add dsh-fin-sources@0.1.3
```

`<name>` is the profile you use (for example `web` or `tui`). Alternatively, download `dsh-fin-sources-0.1.2.tgz` from the [latest Release](https://github.com/PerryLink/dsh-fin-sources/releases/latest) and install it offline:

```sh
dsh plugin --profile <name> add ./dsh-fin-sources-0.1.2.tgz
```

Install the prerequisite tool packages you need. The skill loads without them, but it reports “not run” instead of pretending a tool exists:

```sh
dsh plugin --profile <name> add dsh-finops-suite
dsh plugin --profile <name> add dsh-cua-industry-sop
```

Optional: `dsh-kingdee` (use read-only query/export tools only), `dsh-zotero-bridge` (read-only), `dsh-einvoice` (already included in `dsh-finops-suite`).

## 3–5 minute quick start

1. Install this package; if you need to import real bank, invoice or ERP data, install the prerequisite packages above.
2. Start the profile (for example `dsh web`) and open a new session under the **Standard** preset.
3. Type `/finance-sources import November 2026 bank statement` or simply ask the assistant to use the finance-sources skill.
4. Expected behavior: confirm sources, authorization, period and read-only role first; follow “official export/API → local file → CUA SOP”; CUA requires human login and G0–G3 approval; never enter passwords/OTP/UKey; never write to a ledger, approve, pay or file taxes.
5. `samples/bank.csv` demonstrates the input shape for bank statements. Without the prerequisite tools, the skill should say “not run” rather than claim success.
6. The `/finance-sources` command only steers a user message to the assistant; the skill then guides existing tools. The command itself reads or modifies no data.

See [samples/README.md](samples/README.md) for synthetic samples and acceptance steps.

## What it does

- Defines the priority order: official export/API → local files → CUA SOP.
- Gives read-only connection steps for banks, ERP, e-invoices and Zotero.
- Constrains CUA SOP: human login, human approval, read-only actions, evidence trail.
- Lists data sources, formats, read-only/approval status, evidence hashes and gaps.

## Security, permissions and data

- **Skill-only**: registers one skill and one command; adds no tools, storage, background jobs, network requests or model calls.
- **Permissions**: uses only tools already installed in the host; bank/ERP/invoice/literature work is read-only, and the skill stops when an action would write.
- **Credentials**: never reads, stores or transmits passwords, OTPs, UKeys, verification codes or API keys; credentials stay with the host/connector.
- **Data**: the package itself sends no data anywhere; the scope of any real tool is set by the prerequisite package and your authorization. Raw statements, invoices and line items never go to the model, logs or screenshots.
- **Telemetry**: none. No analytics, crash reporting or external endpoints.

## Boundaries

- No ledger writes, approvals/un-approvals, deletions or master-data changes.
- No automatic transfers, payments, payroll disbursements or fee payments; no tax filing, invoicing/credit notes or declarations.
- No bank-card passwords, OTPs, UKeys or verification codes; CUA is limited to read-only actions after human login.
- Raw statements/invoices/line items are not sent to the model, logs or screenshots; only necessary fields, redacted summaries or tool parameters are used.
- If there is no safe read-only path, stop and report instead of bypassing restrictions.

## Compatibility and verification

- `engines.node`: `^22.19.0 || >=24.0.0`; `engines.dsh`: covers `0.2.x` through `<0.4.0-0`. Verified with DeepSeek Harness `0.3.0-rc.4` and Node `v24.22.3`; as of 2026-12-19 `0.3.0` final had not been released, so no claim is made for `0.3.0` final.
- 2026-12-19: `npm test` **11/11 passed** (skill loading, frontmatter edges, command registration/fallback, package metadata).
- 2026-12-19: installed this package's tarball into a temporary `DSH_HOME` profile and confirmed its plugin row in `--dump-config`; all five workbench packages install this way.
- No live read-only validation against a real bank/ERP/invoice system; everything in `samples/` is synthetic, not customer data.

## License

Apache-2.0
