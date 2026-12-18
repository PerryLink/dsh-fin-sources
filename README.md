# dsh-fin-sources

DeepSeek Harness 的**财务数据源 / 连接器 + CUA SOP**（skill-only 插件）。它只注册一个 `finance-sources` skill，约定如何以只读方式接入银行、ERP、发票和文献数据；优先官方导出，不能导出时才用 CUA SOP；不新增连接器引擎、工具、存储、网络或模型调用。

> 社区插件，与 DeepSeek 官方无关。

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

## 安装（GitHub Release，当前可用）

从 [最新 Release](https://github.com/PerryLink/dsh-fin-sources/releases/latest) 下载 `dsh-fin-sources-0.1.1.tgz`，然后：

```sh
dsh plugin --profile <name> add ./dsh-fin-sources-0.1.1.tgz
```

当前 npm 首版尚未发布；GitHub Release 提供可安装 tarball。前置包若也未在 npm，请按各自 README 的 GitHub Release/固定 commit 方式安装。

## 安装与前置

```sh
dsh plugin add dsh-finops-suite
dsh plugin add dsh-cua-industry-sop
dsh plugin add dsh-fin-sources
```

可选：`dsh-kingdee`（第三方只读/写工具，必须只用只读工具）、`dsh-zotero-bridge`（只读）、`dsh-einvoice`（已含在 `dsh-finops-suite`）。

## 它做什么

- 明确“官方导出/API → 本地文件 → CUA SOP”的优先级。
- 给出银行、ERP、电子发票、Zotero 的只读接入步骤。
- 约束 CUA SOP：人工登录、人工审批、只读、证据留痕。
- 列出数据源、格式、只读/审批状态、证据哈希和缺口。

## 边界

- 不写库、不审核/反审核、不删除、不改主数据。
- 不自动转账/支付/代发/缴费；不报税、不开票/红冲、不申报。
- 不输入银行卡密码、OTP、UKey、验证码；CUA 只做人工登录后的只读操作。
- 不把原始流水/发票/明细发给模型、日志或截图；只使用必要字段、脱敏摘要或工具参数。
- 没有导出能力又无法安全只读时，停止并报告，不绕过限制。

## 验证

```sh
npm test
```

2026-12-18：本机 Node `v24.22.3` 下 `npm test` **3/3 通过**；`engines.dsh` 已追加 `>=0.3.0-0 <0.4.0-0`，semver 实测接受 `0.3.0-rc.4`、拒绝 `0.4.0-0`。本包为 skill-only（无宿主运行时/无工具/无存储），未在真实 DSH profile 中验证安装/激活。

## License

Apache-2.0
