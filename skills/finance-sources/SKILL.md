---
name: finance-sources
description: 财务数据源工作台：以只读方式接入银行、ERP、发票和文献数据，优先官方导出，无法导出时才使用人工审批的 CUA SOP。
whenToUse: 用户要接入银行流水、ERP 凭证、电子发票、Zotero/文献，或需要执行只读 CUA SOP 时。
---

# 财务数据源与 CUA SOP

## 定位

这是输入层 skill，不是连接器引擎，也不替代现有工具。它的职责是选对来源、限制权限、留下证据。

## 来源优先级

1. 官方导出/API/本地文件（首选）：CSV、Excel、CAMT、MT940、OFD/XML、ERP 导出。
2. 只读 API/MCP（如已安装且只暴露查询）：只调用查询/导出工具。
3. 客户/用户提供的数据：先确认授权、脱敏和范围。
4. CUA SOP（最后手段）：只在无法导出、且用户明确批准时，由人工登录后的只读画面操作完成。

## 各来源

### 银行/总账

- 首选银行导出与总账 CSV：`bankrec_ingest`、`bankrec_ingest_camt`、`bankrec_ingest_camt054`、`bankrec_ingest_mt940`。
- 只做导入、匹配、余额/未达核对；不发起转账、支付、代发、缴费。
- 不输入银行卡密码、OTP、UKey；需要人工登录时走 CUA SOP。

### ERP（金蝶/用友等）

- 首选 ERP 导出 CSV/Excel；用友等没有只读连接器时只导入。
- 若已安装 `dsh-kingdee`，先确认它实际暴露的工具；**只使用查询/导出类工具**，禁止 save/submit/audit/delete/un-audit 等写操作。
- 不让模型直接持有 ERP 凭据；凭据只由宿主/连接器配置管理。

### 电子发票

- 本地 OFD/XML：`invoice_ingest`、`invoice_parse`、`invoice_dedup`。
- 人工复核/归档：`invoice_review_queue`、`invoice_archive`、`invoice_check`。
- 不开票、不红冲、不申报；不把税局登录凭据交给代理。

### 文献库

- Zotero/文献只读导入；若已安装 `dsh-zotero-bridge`，只调用读取工具。
- 不写入/删除 Zotero 条目；不抓取付费/登录源。

### CUA SOP

- 若已安装 `dsh-cua-industry-sop`，按其 skill 与 SOP 执行；否则停止，不即兴操作。
- 只做只读步骤；每次写操作语义出现时停止。
- 人工登录、人工审批（G0–G3 单次审批）、双副本（原始/脱敏）、哈希、manifest。
- 代理不输入密码、OTP、UKey；不做转账/支付/代发/缴费/报税/开票。

## 输出

- 来源清单：系统、格式、期间、账户/主体、只读或导入方式。
- 权限/审批：谁授权、哪些操作被禁止、是否人工登录。
- 证据：文件/工具输出路径、哈希、manifest、脱敏记录。
- 缺口：无法导出的系统、未安装工具、未运行项。

## 禁止

- 不写库、不审核、不删除、不改主数据；不自动记账/报税/付款。
- 不输入密码/OTP/UKey；不把原始明细发到模型/日志/截图。
- 不绕过权限或导出限制；没有安全只读路径时停止并报告。
