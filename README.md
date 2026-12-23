<h1 align="center">ClipHelper — Cross-Platform Clipboard Manager, Local MCP Server, AI Watermark Cleaner &amp; Agent Skills</h1>

<p align="center">
  Copy once and paste anything in a split second across macOS, Windows, Linux, and your phone browser.<br>
  Built with native Rust and Tauri v2, paired with a zero-dependency MIT open-source toolkit for Claude Code, Cursor, Codex, Windsurf, DeepSeek Harness, and Antigravity.
</p>

<p align="center">
  <a href="https://jianqiezhushou.com/en?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=badge-site"><img src="https://img.shields.io/badge/Website-jianqiezhushou.com-635BFF?style=for-the-badge" alt="Official Website" /></a>
  <a href="https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=badge-dl"><img src="https://img.shields.io/badge/Download-Mac_%7C_Win_%7C_Linux-0F172A?style=for-the-badge" alt="Download ClipHelper Desktop" /></a>
  <a href="https://www.npmjs.com/org/cliphelper"><img src="https://img.shields.io/badge/npm-@cliphelper_v0.1.0-CB3837?style=for-the-badge&logo=npm" alt="npm Packages" /></a>
  <a href="https://jianqiezhushou.com/en/tools?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=badge-tools"><img src="https://img.shields.io/badge/7_Free_Web_Tools-Browser_Only-10B981?style=for-the-badge" alt="7 Free Client-Side Web Tools" /></a>
</p>

<p align="center">
  <strong>English</strong> &nbsp;·&nbsp;
  <a href="./README.zh-CN.md"><b>简体中文</b></a> &nbsp;·&nbsp;
  <a href="#meet-cliphelper-20">Product Tour</a> &nbsp;·&nbsp;
  <a href="#connect-your-clipboard-to-ai-coding-agents-via-local-mcp">Local MCP Server</a> &nbsp;·&nbsp;
  <a href="#install-3-ai-agent-skills-in-one-command">3 Agent Skills</a> &nbsp;·&nbsp;
  <a href="#clean-hidden-ai-watermarks-and-tracking-links-locally">AI Watermark Cleaner</a> &nbsp;·&nbsp;
  <a href="https://jianqiezhushou.com/en/cloud?utm_source=github&utm_medium=readme&utm_campaign=cliphelper">Mobile Web Clipboard</a>
</p>

<p align="center">
  <a href="https://jianqiezhushou.com/en?utm_source=github&utm_medium=readme&utm_campaign=cliphelper&utm_content=hero">
    <img src="./assets/hero-en.png" alt="ClipHelper 2.0 — Cross-Platform Clipboard Manager with Offline OCR, AI Watermark Cleaner, and End-to-End Encrypted Sync" width="100%" />
  </a>
</p>

## Why We Built ClipHelper and Open-Sourced Its Ecosystem

Most clipboard managers force you into an uncomfortable trade-off. Polished Mac apps lock you inside Apple hardware and charge recurring subscriptions just to keep your history synced, while classic Windows utilities feel dated and leave out modern AI workflows. At the same time, developers now copy stack traces, SQL queries, design tokens, and LLM responses hundreds of times a day, only to run into hidden Unicode watermarks (`U+202F`, `U+200B`) or accidentally paste an API key straight into an AI chat window.

