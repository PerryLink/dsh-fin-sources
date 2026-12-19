# dsh-fin-sources

DeepSeek Harness 的**财务数据源 / 连接器 + CUA SOP**（skill-only 插件）。它只注册一个 `finance-sources` skill 和 `/finance-sources` 命令，约定如何以只读方式接入银行、ERP、发票和文献数据；优先官方导出，不能导出时才使用人工审批的 CUA SOP；不新增连接器引擎、工具、存储、网络或模型调用。

> **非官方声明**：社区插件，与 DeepSeek 官方无关，未经官方审核、认证或安全审计。
> English: [README-en.md](README-en.md)

最近一次核验：2026-12-19 · DeepSeek Harness `0.3.0-rc.4`（`dsh --version`）· Node `v24.22.3`。

## 安装（npm）

0.1.2 起可从 npm 安装：

```sh
dsh plugin --profile <name> add dsh-fin-sources@0.1.2
```

`<name>` 是你要使用的 profile（例如 `web` 或 `tui`）。也可以下载 [最新 Release](https://github.com/PerryLink/dsh-fin-sources/releases/latest) 的 `dsh-fin-sources-0.1.2.tgz` 后离线安装：

```sh
dsh plugin --profile <name> add ./dsh-fin-sources-0.1.2.tgz
```

前置工具按需安装；本包不依赖它们即可加载 skill，但没有对应工具时会明确输出“未运行”：

```sh
dsh plugin --profile <name> add dsh-finops-suite
dsh plugin --profile <name> add dsh-cua-industry-sop
```

可选：`dsh-kingdee`（只使用查询/导出类只读工具）、`dsh-zotero-bridge`（只读）、`dsh-einvoice`（已含在 `dsh-finops-suite`）。

## 3–5 分钟快速开始

1. 安装本包；要实际导入银行、发票或 ERP 数据时，再安装上面的前置包。
2. 启动 profile（例如 `dsh web`），在 **Standard** 预设下新开会话。
3. 输入 `/finance-sources 导入 2026-11 银行流水`，或直接说“用 finance-sources 技能接入银行流水”。
4. 期望行为：先确认来源、授权、期间和只读角色；按“官方导出/API → 本地文件 → CUA SOP”的顺序处理；CUA 需要人工登录和 G0–G3 审批；不输入密码/OTP/UKey；不写库、不审核、不付款、不报税。
5. 用 `samples/bank.csv` 可以演示银行流水的输入形态；如果没有安装前置工具，skill 应显示“未运行”，不要当成导入成功。
6. `/finance-sources` 命令只是把一条用户消息交给助手，由 skill 指导现有工具；命令本身不读取、不修改任何数据。

更多合成样例与验收步骤见 [samples/README.md](samples/README.md)。

## 它做什么

- 明确“官方导出/API → 本地文件 → CUA SOP”的优先级。
- 给出银行、ERP、电子发票、Zotero 的只读接入步骤。
- 约束 CUA SOP：人工登录、人工审批、只读、证据留痕。
- 列出数据源、格式、只读/审批状态、证据哈希和缺口。

## 安全、权限与数据

- **skill-only**：只注册 1 个 skill 和 1 个命令；不新增工具、存储、后台任务、网络请求或模型调用。
- **权限**：只使用宿主中已安装的既有工具；银行/ERP/发票/文献操作都以只读为前提，出现写操作语义时停止。
- **凭据**：不读取、保存或传递密码、OTP、UKey、验证码、API key；凭据由宿主/连接器管理。
- **数据**：包本身不向外部发送数据；实际工具的使用范围由对应前置包与用户授权决定；原始流水、发票和明细不进入模型、日志或截图。
- **遥测**：无。没有统计、分析、崩溃上报或外部端点。

## 边界

- 不写库、不审核/反审核、不删除、不改主数据。
- 不自动转账/支付/代发/缴费；不报税、不开票/红冲、不申报。
- 不输入银行卡密码、OTP、UKey、验证码；CUA 只做人工登录后的只读操作。
- 不把原始流水/发票/明细发给模型、日志或截图；只使用必要字段、脱敏摘要或工具参数。
- 没有导出能力又无法安全只读时，停止并报告，不绕过限制。

## 兼容性与验证

- `engines.node`：`^22.19.0 || >=24.0.0`；`engines.dsh`：覆盖 `0.2.x` 到 `<0.4.0-0`。本机使用 DeepSeek Harness `0.3.0-rc.4`、Node `v24.22.3` 核验；截至 2026-12-19 未发布 `0.3.0` 正式版，因此不声称已验证 `0.3.0` final。
- 2026-12-19：`npm test` **11/11 通过**（skill 加载、frontmatter 边界、命令注册与回退、包元数据）。
- 2026-12-19：在临时 `DSH_HOME` 中安装本包 tarball 并核对 `--dump-config` 插件行；五个 workbench 包均可安装。
- 未在真实银行/ERP/发票系统上做只读现场验证；仓库中的 `samples/` 全部是合成样例，不是客户数据。

## License

Apache-2.0
