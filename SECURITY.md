# Security Policy

Clipboard history frequently contains sensitive data — API keys, session tokens, recovery codes, and internal URLs. We treat security in `@cliphelper/mcp-server`, `@cliphelper/ai-text-cleaner`, and ClipHelper desktop apps as a first-class engineering invariant.

## Built-In Safety Defaults

- **Read-only database access**: `@cliphelper/mcp-server` opens SQLite databases with `{ readOnly: true }`.
- **Locked Pinboard & sensitive-item isolation**: Clips inside locked Pinboards (`is_locked = 1`) or flagged sensitive (`is_sensitive = 1`) are filtered out at the query layer and never returned to MCP clients.
- **Automatic secret redaction**: Every clip payload returned by the MCP server is scrubbed through `redactSecrets()` before leaving the local process.
- **Zero telemetry / zero network calls**: Both open-source packages execute 100% locally with zero runtime dependencies.

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities (especially secret-redaction bypasses, locked-pinboard leaks, or Trojan Source / bidi bypasses).

1. Use **GitHub Private Vulnerability Reporting** under the repository's **Security** tab (preferred), or
2. Email **security@jianqiezhushou.com** with:
   - Affected package or desktop app version
   - Minimal reproduction steps or synthetic test payload (never include real production credentials)
   - Expected vs. actual behavior

We aim to acknowledge reports within **48 hours** and release a coordinated fix and advisory promptly.

## Supported Versions

| Package / Component | Supported |
| --- | --- |
| `@cliphelper/mcp-server` 0.1.x | Yes |
| `@cliphelper/ai-text-cleaner` 0.1.x | Yes |
| Community template packs (`templates/`) | Yes (latest `main`) |
