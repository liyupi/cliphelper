---
name: clipboard-workflow-architect
description: Inspect a user's workspace, repositories, and tech stack to automatically design and generate custom importable ClipHelper 2.0 Smart Pinboard regex rules, dynamic snippet packs (`{{date}}`, `{{time}}`, `{{uuid}}`, `{{clipboard}}`, `{{input:Label}}`), and clipboard cleaning pipelines validated against `templates/schema.json`. Use whenever a user wants to generate a custom ClipHelper template pack, automate clipboard categorization for their project/team, create reusable dynamic snippets, or contribute a new JSON pack to `templates/`.
---

# ClipHelper Workflow Architect (`clipboard-workflow-architect`)

Build tailored, immediately importable ClipHelper 2.0 Smart Pinboard & Snippet Packs (`templates/*.json`) by analyzing the user's real workspace rather than guessing generic rules. Every generated pack conforms strictly to `templates/schema.json` (`additionalProperties: false`) and passes `node scripts/validate-templates.mjs`.

## Step 1: Inspect the User's Workspace & Tech Stack

Scan the active workspace (read-only) for stack signals before proposing rules or snippets:

| Files / Signals Detected | Smart Pinboard Rules to Generate | Dynamic Snippets & Pipelines to Generate |
| --- | --- | --- |
| `package.json` (Next.js, Vite, Tailwind, React, Vue) | Tailwind/CSS tokens, OKLCH/HEX colors, component PR/preview URLs, JS/TS stack traces | Component scaffold, Tailwind `@theme` token, `pnpm`/`npm` workspace commands, PR checklist |
| `Cargo.toml`, `go.mod`, `pyproject.toml`, `pom.xml` | Rust panics (`thread '...' panicked at`), Go panics, Python tracebacks, Java exceptions | Language-specific test/bench commands, minimal repro templates, error triage prompts |
| `Dockerfile`, `docker-compose.yml`, `k8s/`, `terraform/` | Container IDs, Kubernetes pod/namespace patterns, Helm/Terraform error traces | `kubectl logs`, `docker logs`, rollout status, incident timeline snippet using `{{date}}` / `{{time}}` |
| `prisma/`, `drizzle/`, `migrations/`, `*.sql` | SQL DDL/DML statements, EXPLAIN ANALYZE blocks, DB error traces (with `redact_secrets`!) | Read-only diagnostic queries, migration naming (`{{date}}`), JSON payload formatter |
| `.github/workflows/`, Jira/Linear ticket prefixes | Issue/PR URLs, CI failure logs, conventional commit references | Conventional commit (`{{input:Type}}`, `{{clipboard}}`), release notes, UUID correlation tag (`{{uuid}}`) |
| LLM prompts, `.agents/`, `skills/`, bilingual docs | Invisible AI watermarks (`U+200B`/`U+202F`/`U+FEFF`), XML prompt tags, meeting/doc links | Structured code review, root-cause debug, bilingual EN↔ZH translation, watermark auto-clean pipeline |

Ask the user at most 1–2 quick clarifying questions if their role or preferred trigger prefix (`;`, `:`, `/`, `!`) is ambiguous; otherwise inspect the repo and draft a ready-to-import pack directly.

## Step 2: Author Safe Smart Pinboard Rules (`smartRules`)

Each entry in `smartRules` routes matching clipboard captures automatically into a colored Pinboard and optionally runs deterministic actions:

- **`id`**: Globally unique kebab-case (`^[a-z0-9-]+$`), prefixed by your pack domain (e.g., `rust-rule-panic-trace`).
- **`name` & `nameZh`**: Clear English and Chinese rule labels.
- **`targetPinboard` & `pinboardColor`**: Descriptive board name plus 6-digit hex color (`#RRGGBB`).
- **`match`**:
  - `type`: one of `"regex"`, `"contains"`, `"contentType"`.
  - `pattern`: non-empty string. When `type === "regex"`, make sure it compiles cleanly in JavaScript `new RegExp(pattern, flags)` and remember to double-escape backslashes in JSON (`\\s`, `\\d`, `\\/`).
  - `flags` *(optional)*: subset of `gimsuy`.
  - `sourceApps` *(optional)*: array of source app names (e.g., `["Cursor", "iTerm2", "Warp", "Terminal"]`) to scope noisy matches.
- **`actions`** *(optional array)* — choose only from the schema allowlist:
  - `auto_pin`
  - `strip_url_trackers`
  - `clean_ai_watermarks`
  - `redact_secrets` *(always attach to error-trace, log, or config rules so leaked credentials are scrubbed automatically)*
  - `format_json`
  - `extract_color_swatch`

Avoid catastrophic backtracking in regexes (no nested quantifiers like `(.+)+`). Test every regex mentally against both positive matches and long non-matching text.

## Step 3: Author Dynamic Snippets (`snippets`)

Design high-frequency snippets that save repetitive typing using ClipHelper's dynamic placeholder syntax:

