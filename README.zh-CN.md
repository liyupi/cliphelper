<p align="center">
  <a href="https://jianqiezhushou.com/?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=hero">
    <img src="./assets/hero-zh.png" alt="ClipHelper 剪切助手 2.0 — 跨平台剪贴板效率工具、离线 OCR、AI 文本净化器、本地 MCP Server 与 Agent Skills" width="100%" />
  </a>
</p>

<h1 align="center">ClipHelper（剪切助手 2.0）— 跨平台剪贴板效率工具、本地 MCP Server、AI 水印净化器与 Agent Skills</h1>

<p align="center">
  <b>基于 Rust + Tauri v2 全新重构的跨平台剪贴板效率工具（macOS / Windows / Linux），配套零依赖 MIT 开源 AI 生态工具集，支持一键接入 Claude Code、Cursor、Codex、Windsurf、DeepSeek Harness 与 Antigravity。</b><br>
  悬浮画廊与五向停靠 · 离线截图 OCR 识字 · 76 项文本清洗 · 局域网 / WebDAV / 手机网页端加密同步 · 敏感密钥自动脱敏。
</p>

<p align="center">
  <a href="https://jianqiezhushou.com/?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=badge-site"><img src="https://img.shields.io/badge/🌐_官方网站-jianqiezhushou.com-635BFF?style=for-the-badge" alt="官方网站" /></a>
  <a href="https://jianqiezhushou.com/#download?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=badge-dl"><img src="https://img.shields.io/badge/⬇️_免费下载-Mac_%7C_Win_%7C_Linux-0F172A?style=for-the-badge" alt="下载桌面端" /></a>
  <a href="https://jianqiezhushou.com/tools?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=badge-tools"><img src="https://img.shields.io/badge/🛠️_7_款免费在线工具-纯本地零上传-10B981?style=for-the-badge" alt="7 款免费在线工具" /></a>
  <a href="https://github.com/liyupi/cliphelper"><img src="https://img.shields.io/github/stars/liyupi/cliphelper?style=for-the-badge&logo=github&color=F59E0B" alt="GitHub Stars" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-6366F1?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/node-%3E%3D22.5-34D399?style=flat-square&logo=node.js&logoColor=white" alt="Node 22+" />
  <img src="https://img.shields.io/badge/%E8%BF%90%E8%A1%8C%E6%97%B6%E4%BE%9D%E8%B5%96-0-38BDF8?style=flat-square" alt="零运行时依赖" />
  <img src="https://img.shields.io/badge/Agent_Skills-3_%E5%A5%97%E5%BC%80%E7%AE%B1%E5%8D%B3%E7%94%A8-A78BFA?style=flat-square" alt="3 套 AI Agent Skills" />
  <img src="https://img.shields.io/badge/MCP-%E5%8F%AA%E8%AF%BB%E9%9A%94%E7%A6%BB_%2B_%E8%87%AA%E5%8A%A8%E8%84%B1%E6%95%8F-EC4899?style=flat-square" alt="本地 MCP Server" />
</p>

<p align="center">
  <a href="./README.md"><b>English</b></a> &nbsp;·&nbsp;
  <strong>简体中文</strong> &nbsp;·&nbsp;
  <a href="#产品实拍演示">产品实拍演示</a> &nbsp;·&nbsp;
  <a href="#1-本地-mcp-servercliphelpermcp-server">本地 MCP</a> &nbsp;·&nbsp;
  <a href="#2-ai-agent-skillsskills">3 套 Agent Skills</a> &nbsp;·&nbsp;
  <a href="#3-ai-隐形水印与文本净化器cliphelperai-text-cleaner">AI 水印净化</a> &nbsp;·&nbsp;
  <a href="https://jianqiezhushou.com/cloud?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper">手机网页云剪贴板</a>
</p>

---

