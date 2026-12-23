# Frequently Asked Questions (FAQ)

### 1. Is `liyupi/cliphelper` the full desktop app source code, or a companion toolkit?

`liyupi/cliphelper` is the **MIT-licensed open-source companion ecosystem** for ClipHelper (剪切助手 2.0). It contains:
- `@cliphelper/mcp-server` — standalone local MCP server for AI coding agents.
- `skills/` — 3 open-standard `SKILL.md` AI Agent Skills (`cliphelper-mcp`, `ai-text-hygiene`, `clipboard-workflow-architect`).
- `@cliphelper/ai-text-cleaner` — standalone zero-dependency library & CLI for stripping AI watermarks, bidi overrides, URL trackers, and redacting secrets.
- `templates/` — community Smart Pinboard rules, dynamic snippet packs, and cleaning pipelines.
- Bilingual technical documentation and SEO automation scripts.

The ClipHelper 2.0 desktop application itself (macOS / Windows / Linux) is distributed free for core local features with an optional Pro upgrade for advanced sync & power workflows at [jianqiezhushou.com](https://jianqiezhushou.com?utm_source=github&utm_medium=docs&utm_campaign=cliphelper).

### 2. Can I use `@cliphelper/ai-text-cleaner` without installing the ClipHelper desktop app?

**Yes.** Both the library and CLI are 100% standalone, zero-dependency, and MIT-licensed. You can pipe `pbpaste` / `xclip` / `wl-paste` / PowerShell `Get-Clipboard` straight into `cliphelper-clean`, or import `cleanAiText`, `detectAnomalies`, and `redactSecrets` in any Node.js or browser project.

### 3. Does `@cliphelper/mcp-server` send my clipboard history to ClipHelper servers?

**No.** The MCP server runs purely locally over stdio, reads your local SQLite file in `readOnly: true` mode, makes zero network calls, skips all locked Pinboards, and automatically redacts secrets before handing text to your local AI client (Claude Code, Cursor, Codex, Windsurf, DeepSeek Harness, or Antigravity).

### 4. Why does `@cliphelper/mcp-server` require Node.js 22?

Node.js 22.5+ ships with a built-in `node:sqlite` module (`DatabaseSync`). Using it eliminates `better-sqlite3` C++ native build toolchains (`node-gyp`, Xcode CLT, Python) so you can clone and run the MCP server immediately with **zero `npm install`**. If you only use JSON fixtures, it also includes a pure JS JSON fallback adapter.

### 5. Why do I need an AI Watermark Cleaner?

LLM web UIs and editors frequently emit invisible or non-standard Unicode characters — especially **Narrow No-Break Space (`U+202F`)**, **Zero-Width Space (`U+200B`)**, **BOM (`U+FEFF`)**, smart em-dashes (`—`), and curly quotes (`“”`). When pasted into code, YAML, SQL, terminal commands, or publishing tools, these break parsers, linters, and search matching. `detectAnomalies()` highlights every single codepoint with exact offsets so you can verify and clean them deterministically.

### 6. Can I use ClipHelper 2.0 with my old ClipHelper v1 (`~/.clipboard/db.sqlite`) history?

Yes! ClipHelper 2.0 imports v1 databases automatically on first launch, and `@cliphelper/mcp-server` also auto-detects the legacy v1 schema (`post` / `post_group`) if you point `CLIPHELPER_DB_PATH` at an existing `~/.clipboard/db.sqlite`.

### 7. Where can I try the web tools without installing anything?

All 7 companion developer utilities run 100% client-side in your browser (zero server upload) at [jianqiezhushou.com/en/tools](https://jianqiezhushou.com/en/tools?utm_source=github&utm_medium=docs&utm_campaign=cliphelper).
