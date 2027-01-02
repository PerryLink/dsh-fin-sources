<div align="center">

# dsh-fin-sources

**面向 DSH 0.4.x 的財務資料來源唯讀接入與 CUA SOP 規範外掛**

DSH 0.4.x · v0.1.6 · Skill-Only · 零配置

[简体中文](README.md) · [English](README-en.md) · **繁體中文** · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-fin-sources`（Cordis ID：`perrylink-fin-sources`）是輕量級 skill-only 財務資料來源規範層，向 DSH 註冊 `finance-sources` 技能與 `/finance-sources` 指令，統一銀行流水、ERP、電子發票與 Zotero 文獻的唯讀接入優先順序（「官方匯出 / API → 本地授權檔案 → 人工審批 CUA SOP」）、證據雜湊與缺口盤點，缺少前置工具時明確標註「未執行」。

## 核心能力

- **三級唯讀接入優先順序**：固定遵循「官方匯出 / API → 本地授權檔案 → CUA SOP」順序，優先讀取官方匯出資料。
- **跨資料來源統一清單**：涵蓋銀行流水、ERP（如 `dsh-kingdee`）、電子發票（`dsh-einvoice`）與 Zotero 文獻（`dsh-zotero-bridge`），統一輸出資料來源、格式、審批狀態、證據雜湊與缺口。
- **CUA SOP 強門控約束**：僅於無法匯出時啟用 CUA SOP，強制要求人工登入、G0–G3 審批、唯讀執行並保留證據。
- **顯式降級回饋**：未安裝對應前置工具時明確回報「未執行」，絕不誤報匯入成功。

## 入口一覽

| 類型 | 名稱 | 說明 |
| --- | --- | --- |
| Skill | `finance-sources` | 約束銀行、ERP、電子發票與 Zotero 文獻資料的唯讀接入優先順序與 CUA SOP 審批邊界。 |
| Command | `/finance-sources` | 觸發 `finance-sources` 技能執行期間資料來源盤點、證據雜湊記錄與缺口核查。 |

## 安裝

環境需求：DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`，Node.js `^24.22.3 || >=26.13.1`（純 ESM，零執行期依賴）。

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

可按需搭配 `dsh-finops-suite`、`dsh-cua-industry-sop`、`dsh-finclose-workbench` 使用，或以內建合成範例 `samples/bank.csv` 驗證流程。

## 配置說明

本外掛採用零配置設計，不暴露 Schemastery `Config` 設定項，亦不使用獨立環境變數或本地持久化目錄。前置套件組合詳見 [docs/configuration.md](docs/configuration.md)。

## 安全與隱私邊界

- **嚴格唯讀業務邊界**：嚴禁寫庫、審核/反審核、刪除、修改主資料、自動轉帳/付款、報稅、開票或紅沖申報。
- **零憑證接觸**：不讀取、保存或傳遞密碼、OTP、UKey、驗證碼或 API key；CUA 僅在人工登入後執行唯讀操作。
- **零外聯與資料最小化**：外掛本身無獨立儲存、網路請求或模型呼叫；原始明細不進入模型上下文、日誌或截圖。

## 文件與授權

- 簡體中文市場說明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- English Market Brief: [docs/MARKET-en.md](docs/MARKET-en.md)
- 截圖分鏡與擷取規劃：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 詳細設定與家族生態：[docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- 授權條款：Apache-2.0，見 [LICENSE](LICENSE)
