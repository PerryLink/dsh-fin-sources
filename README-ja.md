<div align="center">

# dsh-fin-sources

**DSH 0.4.x 向け財務データソース読取専用取込・CUA SOP 統制プラグイン**

DSH 0.4.x · v0.1.6 · Skill-Only · 設定不要

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · **日本語** · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-fin-sources`（Cordis ID：`perrylink-fin-sources`）は、銀行明細・ERP・電子請求書・Zotero 文献の読取専用取込優先順位（「公式エクスポート / API → ローカル承認済みファイル → 人手承認 CUA SOP」）を統制する軽量 skill-only プラグインです。`finance-sources` スキルと `/finance-sources` コマンドを登録し、前提ツール不足時は明確に「未実行」と報告します。

## 主な機能

- **3 段階の読取専用優先順位**：「公式エクスポート / API → ローカル承認ファイル → CUA SOP」の順を徹底し、不要な画面自動化を回避します。
- **横断ソース棚卸し**：銀行明細、ERP（`dsh-kingdee`）、電子請求書（`dsh-einvoice`）、Zotero 文献（`dsh-zotero-bridge`）の形式・承認状態・証拠ハッシュ・欠落を一覧化します。
- **厳格な CUA SOP ゲート**：エクスポート不可時のみ人手ログインと G0–G3 承認を経た読取専用 CUA を許可します。
- **明示的な未実行報告**：前提プラグイン未導入時は「未実行」と明示し、成功と誤認させません。

## エントリポイント

| 種別 | 名称 | 説明 |
| --- | --- | --- |
| Skill | `finance-sources` | 銀行・ERP・請求書・Zotero の読取専用取込順位と CUA SOP 承認境界を規定します。 |
| Command | `/finance-sources` | 対象期間のソース棚卸し、証拠ハッシュ記録、欠落チェックを開始します。 |

## インストール

動作要件：DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`、Node.js `^24.22.3 || >=26.13.1`（純 ESM、ランタイム依存なし）。

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

必要に応じて `dsh-finops-suite`、`dsh-cua-industry-sop`、`dsh-finclose-workbench` と連携でき、同梱の合成サンプル `samples/bank.csv` で動作を確認できます。

## 設定

本プラグインは設定不要（ゼロコンフィグ）です。Schemastery `Config` 項目、独自環境変数、ローカル永続ストレージはありません。詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティとプライバシー

- **厳格な読取専用境界**：DB 書込、承認/解除、マスタ変更、自動送金/決済、税務申告、請求書発行・赤伝処理を禁止し、書込意図を検知したら即停止します。
- **認証情報非接触**：パスワード、OTP、UKey、CAPTCHA、API キーを一切扱いません。
- **外部通信なし・データ最小化**：本パッケージ自体はストレージ・ネットワーク・モデル呼出を行わず、生明細をログやスクリーンショットに残しません。

## ドキュメントとライセンス

- 中国語マーケット概要：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- 英語マーケット概要：[docs/MARKET-en.md](docs/MARKET-en.md)
- スクリーンショット計画：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 設定詳細・エコシステム：[docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- ライセンス：Apache-2.0（[LICENSE](LICENSE) 参照）
