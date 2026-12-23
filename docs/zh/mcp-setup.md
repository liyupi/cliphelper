# Claude Code / Cursor / Codex / Windsurf / DeepSeek Harness / Antigravity MCP 接入指南

`@cliphelper/mcp-server` 基于 **Node.js 22 内置 `node:sqlite`** 实现，零第三方依赖、无需 `npm install`，通过标准 stdio JSON-RPC 2.0 协议将你的本地剪切助手历史记录与看板安全接入各大 AI 编程客户端。

## 前置要求

- **Node.js >= 22.5**（执行 `node -v` 检查）
- 已克隆 `liyupi/cliphelper` 仓库

## 数据库路径自动识别

默认按以下顺序自动定位剪切助手本地数据库：

1. 环境变量 `CLIPHELPER_DB_PATH`（或命令行参数 `--db <path>`）及 `CLIPHELPER_DATA_DIR/cliphelper.db`，支持 `.db` / `.sqlite` / `.json`。
2. **剪切助手 2.0 默认数据目录**：
   - macOS：`~/Library/Application Support/com.cliphelper.desktop/cliphelper.db`
   - Windows：`%LOCALAPPDATA%\com.cliphelper.desktop\cliphelper.db`
   - Linux：`~/.local/share/com.cliphelper.desktop/cliphelper.db`
3. **剪切助手 v1 旧版兼容目录**：`~/.clipboard/db.sqlite`（自动识别旧版 `post` / `post_group` 表结构）。

---

## 1. Cursor 配置

编辑 `~/.cursor/mcp.json`（全局）或项目内 `.cursor/mcp.json`：

```json
{
  "mcpServers": {
    "cliphelper": {
      "command": "node",
      "args": [
        "--no-warnings=ExperimentalWarning",
        "/你的绝对路径/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
      ]
    }
  }
}
```

保存后在 Cursor 的 **Settings → MCP** 中刷新即可看到 5 个可用工具。

## 2. Claude Code 配置

```bash
claude mcp add cliphelper -- \
  node --no-warnings=ExperimentalWarning \
  /你的绝对路径/cliphelper/packages/mcp-server/bin/mcp-server.mjs
```

运行 `claude mcp list` 确认注册成功。

## 3. Codex CLI 配置

添加到 `~/.codex/config.toml`：

```toml
[mcp_servers.cliphelper]
command = "node"
args = [
  "--no-warnings=ExperimentalWarning",
  "/你的绝对路径/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
]
```

## 4. Windsurf 配置

添加到 `~/.codeium/windsurf/mcp_config.json`：

```json
{
  "mcpServers": {
    "cliphelper": {
      "command": "node",
      "args": [
        "--no-warnings=ExperimentalWarning",
        "/你的绝对路径/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
      ]
    }
  }
}
```

## 5. DeepSeek Harness 与标准 Stdio MCP 客户端配置

在 DeepSeek Harness 或其他支持标准 `mcpServers` JSON 配置的代理工具中，添加如下配置：

```json
{
  "mcpServers": {
    "cliphelper": {
      "command": "node",
      "args": [
        "--no-warnings=ExperimentalWarning",
        "/你的绝对路径/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
      ]
    }
  }
}
```

## 6. Antigravity 配置

添加到 `~/.gemini/antigravity/mcp_config.json`：

```json
{
  "mcpServers": {
    "cliphelper": {
      "command": "node",
      "args": [
        "--no-warnings=ExperimentalWarning",
        "/你的绝对路径/cliphelper/packages/mcp-server/bin/mcp-server.mjs"
      ]
    }
  }
}
```

---

## 高频实用对话示例

- *“查一下我刚复制的 PostgreSQL 报错日志，给出根因和最小修复 patch。”*
- *“搜索我剪切助手 `Design Colors` 看板里的品牌 OKLCH 色值，更新到 `tailwind.css`。”*
- *“帮我清理刚复制的 AI 文案里的隐形水印和 URL 追踪参数，再整理成发布日志。”*
- *“先用 `redact_secrets` 脱敏这段部署配置，再帮我排查环境变量问题。”*

## 内置安全防线

| 防护机制 | 实现方式 |
| --- | --- |
| **只读 SQLite 连接** | 以 `{ readOnly: true }` 打开本地数据库，绝不篡改剪贴板历史。 |
| **锁定看板硬隔离** | 在 SQL `WHERE` 层直接过滤 `is_locked = 1` 看板和 `is_sensitive = 1` 条目，AI 永远搜不到。 |
| **全自动密钥脱敏** | 所有返回内容均经过 `redactSecrets()` 处理，自动屏蔽 OpenAI/Anthropic `sk-`、AWS `AKIA`、Stripe `sk_live_`、GitHub `ghp_`/`github_pat_`、Slack Token、JWT、数据库密码和 PEM 私钥。 |
| **100% 本地运行** | 纯 stdio 进程通信，零外网请求、零遥测上报。 |
