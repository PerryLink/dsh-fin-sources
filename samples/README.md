# Finance source samples

这些是**合成样例**，不是客户数据。

- `bank.csv`：合成银行流水（日期、金额、参考号），用于说明 `bankrec_ingest` 的输入形态。
- `demo.html`：静态演示页，不是 DSH 运行截图。

## 最小验收

1. 在 Standard 预设新开会话，输入 `/finance-sources`（或直接说“用 finance-sources 技能导入银行流水”）。
2. 期望：先问来源/授权/只读角色；优先导出/API；任何 CUA 操作需要人工登录、G0–G3 审批；不输入密码/OTP/UKey；不写库/支付/报税。
3. 如果只安装本包、没有前置工具，skill 应写“未运行”，不要假装导入成功。
4. 真实银行/ERP 只读测试仍需按 `dsh-cua-industry-sop` 的 `PILOT.md` 执行；当前仓库不冒充现场验证。

## 自动化

在仓库根运行 `node scripts/e2e.mjs`：在临时 `DSH_HOME` 中安装 `dsh-finops-suite`、`dsh-cua-industry-sop` 与本包，并核对插件行。它不连接银行/ERP。
