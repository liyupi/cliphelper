# `@cliphelper/mcp-server`

Zero-dependency local **Model Context Protocol (MCP)** server connecting your **[ClipHelper (剪切助手 2.0)](https://jianqiezhushou.com?utm_source=github&utm_medium=readme&utm_campaign=cliphelper)** clipboard history and Pinboards directly to **Claude Code**, **Cursor**, **Codex CLI**, **Windsurf**, **DeepSeek Harness**, and **Antigravity** — powered by Node 22's built-in `node:sqlite`.

## Security Guarantees

1. **Read-Only SQLite Access** — opens your local ClipHelper database with `{ readOnly: true }`; never writes or modifies clipboard history.
2. **Automatic Secret Redaction** — every clip returned to an AI coding agent is scanned and masked for OpenAI/Anthropic `sk-`, AWS `AKIA`, Stripe `sk_live_`, GitHub `ghp_`/`github_pat_`, Slack tokens, JWTs, DB passwords, and PEM private keys.
3. **Locked Pinboard Isolation** — Pinboards marked locked (`is_locked = 1`) and sensitive items (`is_sensitive = 1`) are excluded at the SQL layer before any data enters memory.
4. **100% Local** — runs over stdio on your machine with zero network requests.

## Exposed MCP Tools

| Tool | Purpose |
| --- | --- |
| `search_clipboard` | Search clipboard history by keyword, content type, or Pinboard (redacted). |
| `get_recent_clips` | Fetch latest N clipboard items, automatically skipping locked Pinboards & redacting secrets. |
| `list_pinboards` | List unlocked Pinboards and their accessible item counts. |
| `clean_ai_text` | Strip hidden AI Unicode watermarks (`U+200B`, `U+202F`, `U+FEFF`), smart dashes, and 45+ URL trackers. |
| `redact_secrets` | Scan arbitrary text and mask leaked credentials before pasting into prompts. |

## Quick Setup (Zero `npm install` Needed on Node 22+)

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "cliphelper": {
      "command": "node",
      "args": [
        "--no-warnings=ExperimentalWarning",
        "/path/to/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
      ]
    }
  }
}
```

### Claude Code

```bash
claude mcp add cliphelper -- node --no-warnings=ExperimentalWarning /path/to/cliphelper/packages/mcp-server/bin/mcp-server.mjs
```

### Custom Database Path (or JSON Store)

Set `CLIPHELPER_DB_PATH` (or pass `--db <path>`) to point to a custom ClipHelper SQLite file or JSON fixture:

```bash
CLIPHELPER_DB_PATH=/path/to/cliphelper.db node --no-warnings=ExperimentalWarning packages/mcp-server/bin/mcp-server.mjs
```

By default, `@cliphelper/mcp-server` checks ClipHelper 2.0's native OS data directory first, then falls back to legacy ClipHelper v1 (`~/.clipboard/db.sqlite`).

## Run End-to-End Tests

```bash
node --test packages/mcp-server/test/mcp.test.mjs
```

## License

MIT
