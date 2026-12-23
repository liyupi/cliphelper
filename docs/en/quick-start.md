# Quick Start — ClipHelper 2.0 & Open Toolkit

Get up and running in under 2 minutes with the **ClipHelper (剪切助手 2.0)** desktop app and its open-source CLI / MCP companion tools.

## 1. Install ClipHelper Desktop

Choose your platform:

| Platform | Recommended Install |
| --- | --- |
| **macOS** | [Official Universal `.dmg` (Apple Silicon & Intel, Notarized)](https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=docs&utm_campaign=cliphelper) |
| **Windows** | [Official Windows 10/11 x64 `.exe`](https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=docs&utm_campaign=cliphelper) |
| **Linux** | Official `.AppImage` / `.deb` from [jianqiezhushou.com/en#download](https://jianqiezhushou.com/en#download?utm_source=github&utm_medium=docs&utm_campaign=cliphelper) |

> **First-launch tip on macOS**: Grant **Accessibility** permission so ClipHelper can paste directly into your active window via the global shortcut (`Cmd + Shift + V` by default).

## 2. Import Curated Smart Pinboard & Snippet Packs

1. Open **ClipHelper Settings → Pinboards & Snippets → Import Pack**.
2. Select any JSON pack from [`templates/`](../../templates/):
   - `developers.json` — auto-sorts Code, URLs, JSON, and Error Traces + Git/Docker/SQL/Regex snippets.
   - `designers.json` — auto-collects HEX/OKLCH colors, Figma links, and inline SVGs + Tailwind v4 tokens.
   - `ai-workflows.json` — `{{clipboard}}` / `{{input:Topic}}` prompt templates + **AI Watermark Auto-Clean** pipeline.
   - `bilingual-office.json` — ZH/EN email, invoice, and meeting notes templates.

## 3. Try the Standalone CLI (Zero `npm install`)

Requires **Node.js 18+** (Node 22+ for the MCP server):

```bash
git clone https://github.com/liyupi/cliphelper.git
cd cliphelper

# Strip invisible AI watermarks + 45+ URL tracking parameters from your clipboard
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --clean --strip-urls | pbcopy

# Inspect hidden Unicode codepoints and leaked secrets as JSON
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --inspect

# Redact API keys, JWTs, AWS credentials, and PEM keys before pasting into an LLM
pbpaste | node packages/ai-text-cleaner/bin/cli.mjs --redact | pbcopy
```

## 4. Connect to Claude Code / Cursor / Codex / Windsurf / DeepSeek Harness / Antigravity

Follow the [MCP Setup Guide](./mcp-setup.md) to expose your local clipboard history and Pinboards safely (read-only, locked Pinboards excluded, secrets redacted) to your AI coding agent, and install the 3 companion Agent Skills in one line:

```bash
npx skills add liyupi/cliphelper
```

## Next Steps

- [MCP Setup for Cursor, Claude Code, Codex & Windsurf](./mcp-setup.md)
- [Zero-Cloud LAN & WebDAV Sync Guide](./lan-webdav-sync.md)
- [Privacy & E2E Encryption Architecture](./privacy-architecture.md)
- [Frequently Asked Questions](./faq.md)