**`liyupi/cliphelper`** 是 **[剪切助手 2.0（ClipHelper）](https://jianqiezhushou.com/?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)** 的 MIT 开源配套生态仓库。剪切助手 2.0 采用 Rust 与 Tauri v2 打造，安装包仅约 18 MB，支持 macOS、Windows 和 Linux 三大桌面系统以及任意手机浏览器端查看，会自动记住你复制过的一切内容，让你按下快捷键就能立刻找到并完成粘贴。

本仓库中的所有开源工具均保持零第三方运行时依赖。只要你的电脑安装了 Node.js 22 及以上版本，克隆仓库后无需执行 `npm install`，就能直接运行里面的每一个组件，既可以独立使用，也能与剪切助手 2.0 桌面端自然配合：

- [`@cliphelper/mcp-server`](./packages/mcp-server/) 是运行在本机的 Model Context Protocol（MCP）服务，能够把你的剪贴板历史、截图 OCR 识别文字和智能分组安全接入 Claude Code、Cursor、Codex、Windsurf、DeepSeek Harness 以及 Antigravity。它采用只读模式访问 SQLite，在查询层直接隔离私密保险箱，并自动脱敏各类 API Key、私钥和 JWT。
- [`skills/`](./skills/README.md) 提供了三套遵循开放 `SKILL.md` 标准的 AI Agent Skills，覆盖本地剪贴板 MCP 检索、AI 隐形水印净化以及智能分组模板生成，支持通过 `npx skills add liyupi/cliphelper` 一行命令安装。
- [`@cliphelper/ai-text-cleaner`](./packages/ai-text-cleaner/) 是一套独立的命令行工具与 ESM/TypeScript 函数库，专门用于检出和清理大模型输出中常见的隐形 Unicode 水印（`U+200B`、`U+202F`、`U+FEFF`）、双向字符攻击控制符、弯引号和 45 种以上 URL 追踪参数，并支持敏感密钥脱敏。
- [`templates/`](./templates/) 汇集了面向开发者、设计师、AI 提示词工程师与中英双语办公人群的精选智能分组规则与动态片段包，支持 `{{date}}`、`{{time}}`、`{{uuid}}`、`{{clipboard}}` 和 `{{input:Label}}` 等动态变量。

---

## 产品实拍演示

> 剪切助手 2.0 会自动识别文字、截图、链接、多语种高亮代码、HEX/OKLCH 色卡、文件与动态模板，并自动读取系统真实应用图标，配合快捷键即可秒搜秒贴。

<table>
<tr>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/#download?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=gallery-shelf"><img src="./assets/screenshots/shelf-dark.png" width="100%" alt="剪切助手 2.0 底部悬浮画廊深色模式实拍" /></a><br>
<b>悬浮视觉画廊与 8 大富媒体卡片</b><br>
<sub>自动识别来源应用真实图标，支持多语言代码高亮、色值对比度与 AI 隐形水印一键清理提示。</sub>
</td>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/tools/image-to-text?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=gallery-ocr"><img src="./assets/screenshots/quicklook-ocr.png" width="100%" alt="剪切助手 2.0 空格速览与离线截图 OCR 识字" /></a><br>
<b>空格速览、离线截图 OCR 与 AI 快捷动作</b><br>
<sub>选中截图按空格即可高清放大并离线提取中英文文字，同时支持一键翻译、总结、解释报错与提取表格。</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/docs/shortcuts-and-paste-stack?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=gallery-filter"><img src="./assets/screenshots/search-filter.png" width="100%" alt="剪切助手 2.0 零遮挡搜索筛选面板" /></a><br>
<b>毫秒级搜索、零遮挡筛选与顺序粘贴队列</b><br>
<sub>按内容类型、时间范围（含近 30 天）与来源软件秒速筛选，顺序粘贴队列支持逐格自动补发 Tab 或回车。</sub>
</td>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/cloud?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=gallery-sync"><img src="./assets/screenshots/sync-and-mcp.png" width="100%" alt="剪切助手 2.0 跨系统同步中心、手机云剪贴板与本地 MCP" /></a><br>
<b>局域网直连、iCloud、WebDAV、手机云剪贴板与本地 MCP</b><br>
<sub>支持多种端到端加密同步方案，微信或手机浏览器扫码直达 <code>/cloud</code> 实时互传，底部一键开启本地 AI MCP。</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/docs/security-and-encryption?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=gallery-privacy"><img src="./assets/screenshots/privacy-vault.png" width="100%" alt="剪切助手 2.0 自动跳过密码软件与本地私密保险箱" /></a><br>
<b>自动跳过密码软件、会议安全模糊与本地保险箱</b><br>
<sub>自动忽略 1Password、Bitwarden、KeePassXC 等密码工具，录屏或共享屏幕时自动模糊正文，保险箱配有 24 位恢复密钥。</sub>
</td>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/#download?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=gallery-light"><img src="./assets/screenshots/shelf-light.png" width="100%" alt="剪切助手 2.0 悬浮画廊浅色模式实拍" /></a><br>
<b>清透浅色主题与五向窗口停靠形态</b><br>
<sub>支持底部画廊、顶部画廊、左右侧边抽屉与光标 1–9 极速列表五种形态随时切换，适配多显示器办公。</sub>
</td>
</tr>
</table>

---

## 整体工作原理

下面的架构图展示了剪切助手 2.0 桌面端、本地 SQLite 数据库、MCP 服务、文本净化引擎和 AI 编程客户端之间的数据流向。整个检索与脱敏链路全部在你的本机完成，不会经过任何第三方中转服务器。

```mermaid
flowchart LR
  subgraph OS["本机环境（100% 本地运行）"]
    App["剪切助手 2.0 桌面端\n(Rust + Tauri v2 · macOS / Win / Linux)"]
    DB[("本地 SQLite 数据库\nclip_items + pinboards\n(锁定保险箱物理隔离)")]
    App -->|写入剪贴历史、OCR 与智能分组| DB
    MCP["@cliphelper/mcp-server\n(Node 22 内置 node:sqlite\n严格只读模式)"]
    Cleaner["@cliphelper/ai-text-cleaner\n(水印净化 + 密钥脱敏)"]
    DB -->|只读检索\nSQL 层跳过锁定分组| MCP
    MCP -->|每条内容自动脱敏| Cleaner
  end

  subgraph Clients["AI 编程客户端 (MCP + SKILL.md)"]
    Claude["Claude Code"]
    Cursor["Cursor"]
    Codex["Codex CLI"]
    Windsurf["Windsurf"]
    DeepSeek["DeepSeek Harness"]
    Antigravity["Antigravity"]
  end

  Cleaner -->|安全脱敏结果| Clients
  Skills["skills/（3 套 Agent Skills）"] -.->|工作流与安全规范| Clients
  App -.->|可选端到端 AES-256-GCM 加密| Sync["局域网 P2P / WebDAV / 手机 /cloud"]
```

---

## 1. 本地 MCP Server（`@cliphelper/mcp-server`）

写代码时，我们经常刚在终端复制了一段报错堆栈，或者截了一张包含报错信息的图片，接着又要切回窗口粘贴给 AI。接入 `@cliphelper/mcp-server` 后，Claude Code、Cursor、Codex、Windsurf、DeepSeek Harness 和 Antigravity 可以按需直接检索你刚复制的内容和未锁定分组，同时确保私密保险箱与 `.env` 中的密钥绝不会外泄。

### 提供的 MCP 工具

| 工具名称 | 功能说明 | 内置安全防线 |
| --- | --- | --- |
| `search_clipboard` | 按关键词、内容类型（`code` / `link` / `color` / `text`）、截图 OCR 文字或分组名称检索 | SQL 层排除 `is_locked=1`、`is_sensitive=1` 与 `is_secret=1`，结果自动脱敏 |
| `get_recent_clips` | 获取最近 `N` 条剪贴记录 | 只读打开 SQLite，自动屏蔽 OpenAI、AWS、Stripe、GitHub、JWT 和 PEM 私钥 |
| `list_pinboards` | 列出所有未锁定分组及其可访问条目数量 | 锁定分组与已删除分组永不返回 |
| `clean_ai_text` | 清理 AI 隐形水印、双向控制符、智能引号与 45 种以上 URL 追踪参数 | 纯本地确定性转换 |
| `redact_secrets` | 对任意文本执行密钥扫描与脱敏 | 零外网请求，全部正则规则开源可审计 |

### 30 秒快速接入

先将仓库克隆到本地，Node.js 22 及以上环境无需安装任何第三方依赖包。

```bash
git clone https://github.com/liyupi/cliphelper.git
```

如果你使用 Cursor，可以把下面的配置添加到 `~/.cursor/mcp.json` 或项目根目录的 `.cursor/mcp.json` 中。

```json
{
  "mcpServers": {
    "cliphelper": {
      "command": "node",
      "args": [
        "--no-warnings=ExperimentalWarning",
        "/你的绝对路径/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
      ]
    }
  }
}
```

如果你使用 Claude Code，直接执行下面这条命令即可完成注册。

```bash
claude mcp add cliphelper -- \
  node --no-warnings=ExperimentalWarning \
  /你的绝对路径/cliphelper/packages/mcp-server/bin/mcp-server.mjs
```

如需查看 Codex CLI、Windsurf、DeepSeek Harness、Antigravity 的完整配置、自定义 `CLIPHELPER_DB_PATH` 变量或旧版 v1 数据库兼容方法，欢迎查阅 [MCP 接入指南](./docs/zh/mcp-setup.md) 和 [`skills/cliphelper-mcp/references/client-configs.md`](./skills/cliphelper-mcp/references/client-configs.md)。

---

## 2. AI Agent Skills（`skills/`）

我们按照开放 Agent Skills 标准编写了三套完整的 `SKILL.md` 技能，执行下面这一行命令就能一键安装到 Claude Code、Cursor、Codex、Windsurf、DeepSeek Harness 和 Antigravity。

```bash
# 一行命令安装全部 3 套技能
npx skills add liyupi/cliphelper
```

如果只需要其中的某一套技能，也可以按名称单独安装。

```bash
npx skills add liyupi/cliphelper --skill cliphelper-mcp
npx skills add liyupi/cliphelper --skill ai-text-hygiene
npx skills add liyupi/cliphelper --skill clipboard-workflow-architect
```

| 技能名称 | 核心能力 | 配套参考文档 |
| --- | --- | --- |
| [`cliphelper-mcp`](./skills/cliphelper-mcp/SKILL.md) | 指导 AI 代理通过 `@cliphelper/mcp-server` 检索近期报错、代码片段、截图 OCR 文字和常用模板，并严格遵守密钥脱敏与保险箱隔离边界 | [`client-configs.md`](./skills/cliphelper-mcp/references/client-configs.md) |
| [`ai-text-hygiene`](./skills/ai-text-hygiene/SKILL.md) | 指导 AI 代理执行「审计 → 净化 → 复验」三步流程，排查并清理隐形 Unicode 水印、双向欺骗控制符、弯引号和 45 种以上 URL 追踪参数 | [`unicode-table.md`](./skills/ai-text-hygiene/references/unicode-table.md) |
| [`clipboard-workflow-architect`](./skills/clipboard-workflow-architect/SKILL.md) | 让 AI 代理读取你当前的代码仓库与技术栈，自动生成符合 `templates/schema.json` 规范的智能分组正则规则与动态片段包 | [`templates/schema.json`](./templates/schema.json) |

---

## 3. AI 隐形水印与文本净化器（`@cliphelper/ai-text-cleaner`）

日常从大模型网页端复制文本时，内容里常常夹带着窄不换行空格（`U+202F`）、零宽空格（`U+200B`）、BOM（`U+FEFF`）以及英文弯引号和长短破折号。`@cliphelper/ai-text-cleaner` 既可以放进命令行管道随手调用，也可以作为轻量函数库集成进你的脚本或前端项目。

```bash
# 通过管道一键清理 AI 水印、排版符号与 45 种以上 URL 追踪参数（macOS 示例）
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --clean --strip-urls | pbcopy

# 输出 JSON 诊断报告，精确定位隐藏码位偏移量与泄露密钥
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --inspect

# 仅执行密钥脱敏（覆盖 OpenAI / Anthropic / AWS / Stripe / GitHub / Slack / JWT / PEM）
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --redact | pbcopy
```

---

## 4. 精选智能分组规则与动态片段包（`templates/`）

你可以直接在剪切助手 2.0 中导入以下四套社区模板包，也可以借助 `clipboard-workflow-architect` 技能按自己的项目技术栈生成专属规则。

| 模板包 | 智能分组自动归类规则 | 动态片段模板 | 自动化流水线 |
| --- | --- | --- | --- |
| [`templates/developers.json`](./templates/developers.json) | 代码片段、净链 URL、JSON、错误堆栈 | Git 分支清理、规范 Commit、Docker、PostgreSQL 慢查询、SemVer 正则、cURL | 错误日志脱敏粘贴 |
| [`templates/designers.json`](./templates/designers.json) | HEX、OKLCH/HSL/RGB 色值、Figma 链接、SVG | Tailwind v4 `@theme`、流体 `clamp()`、无障碍 Focus Ring、设计交付清单 | Figma 文案净化 |
| [`templates/ai-workflows.json`](./templates/ai-workflows.json) | AI 隐形水印自动清理、系统提示词 | 代码审查、根因排障、RFC 技术大纲、技术中英润色、Git Diff 生成 PR | AI 水印一键净化 + 发送前脱敏 |
| [`templates/bilingual-office.json`](./templates/bilingual-office.json) | 线上会议链接（腾讯会议/飞书/Zoom）、税号发票 | 中英文跟进邮件、双语开票抬头、会议纪要、异步周报 | 办公纯文本净化粘贴 |

---

## 客观功能对比

| 对比维度 | **剪切助手 2.0** | **Paste** | **Raycast** | **Ditto** | **Windows Win+V** | **macOS 系统自带** |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| **支持平台** | macOS / Windows / Linux + 手机网页 `/cloud` | macOS / iOS / iPadOS | macOS（Win 测试中） | Windows | Windows | macOS（通用剪贴板） |
| **本地优先 SQLite 历史** | 支持（Rust 原生） | 支持（iCloud 同步） | 支持 | 支持 | 基础历史（约 25 条） | 仅保留最近 1 条 |
| **局域网 P2P + WebDAV 加密同步** | **支持（零知识加密）** | 仅 iCloud | Raycast Cloud | 仅局域网 | 微软账号同步 | iCloud 接力 |
| **本地 MCP Server + 密钥脱敏** | **支持（MIT 开源）** | 否 | 需扩展插件 | 否 | 否 | 否 |
| **AI 隐形水印 & URL 净化** | **支持（MIT 开源）** | 否 | 需扩展插件 | 否 | 否 | 否 |
| **AI Agent Skills（`SKILL.md`）** | **支持（3 套 MIT 技能）** | 否 | 否 | 否 | 否 | 否 |
| **离线截图 OCR 识字** | **支持（中英文）** | 否 | 否 | 否 | 否 | 仅实况文本 |
| **开源情况** | 配套生态 MIT 开源 | 闭源 | 插件生态开源 | 整套开源 (GPL) | 系统自带 | 系统自带 |
| **定价模式** | 核心免费 + 年付或全包终生买断 | 订阅 / Setapp | 免费 + Pro 订阅 | 免费 | 系统免费 | 系统免费 |

---

## 下载剪切助手 2.0 桌面端

| 平台 | 获取方式 |
| --- | --- |
| **macOS**（Apple Silicon 与 Intel 通用版，已完成苹果官方公证） | [前往官网下载 `.dmg`](https://jianqiezhushou.com/#download?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) |
| **Windows**（Windows 10 / 11 64 位） | [前往官网下载 `.exe`](https://jianqiezhushou.com/#download?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) |
| **Linux**（`.AppImage` / `.deb`） | [前往官网下载安装包](https://jianqiezhushou.com/#download?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) |
| **iPhone / Android 手机端** | [打开手机网页云剪贴板 `/cloud`](https://jianqiezhushou.com/cloud?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) |

---

## 7 款免费纯浏览器开发者工具

打开网页就能直接使用，不需要登录，所有处理都在浏览器本地完成，你的文本与图片绝不会上传到服务器：

1. [AI 隐形字符与水印清理](https://jianqiezhushou.com/tools/invisible-character-remover?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) 可以可视化高亮并一键清除 `U+200B`、`U+202F`、`U+FEFF`、双向控制符与弯引号。
2. [跨设备在线剪贴板与二维码快传](https://jianqiezhushou.com/tools/online-clipboard?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) 支持通过扫码或 6 位提取码在电脑与手机之间快速互传加密文本。
3. [文本去格式、PDF 断行修复与 Markdown 转换](https://jianqiezhushou.com/tools/remove-formatting?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) 一键清除富文本样式、修复 PDF 复制换行错乱并转换为干净的 Markdown。
4. [离线图片转文字 OCR（中英文）](https://jianqiezhushou.com/tools/image-to-text?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) 粘贴截图即可在本地 WebAssembly 中提取中英文文字。
5. [JSON / SQL / JWT 工作台与 URL 净链](https://jianqiezhushou.com/tools/json-formatter?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) 支持 JSON 校验美化、SQL 格式化、JWT 离线解码以及 45 种以上链接追踪参数清理。
6. [色值转换器（HEX / RGB / HSL / OKLCH）](https://jianqiezhushou.com/tools/color-converter?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) 自动提取代码中的色板并实时计算 WCAG 无障碍对比度。
7. [正则提取、文本去重与 8 种命名格式转换](https://jianqiezhushou.com/tools/regex-extractor?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) 一键提取邮箱、链接与 IP，支持多行去重和驼峰、下划线等命名风格互转。

---

## 用户交流群与文档导航

欢迎微信扫描下方二维码加入 **剪切助手官方用户交流群**，随时反馈使用问题、交流复制粘贴效率技巧并抢先体验新版本；开通全包终生版的永久会员，进群联系管理员即可加入终身会员专属交流群，并添加作者鱼皮微信直接交流。

<p align="center">
  <img src="./assets/community-group-qr.png" alt="剪切助手官方用户交流群二维码" width="180" />
</p>

- 中文文档包含 [快速开始](./docs/zh/quick-start.md)、[MCP 接入指南](./docs/zh/mcp-setup.md)、[Agent Skills 目录](./skills/README.md)、[局域网与 WebDAV 同步](./docs/zh/lan-webdav-sync.md)、[隐私与加密架构](./docs/zh/privacy-architecture.md)、[常见问题](./docs/zh/faq.md) 以及 [在线文档中心](https://jianqiezhushou.com/docs?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)。
- 英文文档提供对应的 [Quick Start](./docs/en/quick-start.md)、[MCP Setup](./docs/en/mcp-setup.md)、[LAN & WebDAV Sync](./docs/en/lan-webdav-sync.md)、[Privacy & E2EE Architecture](./docs/en/privacy-architecture.md) 与 [FAQ](./docs/en/faq.md)。
- 本地验证方式（Node 22+ 零安装）：运行 `npm test` 即可执行全部单元测试、模板校验与 Skills 规范校验。

## 开源协议

本仓库（`liyupi/cliphelper`）中的全部源码、命令行工具、MCP Server、AI Agent Skills 以及模板包均遵循 **[MIT License](./LICENSE)** 开源协议。
