# ClipHelper AI Agent Skills (`skills/`)

Production-ready **Agent Skills** following the open `SKILL.md` standard — compatible with **Claude Code**, **Cursor**, **Codex**, **Windsurf**, **DeepSeek Harness**, and **Antigravity**.

## Available Skills

| Skill | Directory | What It Teaches Your AI Agent | Bundled References |
| --- | --- | --- | --- |
| **`cliphelper-mcp`** | [`skills/cliphelper-mcp/`](./cliphelper-mcp/SKILL.md) | Connect to ClipHelper's local SQLite clipboard history & Smart Pinboards via `@cliphelper/mcp-server`, search recent errors/code/screenshot OCR text, pull pinned templates, and enforce secret redaction + locked-Pinboard isolation. | [`references/client-configs.md`](./cliphelper-mcp/references/client-configs.md) (Claude Code, Cursor, Codex, Windsurf, DeepSeek Harness, Antigravity) |
| **`ai-text-hygiene`** | [`skills/ai-text-hygiene/`](./ai-text-hygiene/SKILL.md) | Audit, sanitize, and verify copy-pasted LLM text for invisible Unicode watermarks (`U+200B`, `U+202F`, `U+FEFF`, `U+00A0`, `U+00AD`), Trojan Source bidi overrides (`U+202A`–`U+202E`, `U+2066`–`U+2069`), smart typography, and 45+ URL tracking parameters via `@cliphelper/ai-text-cleaner`. | [`references/unicode-table.md`](./ai-text-hygiene/references/unicode-table.md) (49 Unicode codepoints, URL trackers, 13 secret patterns) |
| **`clipboard-workflow-architect`** | [`skills/clipboard-workflow-architect/`](./clipboard-workflow-architect/SKILL.md) | Inspect your workspace and tech stack to auto-generate custom importable ClipHelper 2.0 Smart Pinboard regex rules, dynamic snippet packs (`{{date}}`, `{{time}}`, `{{uuid}}`, `{{clipboard}}`, `{{input:Label}}`), and pipelines validated against `templates/schema.json`. | Validates directly against [`templates/schema.json`](../templates/schema.json) |

---

## 1-Line Installation

### Universal Installer (`npx skills`)

Install all 3 skills in one line for **Claude Code**, **Cursor**, **Codex**, **Windsurf**, **DeepSeek Harness**, and **Antigravity**:

```bash
npx skills add liyupi/cliphelper
```

Or install a single skill by name:

```bash
npx skills add liyupi/cliphelper --skill cliphelper-mcp
npx skills add liyupi/cliphelper --skill ai-text-hygiene
npx skills add liyupi/cliphelper --skill clipboard-workflow-architect
```

### Direct Local Copy (Zero Network Required After Clone)

If you already cloned `cliphelper`, copy `skills/*` into your agent's skills directory:

- **Claude Code** (global):
  ```bash
  mkdir -p ~/.claude/skills && cp -R skills/* ~/.claude/skills/
  ```
- **Cursor** (workspace):
  ```bash
  mkdir -p .cursor/skills && cp -R skills/* .cursor/skills/
  ```
- **Codex** (global):
  ```bash
  mkdir -p ~/.codex/skills && cp -R skills/* ~/.codex/skills/
  ```
- **Windsurf** (workspace):
  ```bash
  mkdir -p .windsurf/skills && cp -R skills/* .windsurf/skills/
  ```
- **DeepSeek Harness / Cross-Agent Standard** (workspace or global):
  ```bash
  mkdir -p .agents/skills && cp -R skills/* .agents/skills/
  # or global: mkdir -p ~/.agents/skills && cp -R skills/* ~/.agents/skills/
  ```
- **Antigravity** (global):
  ```bash
  mkdir -p ~/.gemini/antigravity/skills && cp -R skills/* ~/.gemini/antigravity/skills/
  ```

---

## Local Validation

Validate every skill's YAML frontmatter, instruction body, relative reference links, and hygiene checks with zero external dependencies:

```bash
npm run validate:skills
# or directly:
node scripts/validate-skills.mjs
```
