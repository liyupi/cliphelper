---
name: cliphelper-mcp
description: Connect AI coding agents (Claude Code, Cursor, Codex, Windsurf, DeepSeek Harness, Antigravity) to ClipHelper's local clipboard history and Smart Pinboards via `@cliphelper/mcp-server`. Use whenever the user asks to inspect, search, or pull something they recently copied (stack traces, terminal errors, SQL queries, JSON payloads, OCR text from screenshots, URLs, colors, or pinned snippets/templates), wants to clean or redact clipboard content via MCP, or needs help configuring or troubleshooting the local ClipHelper MCP server.
---

# ClipHelper Local MCP Server (`cliphelper-mcp`)

`@cliphelper/mcp-server` bridges ClipHelper's local SQLite clipboard history and Smart Pinboards to your AI coding agent over stdio JSON-RPC 2.0. It runs 100% offline on **Node.js 22.5+** using the built-in `node:sqlite` module — no `npm install`, no native C++ build steps, and no cloud intermediary.

## When & How to Use the 5 MCP Tools

Once the `cliphelper` MCP server is connected, prefer these targeted workflows rather than asking the user to manually re-paste context they already copied:

| Tool | Required Args | Optional Args | Best Used For |
| --- | --- | --- | --- |
| `get_recent_clips` | *(none)* | `limit` (1–50, default 10), `content_type`, `pinboard` | Grabbing the last few items copied from a browser, terminal, or Figma without guessing keywords. |
| `search_clipboard` | `query` | `content_type`, `pinboard`, `limit` (1–50, default 15) | Searching across clip `content`, `title`, screenshot **`ocr_text`**, `tags`, and `source_app`. |
| `list_pinboards` | *(none)* | `include_counts` (boolean, default `true`) | Discovering unlocked Pinboard names (e.g., `Prompts`, `Code`, `Colors`, `Error Traces`) before filtering. |
| `clean_ai_text` | `text` | `strip_urls`, `strip_markdown`, `normalize_dashes` (true), `normalize_quotes` (true) | Scrubbing hidden AI Unicode watermarks (`U+200B`, `U+202F`, `U+FEFF`), bidi overrides, smart dashes/quotes, and 45+ URL trackers. |
| `redact_secrets` | `text` | *(none)* | Masking API keys, JWTs, DB passwords, and PEM keys before putting user-provided snippets into PRs, issues, or docs. |

Supported `content_type` filter values: `text`, `code`, `link`, `color`, `json`, `image`, `file`.

### Workflow 1: Debug a Recently Copied Error or Screenshot OCR

1. Call `get_recent_clips({ limit: 5 })` first when the user says *"check the error I just copied"* or *"look at that stack trace"*.
2. If the error was copied earlier in the session — or lives inside a screenshot captured with ClipHelper's local OCR — call `search_clipboard({ query: "<error keyword or symbol>" })`. On ClipHelper 2.0's native desktop schema (`clip_items`), `search_clipboard` searches `ocr_text` automatically alongside `content` and `title`.
3. Diagnose from the returned clip directly. If the response shows `redacted: true` with `redactedTypes`, acknowledge the placeholder cleanly (e.g., `[REDACTED:DATABASE_URL_CREDENTIALS]`) and work around it without asking for the raw secret.

### Workflow 2: Pull Pinned Templates, Tokens, or Reference Links

1. Call `list_pinboards({ include_counts: true })` to discover exact unlocked Pinboard names (Pinboard matching is case-insensitive, but inspecting names prevents guessing).
2. Fetch relevant items with `get_recent_clips({ pinboard: "<PinboardName>", limit: 20 })` or narrow with `search_clipboard({ query: "...", pinboard: "<PinboardName>" })`.
3. Before writing copied external links or LLM-generated prose into code, configs, or documentation, run `clean_ai_text({ text, strip_urls: true })` so invisible watermarks or tracking params (`utm_*`, `fbclid`, `gclid`, `spm`, `si`) do not pollute the repository.

