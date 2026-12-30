# dsh-fin-sources

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README-en.md)

面向 DeepSeek Harness（DSH）的财务数据源接入与 CUA SOP 规范插件（skill-only），注册 `finance-sources` 技能与 `/finance-sources` 命令，约束银行、ERP、电子发票与 Zotero 文献数据的只读接入优先级与人工审批边界。


### 装完后第一句试试

> 运行 `/finance-sources 导入 2026-11 银行流水`，按只读优先级盘点数据源、证据哈希与缺失前置工具。

## 简介

`dsh-fin-sources` 是轻量级 skill-only 插件，用于统一财务工作流中的数据源接入规范：明确「官方导出 / API → 本地文件 → 人工审批 CUA SOP」三级优先级，列出数据源、格式、只读/审批状态、证据哈希与缺口，并在缺少前置工具时明确报告「未运行」。插件自身不新增连接器引擎、工具、本地存储、网络请求或模型调用。

## 快速上手

1. 在 DSH profile 中安装本插件：

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

2. 按实际需要安装前置执行工具（不安装亦可加载 skill，但缺少工具时会显式报告「未运行」）：

```bash
dsh plugin --profile <name> add dsh-finops-suite
dsh plugin --profile <name> add dsh-cua-industry-sop
```

3. 启动 `dsh web` 或 `dsh tui`，在会话中输入：

```text
/finance-sources 导入 2026-11 银行流水
```

> **使用前注意**：本插件为**纯技能规范层（CLI 安装，Desktop GUI 列表显示 `not-bundle` 属正常现象）**，自身不注册工具；未安装对应前置工具（如 `dsh-finops-suite`）的步骤会自动标注“未运行”。

也可使用仓库自带的合成样例 `samples/bank.csv` 验证输入形态与只读流程。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **三级只读接入优先级**：固定遵循「官方导出 / API → 本地授权文件 → CUA SOP」顺序，避免不必要地触发屏幕自动化。
- **跨数据源统一清单**：覆盖银行流水、ERP（如 `dsh-kingdee` 只读查询/导出）、电子发票（`dsh-einvoice`）与 Zotero 文献（`dsh-zotero-bridge` 只读），统一输出数据源、格式、只读/审批状态、证据哈希与缺口清单。
- **CUA SOP 强门控约束**：无法导出时方启用 CUA SOP，强制要求人工登录、G0–G3 人工审批、只读执行与证据留痕。
- **显式降级反馈**：未安装对应前置工具时明确标注「未运行」，绝不将未执行步骤误报为导入成功。

## 工作原理

安装后，插件向宿主注册 `finance-sources` skill 与 `/finance-sources` 斜杠命令。调用 `/finance-sources` 仅将一条标准化用户消息交给助手，由 `finance-sources` 技能指导宿主中已安装的前置工具按只读规则完成数据接入与核验；命令和技能本身不读取、不修改、不上传任何业务文件。

## 命令、工具与界面

插件注册 1 个技能与 1 个命令，不新增工具或自定义 Web UI：

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Skill | `finance-sources` | 约定银行、ERP、发票与文献数据的只读接入优先级与 CUA SOP 审批边界 |
| Command | `/finance-sources` | 触发 `finance-sources` 技能执行数据源接入与缺口盘点 |

前置/可选插件与详细门控规则见 [docs/configuration.md](docs/configuration.md)。

## 配置

本插件不暴露 Schemastery `Config` 配置项，也不使用独立环境变量或本地存储目录。具体接入前置包组合与说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯只读业务边界**：严禁写库、审核/反审核、删除、修改主数据、自动转账/支付/代发/缴费，以及报税、开票或红冲申报；检测到写操作语义时立即停止并报告。
- **零凭据接触**：不读取、保存或传递银行卡密码、OTP、UKey、验证码或 API key；CUA 仅在人工完成登录后执行只读操作。
- **数据最小化与零遥测**：本包不发起外部网络请求、无遥测统计；原始流水、发票与明细不进入模型上下文、日志或截图，仅传递必要字段、脱敏摘要或工具参数。
- **验证边界**：仓库测试覆盖 skill 加载、frontmatter 边界与命令注册；`samples/` 均为合成样例，未在真实银行或 ERP 生产环境执行现场验证。

## 兼容性

<!-- automd:compat -->
Node `^24.22.3 || >=26.13.1` | DSH `>=0.4.0-rc.1 <0.5.0-0`（兼容 `0.4.1-alpha.1` PTC 默认模式） | License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**727**（2026-12-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-fin-sources)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

纯 ESM 实现，零运行时第三方依赖。

## 扩展与进阶

- **与月结工作台联动**：配合 `dsh-finclose-workbench` 与 `dsh-finops-suite`，先由 `/finance-sources` 锁定期间、来源授权与文件哈希，再进入三表勾稽、银行对账与 AP 三单匹配。
- **按需扩展只读连接器**：根据企业环境选装 `dsh-kingdee`（仅查询/导出工具）或 `dsh-zotero-bridge`（只读）。

## FAQ

**未安装 `dsh-finops-suite` 时能否安装 `dsh-fin-sources`？**
可以。本包不硬依赖前置插件，能够独立加载 `finance-sources` 技能；但在执行具体导入步骤时，缺少对应工具会明确提示「未运行」。

**`/finance-sources` 命令本身会读取我的本地银行流水吗？**
不会。该命令仅将用户意图转交助手，实际文件读取由宿主中已安装且经用户授权的前置工具执行。

**找不到官方导出入口时，插件会自动登录网银抓取数据吗？**
不会。插件严禁自动输入密码、OTP、UKey 或验证码；只有在人工登录并通过 G0–G3 审批后，才允许按 CUA SOP 执行只读操作。

## 生态与互操作

`dsh-fin-sources` 是 PerryLink DSH 财务套件的数据源规范层，与 `dsh-finclose-workbench`、`dsh-finops-suite`、`dsh-cua-industry-sop`、`dsh-fin-statement` 协同工作。完整插件家族列表见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
npm test
# 或
node --test test/*.test.mjs
```

基于 [Apache-2.0](LICENSE) 许可证发布。本插件为社区作品，与 DeepSeek 官方无关。

<!-- automd:footer -->
<!-- /automd:footer -->
