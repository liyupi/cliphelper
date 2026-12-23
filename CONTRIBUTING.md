# Contributing to `cliphelper`

Contributions are welcome — whether it's a new Smart Pinboard rule pack, a URL tracking parameter or Unicode anomaly fix, an MCP client integration guide, or a secret-redaction test case.

## Ways to Contribute

1. **Smart Pinboard & Snippet Packs (`templates/`)** — Add or improve curated rules & dynamic snippets for developers, designers, AI engineers, writers, or regional office workflows.
2. **AI Text & Watermark Cleaner (`packages/ai-text-cleaner/`)** — Add newly discovered Unicode watermarks, URL tracker parameters (be careful not to strip functional query params!), or secret detection patterns with unit tests.
3. **Local MCP Server (`packages/mcp-server/`)** — Improve compatibility with Claude Code, Cursor, Codex CLI, Windsurf, DeepSeek Harness, Antigravity, Zed, or VS Code MCP hosts while preserving read-only access, locked-pinboard isolation, and automatic secret redaction.
4. **AI Agent Skills (`skills/`)** — Add or refine `SKILL.md` skills and reference guides following the open Agent Skills standard (validated by `node scripts/validate-skills.mjs`).
5. **Bilingual Docs (`docs/en/` & `docs/zh/`)** — Keep English and Chinese guides accurate and concise.

## Local Development & Verification

No `npm install` or build step is required. Just use **Node.js 22+**:

```bash
# Run all unit tests, end-to-end MCP stdio tests, template schema validation, and skill validation
npm test

# Or run individually:
node --test packages/ai-text-cleaner/test/cleaner.test.mjs
node --test packages/mcp-server/test/mcp.test.mjs
node scripts/validate-templates.mjs
node scripts/validate-skills.mjs
node scripts/submit-seo.mjs --dry-run
```

## Pull Request Checklist

- [ ] Zero runtime dependencies added to `packages/ai-text-cleaner` or `packages/mcp-server`.
- [ ] All tests pass via `npm test`.
- [ ] Any new template pack passes `node scripts/validate-templates.mjs` and includes both English (`name` / `title`) and Chinese (`nameZh` / `titleZh`) labels.
- [ ] Any new or edited Agent Skill passes `node scripts/validate-skills.mjs`.
- [ ] Secret-redaction tests use **synthetic dummy values only** (never real keys or tokens).
- [ ] Code changes follow existing ESM (`.mjs`) style and update `index.d.ts` when changing exported APIs.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
