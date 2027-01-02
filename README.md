<div align="center">

# dsh-fin-sources

**面向 DSH 0.4.x 的财务数据源只读接入与 CUA SOP 规范插件**

DSH 0.4.x · v0.1.7 · Skill-Only · 零配置

**简体中文** · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-fin-sources`（Cordis ID：`perrylink-fin-sources`）是轻量级 skill-only 财务数据源规范层，向 DSH 注册 `finance-sources` 技能与 `/finance-sources` 命令，统一银行流水、ERP、电子发票与 Zotero 文献的只读接入优先级（「官方导出 / API → 本地授权文件 → 人工审批 CUA SOP」）、证据哈希与缺口盘点，缺少前置工具时明确标注「未运行」。

## 核心能力

- **三级只读接入优先级**：固定遵循「官方导出 / API → 本地授权文件 → CUA SOP」顺序，优先使用既有官方导出数据，避免不必要的屏幕自动化。
- **跨数据源统一清单**：覆盖银行流水、ERP（如 `dsh-kingdee` 只读查询/导出）、电子发票（`dsh-einvoice`）与 Zotero 文献（`dsh-zotero-bridge` 只读），统一输出数据源、格式、审批状态、证据哈希与缺口。
- **CUA SOP 强门控约束**：仅在无法导出时启用 CUA SOP，强制要求人工完成登录、通过 G0–G3 审批、只读执行并保留证据。
- **显式降级反馈**：未安装对应前置工具（如 `dsh-finops-suite`、`dsh-cua-industry-sop`）时明确报告「未运行」，绝不误报导入成功。

## 入口一览

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Skill | `finance-sources` | 约束银行、ERP、电子发票与 Zotero 文献数据的只读接入优先级与 CUA SOP 审批边界。 |
| Command | `/finance-sources` | 触发 `finance-sources` 技能执行期间数据源盘点、证据哈希记录与缺口核查。 |

## 安装

环境要求：DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`，Node.js `^24.22.3 || >=26.13.1`（纯 ESM，零运行时依赖）。

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

按需配合 `dsh-finops-suite`、`dsh-cua-industry-sop`、`dsh-finclose-workbench` 等前置或协同插件使用，亦可用仓库自带合成样例 `samples/bank.csv` 验证流程。

## 配置说明

本插件采用零配置设计，不暴露 Schemastery `Config` 配置项，也不使用独立环境变量或本地持久化目录。前置与可选插件组合规则详见 [docs/configuration.md](docs/configuration.md)。

## 安全与隐私边界

- **严格只读业务边界**：严禁写库、审核/反审核、删除、修改主数据、自动转账/支付/代发/缴费，以及报税、开票或红冲申报；检测到写操作语义时立即停止并报告。
- **零凭据接触**：不读取、保存或传递银行卡密码、OTP、UKey、验证码或 API key；CUA 仅在人工登录后按审批执行只读操作。
- **零外联与数据最小化**：插件自身不新增连接器引擎、本地存储、网络请求或模型调用；原始流水与发票明细不进入模型上下文、日志或截图。

## 文档与许可证

- 中文市场说明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- English Market Brief: [docs/MARKET-en.md](docs/MARKET-en.md)
- 截图分镜与采集规划：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 详细配置与家族生态：[docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- 许可证：Apache-2.0，见 [LICENSE](LICENSE)