| Placeholder | Behavior at Paste Time | Example |
| --- | --- | --- |
| `{{date}}` | Current local date (`YYYY-MM-DD`) | `# Incident Report ({{date}})` |
| `{{time}}` | Current local time (`HH:mm:ss`) | `[{{date}} {{time}}]` |
| `{{uuid}}` | Fresh RFC 4122 UUID v4 | `"correlationId": "{{uuid}}"` |
| `{{clipboard}}` | Current clipboard text | ```` ```\n{{clipboard}}\n``` ```` |
| `{{input:Label}}` | Prompts user for a value on expansion | `kubectl logs -f {{input:PodName}}` |
| `{{input:Label|Default}}` | Prompt pre-filled with a sensible default | `{{input:Env|staging}}` |

Snippet schema requirements:
- **`id`**: Globally unique kebab-case (`^[a-z0-9-]+$`).
- **`title` & `titleZh`**: English and Chinese titles.
- **`trigger`**: Must match `^[;:/!][a-z0-9._-]+$` (e.g., `;klogs`, `;inc`, `/prdesc`). If saving into `templates/`, check all existing `templates/*.json` triggers first so there are zero global trigger collisions.
- **`content`**: The snippet body containing literal text and/or dynamic variables.
- **`variables`** *(optional array)*: List variable tokens used in `content` without braces or defaults (e.g., `["date", "time", "uuid", "clipboard", "input:PodName"]`).
- **`tags`** *(optional array)*: Search tags.

## Step 4: Author Cleaning Pipelines (`pipelines`, Optional)

Combine deterministic text transformations into a one-shortcut pipeline. Every step `op` must be one of the 9 schema-approved operations:

1. `remove_invisible_watermarks`
2. `remove_bidi_overrides`
3. `normalize_whitespace`
4. `normalize_dashes`
5. `normalize_quotes`
6. `strip_url_trackers`
7. `strip_markdown`
8. `redact_secrets`
9. `trim_trailing_whitespace`

## Step 5: Exact Schema Skeleton & Mandatory Validation

Every pack must follow `templates/schema.json` strictly (`additionalProperties: false` at every object level). Allowed `category` values are `"developers"`, `"designers"`, `"ai-workflows"`, `"office"`, and `"indie-hackers"`.

```json
{
  "schemaVersion": "1.0",
  "id": "my-stack-pack",
  "name": "My Stack Workflow Pack",
  "nameZh": "我的技术栈效率包",
  "description": "Custom Smart Pinboard rules, dynamic snippets, and safe paste pipelines tailored to this workspace.",
  "descriptionZh": "基于当前项目技术栈自动生成的智能看板规则、动态片段与安全粘贴流水线。",
  "category": "developers",
  "author": "Your Name or Team",
  "license": "MIT",
  "smartRules": [
    {
      "id": "stack-rule-error-logs",
      "name": "Auto-collect Service Error Logs",
      "nameZh": "自动收集服务报错日志",
      "description": "Routes service stack traces into Error Logs and redacts leaked secrets automatically.",
      "targetPinboard": "Error Logs",
      "pinboardColor": "#EF4444",
      "match": {
        "type": "regex",
        "pattern": "(?:ERROR|FATAL|Traceback|panic:)\\b",
        "flags": "m"
      },
      "tags": ["logs", "debug"],
      "actions": ["redact_secrets"]
    }
  ],
  "snippets": [
    {
      "id": "stack-incident-note",
      "title": "Timestamped Incident Handoff Note",
      "titleZh": "带时间戳的故障交接记录",
      "trigger": ";incnote",
      "content": "## Incident {{input:TicketId|INC-001}} ({{date}} {{time}})\nTrace ID: {{uuid}}\nService: {{input:ServiceName|api}}\n\n### Captured Error\n```\n{{clipboard}}\n```",
      "variables": ["input:TicketId", "date", "time", "uuid", "input:ServiceName", "clipboard"],
      "tags": ["incident", "ops"]
    }
  ],
  "pipelines": [
    {
      "id": "stack-safe-paste",
      "name": "Clean & Redact Before Sharing",
      "nameZh": "分享前自动净化并脱敏",
      "description": "Removes hidden Unicode watermarks, bidi overrides, URL trackers, and credentials.",
      "triggerShortcut": "CmdOrCtrl+Shift+S",
      "steps": [
        { "op": "remove_invisible_watermarks" },
        { "op": "remove_bidi_overrides" },
        { "op": "strip_url_trackers" },
        { "op": "redact_secrets" },
        { "op": "trim_trailing_whitespace" }
      ]
    }
  ]
}
```

### Validate Before Finishing

- If working inside the `cliphelper` repository, save the pack under `templates/<pack-name>.json` and run:
  ```bash
  node scripts/validate-templates.mjs
  ```
- If generating a standalone pack inside another user project, validate JSON syntax, required fields, regex compilation (`new RegExp(rule.match.pattern, rule.match.flags || '')`), trigger format (`^[;:/!][a-z0-9._-]+$`), and enum membership before returning the file.
- Finish by reminding the user how to load the file in ClipHelper 2.0: **Settings → Pinboards & Snippets → Import Pack**.
