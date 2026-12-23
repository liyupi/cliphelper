# 常见问题（FAQ）

### 1. `liyupi/cliphelper` 是桌面端完整源码，还是开源生态工具包？

`liyupi/cliphelper` 是 **剪切助手 2.0（ClipHelper）的 MIT 协议开源配套生态仓库**，包含：
- `@cliphelper/mcp-server` — 连接 Claude Code / Cursor / Codex / Windsurf / DeepSeek Harness / Antigravity 的独立本地 MCP Server。
- `skills/` — 3 套遵循开放 `SKILL.md` 标准的 AI Agent Skills（`cliphelper-mcp`、`ai-text-hygiene`、`clipboard-workflow-architect`）。
- `@cliphelper/ai-text-cleaner` — 零依赖 AI 隐形水印清理、URL 去追踪与密钥脱敏库及 CLI。
- `templates/` — 社区共建的智能看板规则、动态代码/办公片段与文本净化流水线。
- 中英双语技术文档与自动化索引脚本。

剪切助手 2.0 桌面端核心本地功能免费使用，支持 macOS / Windows / Linux，前往 [jianqiezhushou.com](https://jianqiezhushou.com?utm_source=github&utm_medium=docs_zh&utm_campaign=cliphelper) 下载。

### 2. 不安装剪切助手桌面端，也能单独用 `@cliphelper/ai-text-cleaner` 吗？

**完全可以。** 它是 100% 独立、零运行时依赖、MIT 开源的库和命令行工具，你可以直接配合 `pbpaste` / `xclip` / `wl-paste` / PowerShell 管道使用，或在任意 Node.js / 前端项目中 import 调用。

### 3. `@cliphelper/mcp-server` 会把我的剪贴板上传到剪切助手服务器吗？

**不会。** 它完全运行在你本机，通过 stdio 与本地 AI 工具通信，以严格只读模式（`readOnly: true`）读取本地 SQLite，不发起任何网络请求，并自动跳过所有锁定看板、脱敏敏感密钥。

### 4. 为什么 `@cliphelper/mcp-server` 要求 Node.js 22？

Node.js 22.5+ 内置了官方 `node:sqlite` 模块（`DatabaseSync`），因此无需安装 `better-sqlite3` 或配置 `node-gyp` / C++ 编译环境，克隆仓库后**无需 `npm install` 即可直接运行**。如需在旧环境调试，也内置了纯 JS JSON 存储适配器。

### 5. 为什么需要清理 AI 隐形水印？

从 ChatGPT、Claude 等大模型界面复制出的文本常携带不可见或非标准 Unicode 字符——最常见的是 **窄不换行空格（`U+202F`）**、**零宽空格（`U+200B`）**、**BOM（`U+FEFF`）**、中文/英文弯引号与长破折号（`—`）。粘贴到代码、YAML、SQL、终端命令或排版工具时容易引发解析失败或匹配异常。`detectAnomalies()` 会精确定位每个码位与偏移量，让你可审计地一键净化。

### 6. 旧版剪切助手 v1（`~/.clipboard/db.sqlite`）的数据能兼容吗？

完全兼容！剪切助手 2.0 首次启动会自动迁移 v1 数据库；`@cliphelper/mcp-server` 同样支持自动识别旧版 `post` / `post_group` 表结构。

### 7. 有免安装的网页版小工具吗？

我们提供了 **7 款 100% 浏览器本地运行的免费开发者工具**（零上传、断网可用），可直接访问 [jianqiezhushou.com/tools](https://jianqiezhushou.com/tools?utm_source=github&utm_medium=docs_zh&utm_campaign=cliphelper) 体验。
