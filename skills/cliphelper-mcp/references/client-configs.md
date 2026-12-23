# ClipHelper MCP Client Configurations

Drop-in configuration snippets for connecting `@cliphelper/mcp-server` to **Claude Code**, **Cursor**, **Codex**, **Windsurf**, **DeepSeek Harness**, and **Antigravity**.

## Prerequisites

1. **Node.js >= 22.5** (`node -v`) — uses built-in `node:sqlite`, zero `npm install` needed.
2. Clone the repository locally:
   ```bash
   git clone https://github.com/liyupi/cliphelper.git
   ```
3. Replace `/ABSOLUTE/PATH/TO/cliphelper` in the snippets below with your real local path (run `pwd` inside the cloned directory to get it).

---

## 1. Claude Code

### CLI (Recommended — User or Project Scope)

```bash
claude mcp add cliphelper -- \
  node --no-warnings=ExperimentalWarning \
  /ABSOLUTE/PATH/TO/cliphelper/packages/mcp-server/bin/mcp-server.mjs
```

Verify registration:

```bash
claude mcp list
```

### Project-Level `.mcp.json`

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

## 2. Cursor

Add to `~/.cursor/mcp.json` (global) or `.cursor/mcp.json` (workspace):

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

Reload MCP servers under **Cursor Settings → MCP** and confirm 5 tools appear under `cliphelper`.

---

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

Optional custom database path in TOML:

```toml
[mcp_servers.cliphelper.env]
CLIPHELPER_DB_PATH = "/ABSOLUTE/PATH/TO/cliphelper.db"
```

---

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

Refresh MCP tools from Windsurf's Cascade MCP panel to verify the 5 ClipHelper tools are active.

---

## 5. DeepSeek Harness & Standard Stdio MCP Hosts

For DeepSeek Harness or any agent harness supporting standard `mcpServers` stdio JSON configuration, register:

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

## 6. Antigravity

Add to `~/.gemini/antigravity/mcp_config.json` (or your Antigravity plugin's MCP server config):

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

## Custom Database Path & Environment Variables

`@cliphelper/mcp-server` checks these locations in order:

1. `--db <path>` CLI argument or `CLIPHELPER_DB_PATH` environment variable (supports `.db`, `.sqlite`, and `.json` fixtures).
2. `CLIPHELPER_DATA_DIR/cliphelper.db`.
3. OS default paths for ClipHelper 2.0:
   - **macOS**: `~/Library/Application Support/com.cliphelper.desktop/cliphelper.db`
   - **Windows**: `%LOCALAPPDATA%\com.cliphelper.desktop\cliphelper.db`
   - **Linux**: `~/.local/share/com.cliphelper.desktop/cliphelper.db`
4. Legacy fallback paths: `~/.cliphelper/cliphelper.db` and `~/.clipboard/db.sqlite` (ClipHelper v1 schema auto-detected).

### Example with Explicit `env` Override (JSON Clients)

```json
{
  "mcpServers": {
    "cliphelper": {
      "command": "node",
      "args": [
        "--no-warnings=ExperimentalWarning",
        "/ABSOLUTE/PATH/TO/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
      ],
      "env": {
        "CLIPHELPER_DB_PATH": "/ABSOLUTE/PATH/TO/cliphelper.db"
      }
    }
  }
}
```

### Windows Path Example

Use double backslashes (`\\`) or forward slashes (`/`) in JSON configs:

```json
{
  "mcpServers": {
    "cliphelper": {
      "command": "node",
      "args": [
        "--no-warnings=ExperimentalWarning",
        "C:/Users/YOUR_NAME/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
      ]
    }
  }
}
```

## Quick Smoke Test

Run the built-in end-to-end stdio JSON-RPC test suite without installing any dependencies:

```bash
node --test /ABSOLUTE/PATH/TO/cliphelper/packages/mcp-server/test/mcp.test.mjs
```
