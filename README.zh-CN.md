<h1 align="center">ClipHelper（剪切助手 2.0）— 跨平台剪贴板效率工具、本地 MCP Server、AI 水印净化器与 Agent Skills</h1>

<p align="center">
  剪切助手会自动记住你复制过的一切内容，让你按下快捷键就能立刻找到并完成粘贴，同时通过端到端加密实现跨设备安全同步。<br>
  桌面端基于 Rust 与 Tauri v2 全新重构，配套零依赖 MIT 开源工具集，助力 Claude Code、Cursor、Codex、Windsurf、DeepSeek Harness 与 Antigravity 安全联动你的剪贴板。
</p>

<p align="center">
  <a href="https://jianqiezhushou.com/?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=badge-site"><img src="https://img.shields.io/badge/%E5%AE%98%E6%96%B9%E7%BD%91%E7%AB%99-jianqiezhushou.com-635BFF?style=for-the-badge" alt="官方网站" /></a>
  <a href="https://jianqiezhushou.com/#download?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=badge-dl"><img src="https://img.shields.io/badge/%E5%85%8D%E8%B4%B9%E4%B8%8B%E8%BD%BD-Mac_%7C_Win_%7C_Linux-0F172A?style=for-the-badge" alt="下载剪切助手 2.0" /></a>
  <a href="https://www.npmjs.com/org/cliphelper"><img src="https://img.shields.io/badge/npm-@cliphelper_v0.1.0-CB3837?style=for-the-badge&logo=npm" alt="npm 官方包" /></a>
  <a href="https://jianqiezhushou.com/tools?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=badge-tools"><img src="https://img.shields.io/badge/7_%E6%AC%BE%E5%9C%A8%E7%BA%BF%E5%B7%A5%E5%85%B7-%E7%BA%AF%E6%9C%AC%E5%9C%B0%E9%9B%B6%E4%B8%8A%E4%BC%A0-10B981?style=for-the-badge" alt="7 款免费在线工具" /></a>
</p>

<p align="center">
  <a href="./README.md"><b>English</b></a> &nbsp;·&nbsp;
  <strong>简体中文</strong> &nbsp;·&nbsp;
  <a href="#认识全新重构的剪切助手-20">产品实拍演示</a> &nbsp;·&nbsp;
  <a href="#把剪贴板安全接入-ai-编程工具本地-mcp">本地 MCP 服务</a> &nbsp;·&nbsp;
  <a href="#一行命令安装-3-套-ai-agent-skills">Agent Skills</a> &nbsp;·&nbsp;
  <a href="#一键净化-ai-隐形水印与追踪链接">AI 水印净化</a> &nbsp;·&nbsp;
  <a href="https://jianqiezhushou.com/cloud?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper">手机网页云剪贴板</a>
</p>

<p align="center">
  <a href="https://jianqiezhushou.com/?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper&utm_content=hero">
    <img src="./assets/hero-zh.png" alt="剪切助手 2.0 跨平台剪贴板效率工具，支持离线 OCR 识字、AI 水印清洗与跨设备加密同步" width="100%" />
  </a>
</p>

## 为什么要做剪切助手 2.0 并开源这套生态工具

日常在电脑上写代码、做设计或者整理资料时，复制和粘贴是最高频的动作，但市面上一直很难找到一款全平台都顺手的剪贴板工具。许多精致的 Mac 剪贴板软件只支持苹果生态并且按年持续订阅，而传统 Windows 工具在界面体验、多设备同步和 AI 协作上又明显落后。与此同时，大家每天从大模型对话里复制代码和文案时，经常会带入肉眼看不见的 Unicode 隐形水印（比如 `U+202F` 和 `U+200B`），或者一不小心就把 `.env` 里的密钥直接粘贴进 AI 聊天框。

