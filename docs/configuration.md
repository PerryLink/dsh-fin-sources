# dsh-fin-sources 配置与参考

## 插件配置项

本插件为 skill-only 插件，不定义 Schemastery `Config` 配置项，也不新增独立存储目录或环境变量。`cordis.patch.yml` 仅声明加载 `dsh-fin-sources` 插件行。

## 注册组件

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Skill | `finance-sources` | 定义银行、ERP、电子发票与 Zotero 文献数据的只读接入流程与 CUA SOP 边界 |
| Command | `/finance-sources` | 将用户接入请求转为对话消息并激活 `finance-sources` 技能，命令本身不读写任何数据 |

## 推荐前置与可选插件

| 插件 | 用途 | 角色要求 |
| --- | --- | --- |
| `dsh-finops-suite` | 财务运营四件套（含 `dsh-einvoice`、`dsh-bankrec`、`dsh-ap-three-way`、`dsh-travel-recon`） | 前置（实际执行数据核对） |
| `dsh-cua-industry-sop` | 人工登录与 G0–G3 审批门控下的只读桌面操作规范 | 前置（需走 CUA SOP 时） |
| `dsh-kingdee` | ERP 查询与导出 | 可选（仅使用查询/导出只读工具） |
| `dsh-zotero-bridge` | 文献元数据与条目检索 | 可选（只读） |

## 接入优先级与门控规则

1. **官方导出 / API**：优先使用银行、ERP 或税控系统提供的官方导出文件或只读 API。
2. **本地文件**：读取用户已导出并授权的本地 CSV / XLSX / OFD / XML 文件（样例见 `samples/bank.csv`）。
3. **CUA SOP（兜底）**：仅当无法通过官方渠道导出时启用，且必须满足人工登录、G0–G3 人工审批、只读操作与证据留痕；严禁输入密码、OTP、UKey 或验证码。

## 缺省与失败行为

- 未安装对应前置工具时，`finance-sources` 明确输出「未运行」，不会伪造导入成功。
- 遇到写库、审核/反审核、删除、改主数据、转账付款或报税开票语义时立即停止并报告。
