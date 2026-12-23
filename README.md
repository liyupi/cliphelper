<p align="center">
  <a href="https://jianqiezhushou.com/en?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=hero">
    <img src="./assets/hero-en.png" alt="ClipHelper — Cross-Platform Clipboard Manager, Offline OCR, AI Watermark Cleaner, Local MCP Server & Agent Skills (macOS / Windows / Linux)" width="100%" />
  </a>
</p>

<h1 align="center">ClipHelper — Cross-Platform Clipboard Manager, Local MCP Server, AI Watermark Cleaner &amp; Agent Skills</h1>

<p align="center">
  <b>Local-first Rust + Tauri v2 clipboard manager for macOS, Windows, and Linux — paired with a zero-dependency MIT open-source toolkit for Claude Code, Cursor, Codex, Windsurf, DeepSeek Harness, and Antigravity.</b><br>
  Visual Shelf &amp; 5-Edge Docking · Offline Screenshot OCR · 76 Text Transforms · LAN P2P / WebDAV / Mobile Web E2EE Sync · Auto Secret Redaction.
</p>

<p align="center">
  <a href="https://jianqiezhushou.com/en?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=badge-site"><img src="https://img.shields.io/badge/🌐_Website-jianqiezhushou.com-635BFF?style=for-the-badge" alt="Official Website" /></a>
  <a href="https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=badge-dl"><img src="https://img.shields.io/badge/⬇️_Download-Mac_%7C_Win_%7C_Linux-0F172A?style=for-the-badge" alt="Download Desktop App" /></a>
  <a href="https://jianqiezhushou.com/en/tools?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=badge-tools"><img src="https://img.shields.io/badge/🛠️_7_Free_Web_Tools-Zero_Upload-10B981?style=for-the-badge" alt="7 Free Client-Side Web Tools" /></a>
  <a href="https://github.com/liyupi/cliphelper"><img src="https://img.shields.io/github/stars/liyupi/cliphelper?style=for-the-badge&logo=github&color=F59E0B" alt="GitHub Stars" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-MIT-6366F1?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/node-%3E%3D22.5-34D399?style=flat-square&logo=node.js&logoColor=white" alt="Node 22+" />
  <img src="https://img.shields.io/badge/runtime_deps-0-38BDF8?style=flat-square" alt="Zero Runtime Dependencies" />
  <img src="https://img.shields.io/badge/Agent_Skills-3_Ready_to_Install-A78BFA?style=flat-square" alt="3 AI Agent Skills" />
  <img src="https://img.shields.io/badge/MCP-Read--Only_%2B_Secret_Redaction-EC4899?style=flat-square" alt="Local MCP Server" />
</p>

<p align="center">
  <strong>English</strong> &nbsp;·&nbsp;
  <a href="./README.zh-CN.md"><b>简体中文</b></a> &nbsp;·&nbsp;
  <a href="#visual-tour--see-cliphelper-20-in-action">Visual Tour</a> &nbsp;·&nbsp;
  <a href="#1-local-mcp-server-cliphelpermcp-server">Local MCP Server</a> &nbsp;·&nbsp;
  <a href="#2-ai-agent-skills-skills">3 Agent Skills</a> &nbsp;·&nbsp;
  <a href="#3-ai-text--watermark-cleaner-cliphelperai-text-cleaner">AI Watermark Cleaner</a> &nbsp;·&nbsp;
  <a href="https://jianqiezhushou.com/en/cloud?utm_source=github&utm_medium=readme&utm_campaign=cliphelper">Mobile Cloud Clipboard</a>
</p>

---

