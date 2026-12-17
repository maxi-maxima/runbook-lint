# 更新日志

## 未发布

- 修复 `--strict` 放在路径前面时漏扫目标的问题。严格模式下找不到 Markdown 文件时返回 `2` 并保留已有报告。
- `explain` 无法访问目标路径时会显示扫描错误，避免误报为零条问题。
- 将开发依赖锁文件中的 Vite 更新到 7.3.8，cross-spawn 更新到 7.1.2。
- 拒绝缺少值的 `--max-warnings`，不再静默关闭 warning 预算。
- 保留一直延续到 Markdown runbook 文件末尾的 fenced code block。

## 0.2.0 - 2026-07-01

- 新增 `scan --max-warnings <count>`，支持 CI warning 预算。
- 默认退出码行为保持不变；只有配置 warning 预算时才会按预算失败。
- 刷新 GitHub Actions pin，避免旧运行时弃用提示。

## 0.1.0 - 2026-06-12

- 首个公开版本。
- 加入 Markdown 发现和轻量 runbook 解析。
- 加入十条确定性的 runbook 可执行性规则。
- 加入 Markdown、JSON 和 SARIF 报告。
- 加入 `scan`、`demo` 和 `explain` 命令。