We rebuilt **[ClipHelper 2.0 (剪切助手)](https://jianqiezhushou.com/en?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)** from the ground up in Rust and Tauri v2 (~18 MB native installer) so it runs smoothly across macOS, Windows, and Linux while keeping every clip local-first. Alongside the desktop app, we released this MIT-licensed repository (`liyupi/cliphelper`) so anyone can inspect, audit, and run the entire AI and text-hygiene toolkit with zero third-party runtime dependencies on Node.js 22.

Everything inside this repository works standalone right after cloning, without `npm install` or C++ native builds, and pairs seamlessly with ClipHelper 2.0 when you install the desktop app. You get a read-only local MCP server with automatic credential redaction, three open-standard `SKILL.md` Agent Skills, a standalone AI invisible watermark and URL tracker cleaner, and four curated Smart Pinboard and snippet template packs.

## Meet ClipHelper 2.0

Every time you copy a paragraph, a screenshot, a link, a block of code, or a Figma color swatch, ClipHelper automatically recognizes its type and attaches the real icon of the application it came from. Pressing your global shortcut brings up a clean visual shelf so you can spot the exact item you need and paste it back without breaking your flow.

<p align="center">
  <img src="./assets/screenshots/en/shelf-dark.png" alt="ClipHelper 2.0 Visual Shelf Gallery in Dark Mode showing text, OCR screenshot, link, syntax-highlighted code, and OKLCH color swatch cards" width="100%" />
</p>

If you prefer keeping both hands on the keyboard, you can switch effortlessly to the centered Cursor 1–9 quick list, top shelf, or left and right side drawers. Screenshots also become searchable text the moment you press the spacebar — Quick Look enlarges high-DPI captures offline, extracts English and Chinese text locally with zero cloud upload, and gives you one-click access to AI Quick Actions (Translate, Summarize, Explain Error, and Extract Table), 76 local text transforms, and sequential Paste Stack for rapid form filling.

<table>
<tr>
<td width="50%" valign="top">
  <img src="./assets/screenshots/en/cursor-mode.png" width="100%" alt="ClipHelper 2.0 Cursor 1 to 9 Quick Menu with live preview" /><br>
  <sub><b>Cursor 1–9 Quick Menu</b> — Summon right where you type, preview full text on the right, and press a single number key to paste immediately.</sub>
</td>
<td width="50%" valign="top">
  <img src="./assets/screenshots/en/quicklook-ocr.png" width="100%" alt="ClipHelper 2.0 Spacebar Quick Look with Offline Screenshot OCR and AI Quick Actions" /><br>
  <sub><b>Spacebar Quick Look &amp; Offline OCR</b> — Zoom screenshots, extract text completely offline, and trigger AI actions or text cleanup from one compact toolbar.</sub>
</td>
</tr>
</table>

When your history grows into thousands of entries, clicking the search bar opens a zero-occlusion filter panel beside your cards so you can narrow down results by content type, time range (including the last 30 days), or source application without covering a single preview.

<p align="center">
  <img src="./assets/screenshots/en/search-filter.png" alt="ClipHelper 2.0 Instant Search and Zero-Occlusion Filter Panel" width="100%" />
</p>

Customization and privacy stay thoughtfully balanced out of the box. You can pick Light, Dark, or System appearance, dock the panel on any edge of your display, and choose copy/paste feedback sounds, while ClipHelper automatically skips password managers like 1Password, Bitwarden, KeePassXC, and Keychain Access and blurs previews whenever screen sharing or recording is active.

<table>
<tr>
<td width="50%" valign="top">
  <img src="./assets/screenshots/en/settings-appearance.png" width="100%" alt="ClipHelper 2.0 Appearance, 5-Way Window Docking, and Custom Sound Effects" /><br>
  <sub><b>5-Way Docking, Dual Themes &amp; Sound Effects</b> — Pick Light, Dark, or System appearance, dock on any screen edge, and customize feedback sounds.</sub>
</td>
<td width="50%" valign="top">
  <img src="./assets/screenshots/en/privacy-vault.png" width="100%" alt="ClipHelper 2.0 Privacy Rules, Password Manager Exclusion, and Smart Pinboard Rules" /><br>
  <sub><b>Password Exclusion &amp; Screen-Share Guard</b> — Built-in protection for popular password managers, automatic sensitive-item expiry, and regex Smart Pinboard rules.</sub>
</td>
</tr>
</table>

For confidential snippets and credentials, ClipHelper provides an isolated local Private Vault encrypted with Argon2id and AES-256-GCM and backed by a 24-character recovery key. Locked items stay concealed behind a frosted veil and are excluded at the SQL level from both global search and AI MCP queries.

<p align="center">
  <img src="./assets/screenshots/en/locked-vault.png" alt="ClipHelper 2.0 Locked Private Vault Overlay" width="76%" />
</p>

## Sync Seamlessly Across Computers and Phone Browsers

Working across a MacBook at the office, a Windows desktop at home, and an iPhone or Android phone on the go should not force you to hand plaintext clipboard history to a third-party cloud. ClipHelper encrypts synced items directly on your device using Argon2id key derivation and AES-256-GCM before anything leaves your machine, so even when you choose cloud sync, the server only ever stores opaque ciphertext.

<p align="center">
  <img src="./assets/illustrations/cross-device-sync.jpg" alt="ClipHelper Zero-Knowledge Cross-Device Sync across macOS, Windows, Linux, and Mobile Web /cloud via LAN P2P, iCloud, WebDAV, and E2EE Cloud" width="100%" />
</p>

You can choose whichever sync transport fits your setup best directly inside the Sync Center. Free LAN P2P transfers large files directly over Wi-Fi with a 4-digit pairing code, Apple iCloud keeps Mac devices aligned without an account, Bring-Your-Own WebDAV connects to Nutstore, Synology NAS, or Nextcloud, and our 500 MB lightweight E2EE Cloud Sync lets you scan a QR code on your phone browser to open [`/cloud`](https://jianqiezhushou.com/en/cloud?utm_source=github&utm_medium=readme&utm_campaign=cliphelper) and copy or send items right back to your desktop.

<p align="center">
  <img src="./assets/screenshots/en/sync-and-mcp.png" alt="ClipHelper 2.0 Sync Center showing LAN P2P, Apple iCloud, WebDAV, Pro E2EE Cloud Sync, Mobile Web QR, and Local MCP switch" width="88%" />
</p>

## Connect Your Clipboard to AI Coding Agents via Local MCP

When you copy a terminal stack trace, a database error, or a screenshot during a coding session, switching windows just to paste context into your AI assistant slows everything down. Our open-source [`@cliphelper/mcp-server`](./packages/mcp-server/) bridges that gap safely over local stdio using Node.js 22's built-in `node:sqlite` module in strict read-only mode.

<p align="center">
  <img src="./assets/illustrations/architecture-mcp.jpg" alt="ClipHelper Local MCP and Zero-Leak Privacy Architecture connecting Local SQLite DB through Read-Only MCP Server and Auto Secret Redaction to Claude Code, Cursor, Codex CLI, Windsurf, and Antigravity" width="100%" />
</p>

Every query automatically excludes locked vault entries and sensitive flags inside SQL before any data enters JavaScript memory, and every returned snippet passes through our deterministic secret redactor to mask OpenAI, Anthropic, AWS, Stripe, GitHub, Slack, JWT, and PEM private keys. Because the server makes zero network calls and installs zero third-party packages, you can audit the entire codebase in minutes.

| Exposed MCP Tool | What It Enables for Your AI Agent | Built-In Safety Guardrail |
| --- | --- | --- |
| `search_clipboard` | Search copied history by keyword, content type, screenshot OCR text, or Pinboard | Excludes `is_locked=1`, `is_sensitive=1`, and `is_secret=1` in SQL with automatic secret redaction |
| `get_recent_clips` | Fetch the most recent `N` clipboard entries for immediate debugging context | Opens SQLite in strict `readOnly: true` mode and scrubs API keys, tokens, and PEM blocks |
| `list_pinboards` | Discover available unlocked Pinboards and entry counts | Never exposes locked or deleted Pinboards |
| `clean_ai_text` | Strip hidden Unicode watermarks, bidi spoofing characters, smart quotes, and URL trackers | Pure local deterministic transform with zero external requests |
| `redact_secrets` | Scan and mask leaked credentials in arbitrary text before sending it to an LLM | Transparent regex rules fully auditable inside this repository |

Getting started takes seconds on Node.js 22.5 or newer using our published npm package [`@cliphelper/mcp-server`](https://www.npmjs.com/package/@cliphelper/mcp-server) — no repository clone needed.

For **Cursor**, add the following entry to `~/.cursor/mcp.json`:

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

For **Claude Code**, register the server in a single shell command:

```bash
claude mcp add cliphelper -- npx -y @cliphelper/mcp-server
```

If you prefer auditing and running directly from a local git clone with zero `npm install`, point your client to `node --no-warnings=ExperimentalWarning /ABSOLUTE/PATH/TO/cliphelper/packages/mcp-server/bin/mcp-server.mjs`. Detailed configurations for **Codex CLI**, **Windsurf**, **DeepSeek Harness**, **Antigravity**, custom `CLIPHELPER_DB_PATH` overrides, and legacy v1 SQLite databases live in [docs/en/mcp-setup.md](./docs/en/mcp-setup.md) and [`skills/cliphelper-mcp/references/client-configs.md`](./skills/cliphelper-mcp/references/client-configs.md).

## Install 3 AI Agent Skills in One Command

Connecting an MCP tool gives your AI assistant raw capability, while Agent Skills teach it *when* and *how* to use that capability responsibly. We authored three open-standard `SKILL.md` skills inside [`skills/`](./skills/README.md) that install directly into Claude Code, Cursor, Codex, Windsurf, DeepSeek Harness, and Antigravity with one command.

```bash
npx skills add liyupi/cliphelper
```

You can also install any individual skill on its own if you only want a specific workflow:

```bash
npx skills add liyupi/cliphelper --skill cliphelper-mcp
npx skills add liyupi/cliphelper --skill ai-text-hygiene
npx skills add liyupi/cliphelper --skill clipboard-workflow-architect
```

| Skill | How It Helps Your Workflow | Bundled Reference |
| --- | --- | --- |
| [`cliphelper-mcp`](./skills/cliphelper-mcp/SKILL.md) | Teaches AI agents to pull recent errors, code snippets, and screenshot OCR text from your clipboard safely while honoring locked-vault isolation | [`client-configs.md`](./skills/cliphelper-mcp/references/client-configs.md) |
| [`ai-text-hygiene`](./skills/ai-text-hygiene/SKILL.md) | Runs a verifiable Audit → Sanitize → Verify pass to strip hidden Unicode watermarks, Trojan Source bidi overrides, smart typography, and 45+ URL tracking parameters | [`unicode-table.md`](./skills/ai-text-hygiene/references/unicode-table.md) |
| [`clipboard-workflow-architect`](./skills/clipboard-workflow-architect/SKILL.md) | Reads your current project stack and generates custom Smart Pinboard regex rules plus dynamic snippet packs validated against `templates/schema.json` | [`templates/schema.json`](./templates/schema.json) |

## Clean Hidden AI Watermarks and Tracking Links Locally

Text copied from LLM web interfaces routinely contains invisible characters such as Narrow No-Break Space (`U+202F`), Zero-Width Space (`U+200B`), and BOM (`U+FEFF`), alongside curly quotes and em-dashes that quietly break shell commands, YAML files, SQL queries, and code diffs. Our standalone [`@cliphelper/ai-text-cleaner`](./packages/ai-text-cleaner/) package inspects exact Unicode offsets, cleans hidden characters, strips over 45 URL tracking parameters (`utm_*`, `fbclid`, `gclid`, `spm`, `si`, `igshid`), and masks leaked API keys right in your terminal or application code.

<p align="center">
  <img src="./assets/illustrations/ai-watermark-cleaner.jpg" alt="ClipHelper AI Invisible Watermark, URL Tracker Stripper, and API Key Redaction visual flow" width="100%" />
</p>

You can pipe your system clipboard straight through [`@cliphelper/ai-text-cleaner`](https://www.npmjs.com/package/@cliphelper/ai-text-cleaner) using `npx` without cloning the repo:

```bash
# Strip invisible AI watermarks, smart punctuation, and 45+ URL trackers on macOS
pbpaste | npx -y @cliphelper/ai-text-cleaner --clean --strip-urls | pbcopy

# Inspect exact Unicode codepoint offsets and leaked credentials as JSON
pbpaste | npx -y @cliphelper/ai-text-cleaner --inspect

# Redact OpenAI, Anthropic, AWS, Stripe, GitHub, Slack, JWT, and PEM secrets
pbpaste | npx -y @cliphelper/ai-text-cleaner --redact | pbcopy
```

If you prefer calling the cleaner programmatically from Node.js or TypeScript, install `@cliphelper/ai-text-cleaner` and import the zero-dependency ESM module directly:

```js
import { detectAnomalies, cleanAiText, redactSecrets } from '@cliphelper/ai-text-cleaner';

const report = detectAnomalies('Run\u200Bthis\u202F—\u201Cnow\u201D');
// report.anomalies pinpoints exact indices for U+200B, U+202F, U+2014, U+201C, U+201D

const cleaned = cleanAiText('Visit https://jianqiezhushou.com/?utm_source=github&fbclid=123\u200B', {
  stripUrls: true,
});
// { text: 'Visit https://jianqiezhushou.com/', changed: true, stats: { ... } }

const safe = redactSecrets('AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE');
// { text: 'AWS_ACCESS_KEY_ID=[REDACTED:AWS_ACCESS_KEY_ID]', redacted: true, ... }
```

## Import Ready-Made Smart Pinboard and Snippet Packs

To help you organize recurring clips from day one, [`templates/`](./templates/) includes four validated JSON packs covering smart auto-sorting rules, dynamic variable snippets (`{{date}}`, `{{time}}`, `{{uuid}}`, `{{clipboard}}`, `{{input:Label}}`), and one-click cleaning pipelines. Open ClipHelper Settings → Pinboards & Snippets → Import Pack to load any file below, or run `node scripts/validate-templates.mjs` after customizing your own pack.

| Template Pack | Automatic Smart Pinboard Rules | Dynamic Snippets Included | Built-In Pipelines |
| --- | --- | --- | --- |
| [`developers.json`](./templates/developers.json) | Code blocks, clean URLs, JSON payloads, stack traces | Git branch cleanup, Conventional Commits, Docker, PostgreSQL, SemVer regex, cURL | Safe Error Trace Paste |
| [`designers.json`](./templates/designers.json) | HEX, OKLCH, HSL, RGB colors, Figma links, inline SVG | Tailwind v4 `@theme`, fluid `clamp()`, focus rings, handoff checklists | Clean Figma Copy |
| [`ai-workflows.json`](./templates/ai-workflows.json) | AI watermark auto-clean, reusable system prompts | Code review, root-cause debug, RFC outline, EN↔ZH polishing, PR diff summary | AI Watermark Clean + Secret Redaction |
| [`bilingual-office.json`](./templates/bilingual-office.json) | Meeting links (Zoom, Meet, Teams, Feishu), tax IDs | EN/ZH follow-up emails, bilingual invoice blocks, meeting notes, weekly updates | Clean Office Paste |

## How ClipHelper Compares Honestly

Every clipboard manager excels in a different environment. If you live exclusively inside Apple's ecosystem and rely heavily on an iOS custom keyboard, **Paste** offers a great experience. If you want an all-in-one Mac launcher, **Raycast** is hard to beat. If you only ever work on Windows and want a classic lightweight utility, **Ditto** has proven itself for years. **ClipHelper 2.0** is crafted for developers, designers, and AI power users who move across **macOS, Windows, Linux, and mobile browsers**, want **zero-knowledge LAN, WebDAV, and cloud sync**, and want safe **MCP + Agent Skills** integration out of the box.

| Capability | **ClipHelper 2.0** | **Paste** | **Raycast** | **Ditto** | **Windows Win+V** | **macOS Built-in** |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Platforms** | macOS, Windows, Linux + Mobile Web `/cloud` | macOS, iOS, iPadOS | macOS (Win beta) | Windows | Windows | macOS (Universal Clipboard) |
| **Local-First SQLite History** | Yes (Native Rust) | Yes (iCloud) | Yes | Yes | Basic (~25 items) | Single item only |
| **LAN P2P, WebDAV & E2EE Sync** | **Yes (Zero-Knowledge)** | iCloud only | Raycast Cloud | LAN only | Microsoft Account | iCloud Handoff |
| **Local MCP + Auto Secret Redaction** | **Yes (MIT OSS)** | No | Extensions | No | No | No |
| **AI Watermark & URL Cleaner** | **Yes (MIT OSS)** | No | Extensions | No | No | No |
| **AI Agent Skills (`SKILL.md`)** | **Yes (3 MIT Skills)** | No | No | No | No | No |
| **Offline Screenshot OCR** | **Yes (EN + ZH)** | No | No | No | No | Live Text only |
| **Pricing Model** | Free core + Yearly or All-Inclusive Lifetime | Subscription / Setapp | Free + Pro sub | Free | Free (OS) | Free (OS) |

## Download ClipHelper 2.0 or Try 7 Free Browser Tools

If you are ready to try the desktop app, download the signed native installer for your operating system from [jianqiezhushou.com/en#download](https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=readme&utm_campaign=cliphelper) — Apple Silicon and Intel Macs use a single Apple-notarized Universal `.dmg`, Windows 10 and 11 ship with a native x64 `.exe`, and Linux builds are available as `.AppImage` and `.deb`. You can also access your encrypted clips from any smartphone browser at [jianqiezhushou.com/en/cloud](https://jianqiezhushou.com/en/cloud?utm_source=github&utm_medium=readme&utm_campaign=cliphelper).

Even if you do not want to install desktop software right now, you can open any of our **7 free client-side browser tools** directly with no login and zero server uploads. Clean invisible AI characters with the [Invisible Character & AI Watermark Remover](https://jianqiezhushou.com/en/tools/invisible-character-remover?utm_source=github&utm_medium=readme&utm_campaign=cliphelper), send encrypted text to your phone via [Cross-Device Online Clipboard & QR](https://jianqiezhushou.com/en/tools/online-clipboard?utm_source=github&utm_medium=readme&utm_campaign=cliphelper), strip messy HTML or broken PDF line breaks in [Remove Formatting & Markdown Converter](https://jianqiezhushou.com/en/tools/remove-formatting?utm_source=github&utm_medium=readme&utm_campaign=cliphelper), extract screenshot text offline with [Image-to-Text OCR](https://jianqiezhushou.com/en/tools/image-to-text?utm_source=github&utm_medium=readme&utm_campaign=cliphelper), format payloads and strip link trackers in [JSON / SQL / JWT Workbench](https://jianqiezhushou.com/en/tools/json-formatter?utm_source=github&utm_medium=readme&utm_campaign=cliphelper), inspect palettes and WCAG ratios in [Color Converter (HEX / RGB / HSL / OKLCH)](https://jianqiezhushou.com/en/tools/color-converter?utm_source=github&utm_medium=readme&utm_campaign=cliphelper), or test patterns and naming cases in [Regex Extractor & Case Converter](https://jianqiezhushou.com/en/tools/regex-extractor?utm_source=github&utm_medium=readme&utm_campaign=cliphelper).

## Documentation, Local Tests & License

To explore further, browse our bilingual guides covering [Quick Start](./docs/en/quick-start.md), [MCP Setup](./docs/en/mcp-setup.md), [Agent Skills](./skills/README.md), [LAN & WebDAV Sync](./docs/en/lan-webdav-sync.md), [Privacy & E2EE Architecture](./docs/en/privacy-architecture.md), and [FAQ](./docs/en/faq.md), or visit the full [Online Documentation Center](https://jianqiezhushou.com/en/docs?utm_source=github&utm_medium=readme&utm_campaign=cliphelper). Contributions and security reports are always welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md) and [SECURITY.md](./SECURITY.md).

You can verify all unit tests, end-to-end MCP stdio checks, template schemas, and Agent Skills locally on Node.js 22+ with a single command:

```bash
npm test
```

Everything inside `liyupi/cliphelper` — including `@cliphelper/mcp-server`, `@cliphelper/ai-text-cleaner`, all three Agent Skills, and every template pack — is open-sourced under the **[MIT License](./LICENSE)**.

<p align="center">
  <a href="https://star-history.com/#liyupi/cliphelper&Date">
    <img src="https://api.star-history.com/svg?repos=liyupi/cliphelper&type=Date" alt="ClipHelper Star History Chart" width="600" />
  </a>
</p>