**`liyupi/cliphelper`** is the MIT-licensed open-source companion toolkit for **[ClipHelper (剪切助手 2.0)](https://jianqiezhushou.com/en?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)** — an ultra-lightweight (~18 MB native Rust + Tauri v2), local-first, cross-platform clipboard manager for **macOS, Windows, and Linux**.

Every package in this repository ships with **zero runtime dependencies**, runs directly on **Node.js 22+** with no `npm install` or C++ build toolchains, and works standalone or seamlessly paired with ClipHelper 2.0:

1. **[`@cliphelper/mcp-server`](./packages/mcp-server/)** — Local **Model Context Protocol (MCP)** server connecting your clipboard history, screenshot OCR text, and Pinboards to **Claude Code, Cursor, Codex, Windsurf, DeepSeek Harness, and Antigravity**, backed by read-only SQLite access, locked-Pinboard SQL isolation, and **automatic secret redaction**.
2. **[AI Agent Skills (`skills/`)](./skills/README.md)** — Three open-standard `SKILL.md` skills (`cliphelper-mcp`, `ai-text-hygiene`, `clipboard-workflow-architect`) installable in one command via `npx skills add liyupi/cliphelper`.
3. **[`@cliphelper/ai-text-cleaner`](./packages/ai-text-cleaner/)** — Standalone CLI & ESM/TypeScript library that detects and strips hidden ChatGPT/Claude Unicode watermarks (`U+200B`, `U+202F`, `U+FEFF`), Trojan Source bidi overrides (`U+202A`–`U+202E`, `U+2066`–`U+2069`), smart typography, **45+ URL tracking params**, and leaked credentials.
4. **[Curated Smart Pinboard & Snippet Packs (`templates/`)](./templates/)** — Community JSON rule packs and dynamic `{{date}}` / `{{time}}` / `{{uuid}}` / `{{clipboard}}` / `{{input:...}}` templates for Developers, Designers, AI Prompt Engineers, and Bilingual Office workflows.

---

## Visual Tour — See ClipHelper 2.0 in Action

> **Native speed, refined craft**: ClipHelper 2.0 automatically recognizes text, screenshots, links, syntax-highlighted code, HEX/OKLCH color swatches, files, and dynamic templates with real source-app icons and instant keyboard pasting.

<table>
<tr>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=gallery-shelf"><img src="./assets/screenshots/shelf-dark.png" width="100%" alt="ClipHelper 2.0 Visual Shelf Gallery (Dark Mode) — Text, OCR Screenshot, Link, Code, Color Swatch" /></a><br>
<b>Visual Shelf Gallery &amp; 8 Rich Card Formats</b><br>
<sub>Real source-app icons, syntax-highlighted code, OKLCH color swatches, and 1-click AI watermark detection in dark &amp; light themes.</sub>
</td>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/en/tools/image-to-text?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=gallery-ocr"><img src="./assets/screenshots/quicklook-ocr.png" width="100%" alt="ClipHelper 2.0 Spacebar Quick Look with Offline Screenshot OCR & AI Quick Actions" /></a><br>
<b>Spacebar Quick Look, Offline OCR &amp; AI Actions</b><br>
<sub>Inspect high-DPI screenshots offline, extract English/Chinese text with zero cloud upload, or run AI Translate / Summarize / Explain Error.</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/en/docs/shortcuts-and-paste-stack?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=gallery-filter"><img src="./assets/screenshots/search-filter.png" width="100%" alt="ClipHelper 2.0 Zero-Occlusion Search & Filter Panel (Light Mode)" /></a><br>
<b>Instant Search, Zero-Occlusion Filter &amp; Paste Stack</b><br>
<sub>Filter by content type, time range (Today / 7d / 30d), and source app without covering your cards; sequential Paste Stack auto-sends Tab/Enter.</sub>
</td>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/en/cloud?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=gallery-sync"><img src="./assets/screenshots/sync-and-mcp.png" width="100%" alt="ClipHelper 2.0 Cross-Platform Sync Engine, Mobile Web Cloud Clipboard & Local AI MCP" /></a><br>
<b>LAN P2P, iCloud, WebDAV, Mobile Web <code>/cloud</code> &amp; Local MCP</b><br>
<sub>Sync across macOS, Windows, Linux, and any mobile browser with client-side Argon2id + AES-256-GCM encryption and 1-toggle AI MCP access.</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/en/docs/security-and-encryption?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=gallery-privacy"><img src="./assets/screenshots/privacy-vault.png" width="100%" alt="ClipHelper 2.0 Privacy Guard, Password Manager Exclusion & Local Encrypted Vault" /></a><br>
<b>Auto Password-Manager Skip &amp; Local Encrypted Vault</b><br>
<sub>Automatically skips 1Password, Bitwarden, KeePassXC, and Keychain Access; auto-blurs on screen share; 24-char recovery key for Vault.</sub>
</td>
<td width="50%" valign="top">
<a href="https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=gallery-light"><img src="./assets/screenshots/shelf-light.png" width="100%" alt="ClipHelper 2.0 Visual Shelf Gallery (Light Mode)" /></a><br>
<b>Crisp Light Mode &amp; 5-Way Window Docking</b><br>
<sub>Switch seamlessly between Bottom Shelf, Top Shelf, Left/Right Side Drawers, and Cursor 1–9 quick menu on any monitor.</sub>
</td>
</tr>
</table>

---

## Architecture

```mermaid
flowchart LR
  subgraph OS["Local Machine (100% Offline)"]
    App["ClipHelper 2.0 Desktop\n(Rust + Tauri v2 · macOS / Win / Linux)"]
    DB[("Local SQLite DB\nclip_items + pinboards\n(is_locked = 1 isolated)")]
    App -->|writes history, OCR & Smart Pinboards| DB
    MCP["@cliphelper/mcp-server\n(Node 22 built-in node:sqlite\nreadOnly: true)"]
    Cleaner["@cliphelper/ai-text-cleaner\n(Watermark Stripper +\nSecret Redactor)"]
    DB -->|read-only query\nskips locked pinboards| MCP
    MCP -->|every clip scrubbed| Cleaner
  end

  subgraph Clients["AI Coding Agents (MCP + SKILL.md)"]
    Claude["Claude Code"]
    Cursor["Cursor"]
    Codex["Codex CLI"]
    Windsurf["Windsurf"]
    DeepSeek["DeepSeek Harness"]
    Antigravity["Antigravity"]
  end

  Cleaner -->|redacted JSON results| Clients
  Skills["skills/ (3 Agent Skills)"] -.->|playbook & guardrails| Clients
  App -.->|optional E2EE AES-256-GCM| Sync["LAN P2P / WebDAV / Mobile /cloud"]
```

---

## 1. Local MCP Server (`@cliphelper/mcp-server`)

Give Claude Code, Cursor, Codex, Windsurf, DeepSeek Harness, or Antigravity instant access to stack traces, SQL queries, screenshot OCR text, design tokens, and docs you just copied — **without ever leaking API keys or locked vault items**.

### Exposed MCP Tools

| Tool | What It Does | Built-In Safety Guardrail |
| --- | --- | --- |
| `search_clipboard` | Search by keyword, type (`code`, `link`, `color`, `text`), screenshot OCR text, or Pinboard | Excludes `is_locked=1` / `is_sensitive=1` / `is_secret=1` in SQL; auto-redacts secrets |
| `get_recent_clips` | Return the latest `N` clipboard entries | Read-only SQLite; auto-redacts OpenAI, AWS, Stripe, GitHub, JWT & PEM keys |
| `list_pinboards` | List unlocked Pinboards and accessible clip counts | Locked & deleted Pinboards never listed |
| `clean_ai_text` | Strip AI Unicode watermarks, bidi overrides, smart dashes, and URL trackers | Pure local deterministic transform |
| `redact_secrets` | Mask leaked keys/tokens in arbitrary text before sending to an LLM | Zero telemetry; regex rules auditable in source |

### 30-Second Setup (Node 22+, Zero `npm install`)

```bash
git clone https://github.com/liyupi/cliphelper.git
```

**Cursor** (`~/.cursor/mcp.json`):
```json
{
  "mcpServers": {
    "cliphelper": {
      "command": "node",
      "args": [
        "--no-warnings=ExperimentalWarning",
        "/ABSOLUTE/PATH/TO/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
      ]
    }
  }
}
```

**Claude Code**:
```bash
claude mcp add cliphelper -- \
  node --no-warnings=ExperimentalWarning \
  /ABSOLUTE/PATH/TO/cliphelper/packages/mcp-server/bin/mcp-server.mjs
```

> Full configs for **Codex CLI**, **Windsurf**, **DeepSeek Harness**, **Antigravity**, custom `CLIPHELPER_DB_PATH`, legacy v1 (`~/.clipboard/db.sqlite`), and JSON fixtures: see [docs/en/mcp-setup.md](./docs/en/mcp-setup.md) or [`skills/cliphelper-mcp/references/client-configs.md`](./skills/cliphelper-mcp/references/client-configs.md).

---

## 2. AI Agent Skills (`skills/`)

Install all 3 open-standard `SKILL.md` Agent Skills in a single line — compatible out of the box with **Claude Code**, **Cursor**, **Codex**, **Windsurf**, **DeepSeek Harness**, and **Antigravity**:

```bash
# Install all 3 skills in one command
npx skills add liyupi/cliphelper
```

Or install a single skill by name:

```bash
npx skills add liyupi/cliphelper --skill cliphelper-mcp
npx skills add liyupi/cliphelper --skill ai-text-hygiene
npx skills add liyupi/cliphelper --skill clipboard-workflow-architect
```

| Skill | Purpose | Bundled Reference |
| --- | --- | --- |
| [`cliphelper-mcp`](./skills/cliphelper-mcp/SKILL.md) | Teaches agents to search copied errors, code, screenshot OCR text, and Pinboards via `@cliphelper/mcp-server` while respecting secret redaction and locked-Pinboard isolation. | [`client-configs.md`](./skills/cliphelper-mcp/references/client-configs.md) |
| [`ai-text-hygiene`](./skills/ai-text-hygiene/SKILL.md) | Guides a deterministic **Audit → Sanitize → Verify** pass for hidden Unicode watermarks (`U+200B`, `U+202F`, `U+FEFF`, `U+00A0`, `U+00AD`), bidi spoofing overrides (`U+202A`–`U+202E`, `U+2066`–`U+2069`), smart typography, and 45+ URL trackers. | [`unicode-table.md`](./skills/ai-text-hygiene/references/unicode-table.md) |
| [`clipboard-workflow-architect`](./skills/clipboard-workflow-architect/SKILL.md) | Inspects your workspace tech stack and generates custom importable Smart Pinboard regex rules + dynamic snippet packs (`{{date}}`, `{{time}}`, `{{uuid}}`, `{{clipboard}}`, `{{input:Label}}`) validated against `templates/schema.json`. | [`templates/schema.json`](./templates/schema.json) |

See [skills/README.md](./skills/README.md) for per-client install paths and local validation (`npm run validate:skills`).

---

## 3. AI Text & Watermark Cleaner (`@cliphelper/ai-text-cleaner`)

LLMs routinely inject invisible characters like Narrow No-Break Space (`U+202F`), Zero-Width Space (`U+200B`), BOM (`U+FEFF`), and curly dashes/quotes that silently break shell scripts, YAML, SQL, and code diffs.

### CLI Quick Start

```bash
# Clean invisible watermarks + smart typography + 45+ URL trackers in a pipe
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --clean --strip-urls | pbcopy

# Inspect exact Unicode offsets & leaked credentials as JSON
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --inspect

# Redact OpenAI/Anthropic/AWS/Stripe/GitHub/Slack/JWT/PEM secrets
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --redact | pbcopy
```

### Library API (ESM + TypeScript)

```js
import { detectAnomalies, cleanAiText, redactSecrets } from './packages/ai-text-cleaner/src/index.mjs';

const report = detectAnomalies('Run\u200Bthis\u202F—\u201Cnow\u201D');
// => report.anomalies lists exact index + U+200B, U+202F, U+2014, U+201C, U+201D

const cleaned = cleanAiText('Visit https://jianqiezhushou.com/?utm_source=hn&fbclid=123\u200B', {
  stripUrls: true,
});
// => { text: 'Visit https://jianqiezhushou.com/', changed: true, stats: { ... } }

const safe = redactSecrets('AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE');
// => { text: 'AWS_ACCESS_KEY_ID=[REDACTED:AWS_ACCESS_KEY_ID]', redacted: true, ... }
```

---

## 4. Curated Smart Pinboard & Snippet Packs (`templates/`)

Import directly into ClipHelper 2.0 (**Settings → Pinboards & Snippets → Import Pack**) or let the `clipboard-workflow-architect` skill generate one tailored to your codebase:

| Pack | Smart Pinboard Rules | Dynamic Snippets | Pipelines |
| --- | --- | --- | --- |
| [`templates/developers.json`](./templates/developers.json) | Code, Clean URLs, JSON, Error Traces | Git cleanup, Conventional Commits, Docker, PostgreSQL, SemVer Regex, cURL | Safe Error Trace Paste |
| [`templates/designers.json`](./templates/designers.json) | HEX, OKLCH/HSL/RGB Colors, Figma Links, SVG | Tailwind v4 `@theme`, fluid `clamp()`, Focus Ring, Handoff Checklist | Clean Figma Copy |
| [`templates/ai-workflows.json`](./templates/ai-workflows.json) | AI Watermark Auto-Clean, System Prompts | Code Review, Root-Cause Debug, RFC Spec, EN↔ZH Translator, PR Diff Summary | AI Watermark Auto-Clean + Safe Pre-Flight |
| [`templates/bilingual-office.json`](./templates/bilingual-office.json) | Meeting Links (Zoom/Meet/Teams/Feishu), Tax IDs / Invoices | EN/ZH Follow-up Emails, Bilingual Invoice Block, Meeting Notes, Weekly Update | Clean Office Paste |

Validate all packs locally with `node scripts/validate-templates.mjs`.

---

## Honest Feature Comparison

Every clipboard manager makes different trade-offs. Here is how **ClipHelper 2.0** compares alongside widely used international and OS built-in clipboard tools:

| Feature | **ClipHelper 2.0** | **Paste** | **Raycast** | **Ditto** | **Windows Win+V** | **macOS Built-in** |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Platforms** | macOS, Windows, Linux + Mobile Web `/cloud` | macOS, iOS, iPadOS | macOS (Win beta) | Windows | Windows | macOS (Universal Clipboard) |
| **Local-first SQLite History** | Yes (Native Rust) | Yes (iCloud sync) | Yes | Yes | Basic (~25 items) | Single item only |
| **LAN P2P, WebDAV & E2EE Sync** | **Yes (Zero-Knowledge)** | iCloud only | Raycast Cloud | LAN only | Microsoft Account | iCloud Handoff |
| **Local MCP Server + Secret Redaction** | **Yes (MIT OSS)** | No | Extensions | No | No | No |
| **AI Watermark & URL Tracker Cleaner** | **Yes (MIT OSS)** | No | Extensions | No | No | No |
| **AI Agent Skills (`SKILL.md`)** | **Yes (3 MIT Skills)** | No | No | No | No | No |
| **Offline Screenshot OCR** | **Yes (EN + ZH)** | No | No | No | No | Live Text only |
| **Open Source** | Companion toolkit (MIT) | Proprietary | Extensions OSS | Full OSS (GPL) | Built-in OS | Built-in OS |
| **Pricing Model** | Free core + Yearly or All-Inclusive Lifetime | Subscription / Setapp | Free + Pro sub | Free | Free (OS) | Free (OS) |

> **Honest take**: If you live 100% inside Apple's ecosystem and want native iOS keyboard sync, **Paste** is a polished choice. If you want an all-in-one Mac launcher, **Raycast** is great. If you want a classic Windows-only utility, **Ditto** has stood the test of time. **ClipHelper 2.0** is built for engineers, designers, and AI power users who work across **macOS, Windows, Linux, and mobile browsers**, want **zero-knowledge LAN/WebDAV/Cloud E2EE sync**, and want clipboard history wired safely into **Claude Code, Cursor, Codex, Windsurf, DeepSeek Harness, and Antigravity**.

---

## Download ClipHelper 2.0 Desktop

| Platform | Download |
| --- | --- |
| **macOS** (Apple Silicon & Intel Universal, Apple Notarized) | [Download Universal `.dmg`](https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=readme&utm_campaign=cliphelper) |
| **Windows** (Windows 10 / 11 x64) | [Download Windows `.exe`](https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=readme&utm_campaign=cliphelper) |
| **Linux** (`.AppImage` & `.deb`) | [Official Downloads](https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=readme&utm_campaign=cliphelper) |
| **iPhone / Android Browser** | [Mobile Web Cloud Clipboard (`/cloud`)](https://jianqiezhushou.com/en/cloud?utm_source=github&utm_medium=readme&utm_campaign=cliphelper) |

---

## 7 Free Client-Side Developer Web Tools

No sign-up, zero server uploads — everything executes locally inside your browser:

1. **[Invisible Character & AI Watermark Remover](https://jianqiezhushou.com/en/tools/invisible-character-remover?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)** — Visualize and strip `U+200B`, `U+202F`, `U+FEFF`, bidi overrides, and smart quotes.
2. **[Cross-Device Online Clipboard & QR Share](https://jianqiezhushou.com/en/tools/online-clipboard?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)** — Share encrypted text snippets between computer and phone via instant QR or 6-digit code.
3. **[Remove Formatting, PDF Line Healer & Markdown](https://jianqiezhushou.com/en/tools/remove-formatting?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)** — Strip rich HTML styles, fix broken PDF line breaks, and convert cleanly to Markdown.
4. **[Offline Image-to-Text OCR (EN & ZH)](https://jianqiezhushou.com/en/tools/image-to-text?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)** — Paste any screenshot (`Cmd/Ctrl + V`) to extract text locally via WebAssembly.
5. **[JSON / SQL / JWT Workbench & URL Cleaner](https://jianqiezhushou.com/en/tools/json-formatter?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)** — Validate JSON, format SQL, decode JWT payloads, and strip 45+ URL trackers offline.
6. **[Color Converter (HEX / RGB / HSL / OKLCH)](https://jianqiezhushou.com/en/tools/color-converter?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)** — Extract color palettes from text/CSS and inspect WCAG AA/AAA contrast ratios.
7. **[Regex Extractor, Line Deduplicator & Case Converter](https://jianqiezhushou.com/en/tools/regex-extractor?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)** — Test Smart Pinboard regexes, extract emails/URLs/IPs, deduplicate lines, and convert 8 naming cases.

---

## Documentation, Tests & Star History

- **English Guides**: [Quick Start](./docs/en/quick-start.md) · [MCP Setup](./docs/en/mcp-setup.md) · [Agent Skills](./skills/README.md) · [LAN & WebDAV Sync](./docs/en/lan-webdav-sync.md) · [Privacy & E2EE Architecture](./docs/en/privacy-architecture.md) · [FAQ](./docs/en/faq.md)
- **中文文档**: [快速开始](./docs/zh/quick-start.md) · [MCP 接入指南](./docs/zh/mcp-setup.md) · [Agent Skills 目录](./skills/README.md) · [局域网与 WebDAV 同步](./docs/zh/lan-webdav-sync.md) · [隐私与加密架构](./docs/zh/privacy-architecture.md) · [常见问题](./docs/zh/faq.md)
- **Community**: [Contributing](./CONTRIBUTING.md) · [Security Policy](./SECURITY.md) · [Online Documentation](https://jianqiezhushou.com/en/docs?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)

Run the complete automated verification suite locally (Node 22+, zero install):

```bash
npm test
# 1. node --test packages/ai-text-cleaner/test/cleaner.test.mjs
# 2. node --test packages/mcp-server/test/mcp.test.mjs
# 3. node scripts/validate-templates.mjs
# 4. node scripts/validate-skills.mjs
```

<p align="center">
  <a href="https://star-history.com/#liyupi/cliphelper&Date">
    <img src="https://api.star-history.com/svg?repos=liyupi/cliphelper&type=Date" alt="Star History Chart" width="600" />
  </a>
</p>

## License

All code, CLI tools, MCP server, AI Agent Skills, and template packs in `liyupi/cliphelper` are licensed under the **[MIT License](./LICENSE)**.
