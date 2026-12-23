# 快速开始 — 剪切助手 2.0（ClipHelper）与开源工具集

2 分钟内完成 **剪切助手 2.0（ClipHelper）** 桌面端安装，以及开源 CLI 与本地 MCP Server 的接入。

## 1. 安装剪切助手桌面端

按操作系统选择对应安装方式：

| 平台 | 推荐安装方式 |
| --- | --- |
| **macOS** | [官方通用版 `.dmg`（支持 Apple Silicon 与 Intel，已完成苹果公证）](https://jianqiezhushou.com/#download?utm_source=github&utm_medium=docs_zh&utm_campaign=cliphelper) |
| **Windows** | [官方 Windows 10 / 11 64 位 `.exe`](https://jianqiezhushou.com/#download?utm_source=github&utm_medium=docs_zh&utm_campaign=cliphelper) |
| **Linux** | 前往 [jianqiezhushou.com/#download](https://jianqiezhushou.com/#download?utm_source=github&utm_medium=docs_zh&utm_campaign=cliphelper) 下载官方 `.AppImage` / `.deb` |

> **macOS 首次启动提示**：请在「系统设置 → 隐私与安全性 → 辅助功能」中授予剪切助手权限，以便使用全局快捷键（默认 `Cmd + Shift + V`）一键粘贴到当前活跃窗口。

## 2. 导入精选智能看板与动态片段包

1. 打开 **剪切助手 设置 → 看板与片段 → 导入模板包**。
2. 从本仓库 [`templates/`](../../templates/) 选择任意 JSON 模板包导入：
   - `developers.json` — 自动归类代码、URL、JSON、错误堆栈，内置 Git / Docker / SQL / 正则动态片段。
   - `designers.json` — 自动收集 HEX / OKLCH 色值、Figma 链接与 SVG，内置 Tailwind v4 模板。
   - `ai-workflows.json` — 支持 `{{clipboard}}` 与 `{{input:Topic}}` 的提示词模板 + **AI 隐形水印一键净化**流水线。
   - `bilingual-office.json` — 中英双语邮件、开票抬头、会议纪要与周报模板。

## 3. 直接使用独立开源 CLI（无需 `npm install`）

仅需 **Node.js 18+**（运行 MCP Server 需 Node 22+）：

```bash
git clone https://github.com/liyupi/cliphelper.git
cd cliphelper

# 清理剪贴板中的 AI 隐形水印 + 45+ 种 URL 追踪参数（macOS 示例）
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --clean --strip-urls | pbcopy

# 以 JSON 格式检出隐藏 Unicode 码位与敏感密钥
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --inspect

# 发送给 AI 前自动脱敏 API Key / JWT / AWS 密钥 / PEM 私钥
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --redact | pbcopy
```

## 4. 接入 Claude Code / Cursor / Codex / Windsurf / DeepSeek Harness / Antigravity

参考 [MCP 配置指南](./mcp-setup.md)，将本地剪贴板历史与看板以只读、锁定看板隔离和自动脱敏的方式安全接入你的 AI 编程工具，并可通过一行命令安装 3 套配套 Agent Skills：

```bash
npx skills add liyupi/cliphelper
```

## 延伸阅读

- [Cursor / Claude Code / Codex / Windsurf MCP 接入指南](./mcp-setup.md)
- [零云端局域网（LAN）与 WebDAV 同步指南](./lan-webdav-sync.md)
- [本地优先隐私与端到端加密架构](./privacy-architecture.md)
- [常见问题 FAQ](./faq.md)