### Workflow 3: Pre-Flight Redaction Before Sharing Output

Whenever the user asks to paste local logs, `.env` excerpts, or HTTP headers into a GitHub issue, Slack message, or documentation file, call `redact_secrets({ text })` first and report `redactedCount` plus the detected finding types so the user knows what was masked.

## Security & Privacy Invariants

These guardrails exist because a user's clipboard routinely carries passwords, session cookies, and production keys. Respect them at all times:

1. **Read-Only Database Access**: `@cliphelper/mcp-server` opens SQLite strictly via `new DatabaseSync(path, { readOnly: true })`. Never attempt to modify ClipHelper's SQLite database directly via shell commands.
2. **Locked Pinboard & Sensitive Clip Isolation**: Pinboards with `is_locked = 1` and clips flagged `is_locked = 1`, `is_sensitive = 1`, `is_secret = 1`, `is_deleted = 1`, or past `expires_at` are filtered out in SQL `WHERE` clauses before rows enter Node.js memory. Never instruct the user to unlock a vault Pinboard just to expose secrets to an LLM, and never read the SQLite file directly via `sqlite3` CLI to work around isolation.
3. **Automatic Secret Redaction**: Every clip's `content` and `title` pass through `redactSecrets()` before leaving the server, masking OpenAI/Anthropic `sk-`, AWS `AKIA`/Secret Keys, Stripe keys/webhook secrets, GitHub PATs, Slack tokens/webhooks, Google API keys, JWTs, DB URI passwords, Bearer tokens, and PEM private keys. Treat `[REDACTED:<TYPE>]` values as intentional safety boundaries — never ask the user to paste the raw value in plain text.
4. **Zero Outbound Network**: All MCP operations run locally over stdio with zero telemetry or cloud calls.

## Client Setup & Configuration

If the `cliphelper` MCP tools are not yet registered in the user's coding client, read [references/client-configs.md](./references/client-configs.md) for drop-in setup configs covering:

- **Claude Code** (`claude mcp add` CLI and `.mcp.json`)
- **Cursor** (`~/.cursor/mcp.json` or `.cursor/mcp.json`)
- **Codex** (`~/.codex/config.toml`)
- **Windsurf** (`~/.codeium/windsurf/mcp_config.json`)
- **DeepSeek Harness** (standard stdio `mcpServers` JSON config)
- **Antigravity** (`~/.gemini/antigravity/mcp_config.json`)
- Custom `CLIPHELPER_DB_PATH` / `CLIPHELPER_DATA_DIR` overrides and Windows path formatting

## Troubleshooting

- **`dbFound: false` / `backend: "empty"`**: ClipHelper stores its database at OS-specific default paths (`~/Library/Application Support/com.cliphelper.desktop/cliphelper.db` on macOS, `%LOCALAPPDATA%\com.cliphelper.desktop\cliphelper.db` on Windows, `~/.local/share/com.cliphelper.desktop/cliphelper.db` on Linux) and automatically falls back to legacy v1 (`~/.clipboard/db.sqlite`). If the user stores their DB elsewhere — or wants to test with a `.json` fixture — set `CLIPHELPER_DB_PATH` in the MCP server's `env` block or pass `--db /path/to/cliphelper.db`.
- **`node:sqlite` import error**: Verify `node -v` reports **v22.5.0 or newer**. If the IDE launches an older system Node binary, replace `"command": "node"` in the MCP config with the full path from `which node` (e.g., `/opt/homebrew/bin/node` or `~/.nvm/versions/node/v22.x.x/bin/node`).
- **Expected clip missing from results**: Check whether the clip belongs to a **Locked Pinboard**, was flagged sensitive/secret, or came from a password manager on ClipHelper's ignore list (1Password, Bitwarden, KeePassXC, macOS Passwords). Those exclusions are by design.
