# MCP Setup for Claude Code, Cursor, Codex, Windsurf, DeepSeek Harness & Antigravity

`@cliphelper/mcp-server` lets AI coding agents search your ClipHelper clipboard history, read unlocked Pinboards, strip AI watermarks, and redact leaked secrets — running 100% locally over stdio with **Node.js 22's built-in `node:sqlite`**.

## Prerequisites

- **Node.js >= 22.5** (`node -v`) — zero `npm install` or native compilation required.
- Cloned `cliphelper` repository (or globally installed `@cliphelper/mcp-server`).

## Database Auto-Detection

By default, the server locates your local ClipHelper SQLite database automatically:

1. `CLIPHELPER_DB_PATH` environment variable (or `--db <path>` CLI flag), or `CLIPHELPER_DATA_DIR/cliphelper.db` — supports `.db`, `.sqlite`, and `.json`.
2. **ClipHelper 2.0 default paths**:
   - macOS: `~/Library/Application Support/com.cliphelper.desktop/cliphelper.db`
   - Windows: `%LOCALAPPDATA%\com.cliphelper.desktop\cliphelper.db`
   - Linux: `~/.local/share/com.cliphelper.desktop/cliphelper.db`
3. **Legacy ClipHelper v1 fallback**: `~/.clipboard/db.sqlite` (schema auto-detected!).

---

## 1. Cursor

Add to `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (project):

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

Restart Cursor (or reload MCP servers in **Settings → MCP**). You should see 5 tools registered under `cliphelper`.

## 2. Claude Code

Register via CLI:

```bash
claude mcp add cliphelper -- \
  node --no-warnings=ExperimentalWarning \
  /ABSOLUTE/PATH/TO/cliphelper/packages/mcp-server/bin/mcp-server.mjs
```

Verify with `claude mcp list`.

## 3. Codex CLI

Add to `~/.codex/config.toml`:

```toml
[mcp_servers.cliphelper]
command = "node"
args = [
  "--no-warnings=ExperimentalWarning",
  "/ABSOLUTE/PATH/TO/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
]
```

## 4. Windsurf

Add to `~/.codeium/windsurf/mcp_config.json`:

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

## 5. DeepSeek Harness & Standard Stdio MCP Hosts

For DeepSeek Harness or any harness supporting standard `mcpServers` stdio JSON configs:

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

## 6. Antigravity

Add to `~/.gemini/antigravity/mcp_config.json`:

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

---

## Example Prompts That Work Great

- *"Check my recent clipboard items for the PostgreSQL error I copied 2 minutes ago and suggest a fix."*
- *"Search my ClipHelper `Design Colors` Pinboard for OKLCH brand tokens and update `tailwind.css`."*
- *"Clean the AI watermarks and tracking URLs from the draft I just copied, then format it for our changelog."*
- *"Run `redact_secrets` on this `.env` excerpt before we discuss deployment."*

## Built-In Security Boundaries

| Safeguard | How It Works |
| --- | --- |
| **Read-only SQLite** | Opens DB via `new DatabaseSync(path, { readOnly: true })`; cannot alter history. |
| **Locked Pinboard exclusion** | `is_locked = 1` Pinboards and `is_sensitive = 1` clips are excluded in SQL `WHERE` clauses. |
| **Automatic secret redaction** | Every returned clip runs through `redactSecrets()` — masking OpenAI/Anthropic `sk-`, AWS `AKIA`, Stripe `sk_live_`, GitHub `ghp_`/`github_pat_`, Slack tokens, JWTs, DB passwords, and PEM private keys. |
| **Zero outbound network** | Pure stdio IPC; no cloud calls or telemetry. |
