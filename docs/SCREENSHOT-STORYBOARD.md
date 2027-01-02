# dsh-fin-sources 截图分镜与采集规划

> 约定：本仓库仅在 `docs/SCREENSHOT-STORYBOARD.md` 中规划真实 1440×900 脱敏截图方案；在真实 PNG 落盘前，不在 11 语 README 中嵌入占位 `<img>`。

## 采集目录与分辨率

- 临时采集目录：`C:\dshcap\dsh-fin-sources\`
- 统一分辨率：`1440×900`（PNG，脱敏合成样例 `samples/bank.csv`）

## 分镜清单

| 编号 | 文件名建议 | 场景与画面焦点 | 脱敏要求 |
| --- | --- | --- | --- |
| Shot 1 | `01-command-inventory.png` | DSH 会话中执行 `/finance-sources 导入 2026-11 银行流水`，展示三级优先级判定与数据源/哈希/缺口清单 | 仅使用 `samples/bank.csv` 合成流水，无真实账号或户名 |
| Shot 2 | `02-missing-prereq-explicit.png` | 未安装前置连接器时，界面明确标注「未运行」与所需前置包建议，体现诚实降级边界 | 隐藏本机用户名与绝对路径前缀 |
| Shot 3 | `03-cua-sop-gate.png` | 无法导出时触发 CUA SOP 门控提示，展示人工登录要求与 G0–G3 审批检查表 | 不出现任何真实网银/ERP URL 或凭据字段 |