为了让跨平台效率与本地隐私安全不再互相妥协，我们用 Rust 和 Tauri v2 从底层彻底重构了 **[剪切助手 2.0（ClipHelper）](https://jianqiezhushou.com/?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)**。新版安装包只有大约 18 MB，全面兼容 macOS、Windows 和 Linux，并且坚持所有剪贴历史默认存在你的本机。

与此同时，我们以 MIT 协议开源了这个配套生态仓库 `liyupi/cliphelper`。仓库里的每一个工具都坚持零第三方运行时依赖，只要你的电脑安装了 Node.js 22，克隆下来不需要执行 `npm install`，就能立刻独立运行，也可以与剪切助手 2.0 桌面端自然配合。它完整包含了本地只读脱敏 MCP Server、3 套开放标准 AI Agent Skills、AI 隐形水印与链接净化工具以及 4 套精选智能分组模板包。

## 认识全新重构的剪切助手 2.0

每当你复制一段文字、一张截图、一个网页链接、一段代码或者一个色值时，剪切助手都会自动识别内容类型，并读取系统里真实的来源软件图标，把每一条历史记录整理成清晰直观的富媒体卡片。按下全局快捷键，底部悬浮画廊就会顺滑弹出，让你一眼找到想要的内容并立刻粘贴回当前窗口。

<p align="center">
  <img src="./assets/screenshots/shelf-dark.png" alt="剪切助手 2.0 底部悬浮画廊深色模式实拍，展示文本、截图 OCR、链接、语法高亮代码和色卡" width="100%" />
</p>

如果你习惯全程把双手留在键盘上，可以随时切换到屏幕中央的光标 1–9 极速列表模式，按一下数字键就能直接完成粘贴。遇到需要提取截图里文字的场景，选中图片卡片按下空格键就能打开高清速览弹窗，软件会在本地离线识别图片中的中英文文字，整个过程不经过任何云端服务器，在弹窗底部还可以直接触发 AI 快捷动作（翻译中英、一键总结、解释代码报错、整理为表格）、打开 76 项纯本地文本变换工坊，或者把多条内容放进顺序粘贴队列，在填写表格时自动按顺序粘贴并补发 Tab 或回车键。

<table>
<tr>
<td width="50%" valign="top">
  <img src="./assets/screenshots/cursor-mode.png" width="100%" alt="剪切助手 2.0 光标 1 到 9 极速列表模式实拍" /><br>
  <sub><b>光标 1–9 极速列表</b> — 紧贴输入位置弹出，左侧按数字快速挑选，右侧同步预览完整正文并支持回车直贴。</sub>
</td>
<td width="50%" valign="top">
  <img src="./assets/screenshots/quicklook-ocr.png" width="100%" alt="剪切助手 2.0 空格速览弹窗、离线 OCR 识字与 AI 快捷动作" /><br>
  <sub><b>空格速览与离线截图 OCR</b> — 左侧无损放大检视原图，右侧自动提取中英文文字，下方直达 AI 快捷动作与文本清洗。</sub>
</td>
</tr>
</table>

当剪贴历史积累到几千条时，点击搜索框会在画廊左侧平滑展开零遮挡筛选面板，你可以按内容类型、时间范围（支持今天、近 7 天和近 30 天）以及来源应用快速缩小范围，筛选过程中完全不会挡住右侧的卡片预览。

<p align="center">
  <img src="./assets/screenshots/search-filter.png" alt="剪切助手 2.0 零遮挡内嵌搜索与筛选面板实拍，按类型、时间段与来源应用精准过滤" width="100%" />
</p>

在外观定制与隐私防护上，剪切助手既照顾个性化手感，也默认把安全边界立在最前面。你可以自由切换浅色、深色与跟随系统主题、上下左右与光标五种窗口停靠形态以及原版经典和趣味彩蛋音效；同时软件会自动跳过 1Password、Bitwarden、KeePassXC 和系统钥匙串等密码管理器的复制动作，并在共享屏幕或录屏时自动模糊正文。

<table>
<tr>
<td width="50%" valign="top">
  <img src="./assets/screenshots/settings-appearance.png" width="100%" alt="剪切助手 2.0 外观设置中心，包含深浅主题预览、五向窗口停靠与特色音效" /><br>
  <sub><b>五向窗口停靠与趣味音效</b> — 支持深浅及跟随系统主题、五种窗口形态，并完整保留原版经典与彩蛋音效。</sub>
</td>
<td width="50%" valign="top">
  <img src="./assets/screenshots/privacy-vault.png" width="100%" alt="剪切助手 2.0 隐私与规则设置页，支持密码管理器白名单、自动安全模糊与智能分组规则" /><br>
  <sub><b>自动跳过密码软件与智能分组</b> — 带真实软件图标的忽略名单一目了然，并支持正则规则把链接、代码和色值自动归类。</sub>
</td>
</tr>
</table>

针对重要凭证或私密资料，你可以放进独立的本地私密保险箱，通过 Argon2id 与 AES-256-GCM 加密锁存并配有 24 位恢复密钥。解锁前所有敏感记录完全遮蔽，并且从底层 SQL 开始彻底隔离全局搜索与外部 AI 检索。

<p align="center">
  <img src="./assets/screenshots/locked-vault.png" alt="剪切助手 2.0 本地私密保险箱毛玻璃锁定界面" width="76%" />
</p>

## 跨电脑与手机浏览器的零知识安全同步

很多人平时会在公司的 Mac、家里的 Windows 电脑和手边的手机之间频繁切换，但又担心把剪贴板明文交到云端不安全。剪切助手采用端到端零知识加密架构，所有需要同步的内容都会先在你的本机通过 Argon2id 派生密钥并完成 AES-256-GCM 加密，随后才发送出去，服务器只保存无法还原的密文。

<p align="center">
  <img src="./assets/illustrations/cross-device-sync-zh.jpg" alt="剪切助手跨设备零知识加密同步架构图，覆盖 macOS、Windows、Linux 与手机网页云剪贴板 /cloud" width="100%" />
</p>

在软件的同步中心里，你可以根据自己的习惯自由挑选同步方案。同一局域网下可以用免费的局域网 P2P 四位配对码直接互传大文件，苹果设备之间可以开启 Apple iCloud 无账号自动同步，拥有群晖 NAS 或坚果云的用户可以接入自有 WebDAV；如果想随时在手机上查看电脑刚复制的内容，只需要打开手机浏览器扫描设置里的二维码进入 [`/cloud`](https://jianqiezhushou.com/cloud?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)，输入端到端口令即可实时解密读取并回传给电脑。

<p align="center">
  <img src="./assets/screenshots/sync-and-mcp.png" alt="剪切助手 2.0 跨系统同步中心、手机网页云剪贴板二维码与本地 AI MCP 开关实拍" width="88%" />
</p>

## 把剪贴板安全接入 AI 编程工具（本地 MCP）

写代码排障时，我们经常刚在终端复制了一大段报错堆栈，或者截了一张包含报错信息的图片，接着还得来回切换窗口粘贴给 AI。本仓库开源的 [`@cliphelper/mcp-server`](./packages/mcp-server/) 借助 Node.js 22 内置的 `node:sqlite` 模块，在严格只读模式下把剪贴板历史直接连通给你的 AI 编程助手，让它们按需检索近期复制的文本、代码和截图 OCR 内容。

<p align="center">
  <img src="./assets/illustrations/architecture-mcp-zh.jpg" alt="剪切助手本地 MCP 与自动密钥脱敏安全架构图，展示离线 SQLite 隔离保险箱、只读脱敏服务与主流 AI 编程客户端" width="100%" />
</p>

为了杜绝隐私和密钥外泄，MCP 服务在 SQL 查询层就直接排除了所有锁定保险箱和敏感标记条目，并且在返回结果前自动执行全量密钥脱敏，将 OpenAI、Anthropic、AWS、Stripe、GitHub、Slack、JWT 以及 PEM 私钥替换为安全占位符。整个服务只通过本机 stdio 通信，不发起任何外部网络请求，全部源码就在仓库里随时可供审计。

| 提供的 MCP 工具 | 为 AI 编程助手带来的能力 | 内置安全防线 |
| --- | --- | --- |
| `search_clipboard` | 按关键词、内容类型、截图 OCR 文字或分组名称检索历史记录 | 在 SQL 层过滤 `is_locked=1`、`is_sensitive=1` 和 `is_secret=1`，并对结果自动脱敏 |
| `get_recent_clips` | 快速获取最近 `N` 条剪贴记录，免去手动复制粘贴报错上下文 | 严格以只读方式打开本地 SQLite，自动屏蔽各类 API Key、Token 与私钥 |
| `list_pinboards` | 查看当前已创建的未锁定分组名称与记录数量 | 锁定保险箱与已删除分组永不对外暴露 |
| `clean_ai_text` | 自动清除 AI 隐形水印、双向攻击控制符、弯引号与 45 种以上链接追踪参数 | 纯本地确定性算法，零网络外呼 |
| `redact_secrets` | 在发送给大模型前主动扫描并脱敏任意文本中的敏感凭证 | 全部匹配规则开源透明、可自行扩展 |

接入过程非常轻松，我们已经在 npm 正式发布了 [`@cliphelper/mcp-server`](https://www.npmjs.com/package/@cliphelper/mcp-server)，只要电脑安装了 Node.js 22.5 及以上版本，不用克隆代码仓库，通过 `npx` 一行配置就能直接接入。

如果你使用 **Cursor**，只需要把下面这段配置放进 `~/.cursor/mcp.json` 中即可生效。

```json
{
  "mcpServers": {
    "cliphelper": {
      "command": "npx",
      "args": ["-y", "@cliphelper/mcp-server"]
    }
  }
}
```

如果你使用 **Claude Code**，直接在终端运行下面这行注册命令就可以马上开始对话调用。

```bash
claude mcp add cliphelper -- npx -y @cliphelper/mcp-server
```

如果你想离线源码运行，也可以克隆本仓库后直接用 `node --no-warnings=ExperimentalWarning /你的绝对路径/cliphelper/packages/mcp-server/bin/mcp-server.mjs` 启动，无需执行 `npm install`。如需查看 **Codex CLI**、**Windsurf**、**DeepSeek Harness**、**Antigravity** 的完整配置方式，或者想指定自定义数据库路径与兼容旧版 v1 SQLite 数据，可以继续翻阅 [MCP 接入指南](./docs/zh/mcp-setup.md) 和 [`skills/cliphelper-mcp/references/client-configs.md`](./skills/cliphelper-mcp/references/client-configs.md)。

## 一行命令安装 3 套 AI Agent Skills

仅仅接通 MCP 工具还不够，AI 助手还需要明确知道在什么时机应该去查剪贴板、拿到文本后怎样排查隐藏字符，以及怎样帮你生成规范的自动分组规则。为此，我们在 [`skills/`](./skills/README.md) 目录中按开放 Agent Skills 标准编写了三套开箱即用的 `SKILL.md` 技能，运行下面这一行命令就能自动装配到 Claude Code、Cursor、Codex、Windsurf、DeepSeek Harness 和 Antigravity 中。

```bash
npx skills add liyupi/cliphelper
```

如果你只想按需安装其中某一套技能，也可以带上具体名称单独添加。

```bash
npx skills add liyupi/cliphelper --skill cliphelper-mcp
npx skills add liyupi/cliphelper --skill ai-text-hygiene
npx skills add liyupi/cliphelper --skill clipboard-workflow-architect
```

| 技能名称 | 核心工作流能力 | 配套参考资料 |
| --- | --- | --- |
| [`cliphelper-mcp`](./skills/cliphelper-mcp/SKILL.md) | 指导 AI 助手安全检索近期复制的报错、代码片段与截图 OCR 文字，严格遵守脱敏与保险箱边界 | [`client-configs.md`](./skills/cliphelper-mcp/references/client-configs.md) |
| [`ai-text-hygiene`](./skills/ai-text-hygiene/SKILL.md) | 引导 AI 执行完整的「审计 → 净化 → 复验」流程，彻底清理隐藏 Unicode 水印、双向控制符与链接追踪参数 | [`unicode-table.md`](./skills/ai-text-hygiene/references/unicode-table.md) |
| [`clipboard-workflow-architect`](./skills/clipboard-workflow-architect/SKILL.md) | 自动分析你当前代码仓库的技术栈，为你生成符合校验规范的智能分组正则规则与动态片段包 | [`templates/schema.json`](./templates/schema.json) |

## 一键净化 AI 隐形水印与追踪链接

从各类大模型网页端复制文本时，内容中常常隐藏着窄不换行空格（`U+202F`）、零宽空格（`U+200B`）和 BOM（`U+FEFF`），粘贴进终端命令、YAML 配置或 SQL 脚本后往往会导致莫名其妙的语法报错。本仓库提供的 [`@cliphelper/ai-text-cleaner`](./packages/ai-text-cleaner/) 可以把这些隐藏字符、45 种以上的 URL 追踪参数以及泄露的 API 密钥在本机一次性处理干净。

<p align="center">
  <img src="./assets/illustrations/ai-watermark-cleaner-zh.jpg" alt="剪切助手 AI 隐形水印清理、URL 去追踪参数与 API 密钥脱敏原理流程图" width="100%" />
</p>

你可以直接通过 [`@cliphelper/ai-text-cleaner`](https://www.npmjs.com/package/@cliphelper/ai-text-cleaner) 把系统剪贴板管道接入命令行工具，整个过程完全在本地执行，无需克隆仓库。

```bash
# 通过管道一键清除 AI 隐形水印、弯引号与 45 种以上 URL 追踪参数（macOS 示例）
pbpaste | npx -y @cliphelper/ai-text-cleaner --clean --strip-urls | pbcopy

# 输出 JSON 诊断报告，精确定位隐藏码位偏移量与泄露密钥
pbpaste | npx -y @cliphelper/ai-text-cleaner --inspect

# 发送给 AI 前自动屏蔽 OpenAI、Anthropic、AWS、Stripe、GitHub、Slack、JWT 和 PEM 私钥
pbpaste | npx -y @cliphelper/ai-text-cleaner --redact | pbcopy
```

如果你希望在自己的 Node.js 脚本或前端项目里调用这套清洗能力，可以通过 `npm install @cliphelper/ai-text-cleaner` 安装并引入纯 ESM 模块。

```js
import { detectAnomalies, cleanAiText, redactSecrets } from '@cliphelper/ai-text-cleaner';

const report = detectAnomalies('测试\u200B文本\u202F—\u201C引号\u201D');
// report.anomalies 会返回 U+200B、U+202F、U+2014、U+201C、U+201D 的精确位置

const cleaned = cleanAiText('访问 https://jianqiezhushou.com/?utm_source=github&spm=a1.b2\u200B', {
  stripUrls: true,
});
// { text: '访问 https://jianqiezhushou.com/', changed: true, stats: { ... } }

const safe = redactSecrets('AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE');
// { text: 'AWS_ACCESS_KEY_ID=[REDACTED:AWS_ACCESS_KEY_ID]', redacted: true, ... }
```

## 开箱即用的智能分组与动态片段包

为了帮你省去从零整理常用片段的时间，我们在 [`templates/`](./templates/) 目录里整理了四套覆盖不同职业场景的模板包，支持 `{{date}}`、`{{time}}`、`{{uuid}}`、`{{clipboard}}` 以及交互式 `{{input:标签}}` 动态变量。在剪切助手 2.0 里导入后即可立刻生效，自己修改完后运行 `node scripts/validate-templates.mjs` 就能校验格式是否正确。

| 模板包 | 智能分组自动归类规则 | 内置常用动态片段 | 自动化清洗流水线 |
| --- | --- | --- | --- |
| [`developers.json`](./templates/developers.json) | 代码片段、净链 URL、JSON 数据、错误堆栈 | Git 分支清理、规范 Commit、Docker、PostgreSQL 慢查询、SemVer 正则、cURL | 错误日志脱敏粘贴 |
| [`designers.json`](./templates/designers.json) | HEX、OKLCH、HSL、RGB 色值、Figma 链接、SVG | Tailwind v4 `@theme`、流体 `clamp()`、无障碍 Focus Ring、设计交付清单 | Figma 文案净化 |
| [`ai-workflows.json`](./templates/ai-workflows.json) | AI 隐形水印自动清理、系统提示词 | 代码审查、根因排障、RFC 技术大纲、技术中英润色、Git Diff 生成 PR | AI 水印一键净化并脱敏 |
| [`bilingual-office.json`](./templates/bilingual-office.json) | 线上会议链接（腾讯会议、飞书、Zoom）、税号发票 | 中英文跟进邮件、双语开票抬头、会议纪要、异步周报 | 办公纯文本净化粘贴 |

## 客观对比常见剪贴板工具

每一款效率工具都有自己最适合的使用人群。如果你只使用苹果全家桶并且非常依赖 iOS 输入法同步，**Paste** 的交互非常细腻；如果你在 Mac 上习惯用一个统一启动器串联各种工作流，**Raycast** 非常顺手；如果你只在 Windows 上需要一款轻巧免费的老牌工具，**Ditto** 经受住了很多年考验。而 **剪切助手 2.0** 更适合经常在 **macOS、Windows、Linux 与手机浏览器之间切换工作**、希望用 **局域网 P2P、WebDAV 或零知识加密云同步** 保障隐私，并且希望把剪贴板安全接入 **本地 MCP 与 AI Agent Skills** 的开发者、设计师和效率玩家。

| 对比维度 | **剪切助手 2.0** | **Paste** | **Raycast** | **Ditto** | **Windows Win+V** | **macOS 系统自带** |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| **支持平台** | macOS / Windows / Linux + 手机网页 `/cloud` | macOS / iOS / iPadOS | macOS（Win 测试中） | Windows | Windows | macOS（通用剪贴板） |
| **本地优先 SQLite 历史** | 支持（Rust 原生） | 支持（iCloud 同步） | 支持 | 支持 | 基础历史（约 25 条） | 仅保留最近 1 条 |
| **局域网 P2P + WebDAV 加密同步** | **支持（零知识加密）** | 仅 iCloud | Raycast Cloud | 仅局域网 | 微软账号同步 | iCloud 接力 |
| **本地 MCP Server + 自动密钥脱敏** | **支持（MIT 开源）** | 否 | 需扩展插件 | 否 | 否 | 否 |
| **AI 隐形水印与 URL 追踪净化** | **支持（MIT 开源）** | 否 | 需扩展插件 | 否 | 否 | 否 |
| **AI Agent Skills（`SKILL.md`）** | **支持（3 套 MIT 技能）** | 否 | 否 | 否 | 否 | 否 |
| **离线截图 OCR 识字** | **支持（中英文）** | 否 | 否 | 否 | 否 | 仅实况文本 |
| **定价模式** | 核心免费 + 年付或全包终生买断 | 订阅 / Setapp | 免费 + Pro 订阅 | 免费 | 系统免费 | 系统免费 |

## 下载剪切助手 2.0 与体验 7 款免费浏览器工具

你可以直接前往 [jianqiezhushou.com/#download](https://jianqiezhushou.com/#download?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) 获取官方原生安装包。macOS 提供同时兼容 Apple Silicon 与 Intel 芯片并已完成苹果官方公证的通用版 `.dmg`，Windows 10 和 11 提供原生 64 位 `.exe`，Linux 用户可以下载 `.AppImage` 或 `.deb` 安装包，手机端打开浏览器访问 [jianqiezhushou.com/cloud](https://jianqiezhushou.com/cloud?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) 即可随时查看并回传加密剪贴板。

如果你暂时不想安装桌面软件，我们也把高频文本处理能力做成了 **7 款完全运行在浏览器本地的免费在线工具**，免登录打开即用，所有文本和图片绝不上传服务器。你可以直接体验 [AI 隐形字符与水印清理](https://jianqiezhushou.com/tools/invisible-character-remover?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)、[跨设备在线剪贴板与二维码快传](https://jianqiezhushou.com/tools/online-clipboard?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)、[文本去格式与 PDF 断行修复](https://jianqiezhushou.com/tools/remove-formatting?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)、[离线图片转文字 OCR](https://jianqiezhushou.com/tools/image-to-text?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)、[JSON / SQL / JWT 工作台与 URL 净链](https://jianqiezhushou.com/tools/json-formatter?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)、[色值转换与 WCAG 对比度检测](https://jianqiezhushou.com/tools/color-converter?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper) 以及 [正则提取、去重与 8 种命名转换](https://jianqiezhushou.com/tools/regex-extractor?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)。

## 加入官方用户交流群与文档导航

欢迎微信扫描下方二维码加入剪切助手官方用户交流群，在这里你可以随时反馈使用问题、交流复制粘贴效率技巧，并第一时间参与新版本尝鲜。开通全包终生版的永久会员进群联系管理员后，还可以加入终身会员专属交流群并添加作者鱼皮微信直接交流。

<p align="center">
  <img src="./assets/community-group-qr.png" alt="剪切助手官方用户交流群二维码" width="180" />
</p>

如果想进一步查阅配置说明或参与开源贡献，欢迎浏览 [快速开始](./docs/zh/quick-start.md)、[MCP 接入指南](./docs/zh/mcp-setup.md)、[Agent Skills 目录](./skills/README.md)、[局域网与 WebDAV 同步](./docs/zh/lan-webdav-sync.md)、[隐私与加密架构](./docs/zh/privacy-architecture.md)、[常见问题](./docs/zh/faq.md) 以及 [在线文档中心](https://jianqiezhushou.com/docs?utm_source=github&utm_medium=readme_zh&utm_campaign=cliphelper)。在 Node.js 22 及以上环境中运行 `npm test` 即可完成全部单元测试、模板校验与 Skills 校验，仓库中全部源码、CLI、MCP Server、Agent Skills 与模板包均遵循 **[MIT License](./LICENSE)** 开源协议。

<p align="center">
  <a href="https://star-history.com/#liyupi/cliphelper&Date">
    <img src="https://api.star-history.com/svg?repos=liyupi/cliphelper&type=Date" alt="ClipHelper Star History 趋势图" width="600" />
  </a>
</p>
