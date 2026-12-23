#!/usr/bin/env node
/**
 * Zero-dependency validator for ClipHelper 2.0 Smart Pinboard & Snippet Packs.
 * Checks every JSON pack in `templates/` against `templates/schema.json` rules,
 * verifies regex patterns compile, checks trigger format, and ensures globally unique IDs.
 */

import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = resolve(__dirname, '../templates');
const SCHEMA_PATH = join(TEMPLATES_DIR, 'schema.json');

const ALLOWED_CATEGORIES = new Set(['developers', 'designers', 'ai-workflows', 'office', 'indie-hackers']);
const ALLOWED_MATCH_TYPES = new Set(['regex', 'contains', 'contentType']);
const ALLOWED_ACTIONS = new Set([
  'auto_pin',
  'strip_url_trackers',
  'clean_ai_watermarks',
  'redact_secrets',
  'format_json',
  'extract_color_swatch',
]);
const ALLOWED_PIPELINE_OPS = new Set([
  'remove_invisible_watermarks',
  'remove_bidi_overrides',
  'normalize_whitespace',
  'normalize_dashes',
  'normalize_quotes',
  'strip_url_trackers',
  'strip_markdown',
  'redact_secrets',
  'trim_trailing_whitespace',
]);

const ID_RE = /^[a-z0-9-]+$/;
const HEX_COLOR_RE = /^#[0-9A-Fa-f]{6}$/;
const TRIGGER_RE = /^[;:/!][a-z0-9._-]+$/;

function validatePack(fileName, data, globalIds) {
  const errors = [];
  const err = (msg) => errors.push(`${fileName}: ${msg}`);

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    err('root must be a JSON object');
    return errors;
  }

  if (data.schemaVersion !== '1.0') err('schemaVersion must be "1.0"');
  if (typeof data.id !== 'string' || !ID_RE.test(data.id)) err('id must match ^[a-z0-9-]+$');
  else if (globalIds.packIds.has(data.id)) err(`duplicate pack id "${data.id}"`);
  else globalIds.packIds.add(data.id);

  for (const field of ['name', 'nameZh', 'description', 'descriptionZh', 'author']) {
    if (typeof data[field] !== 'string' || data[field].trim().length < 2) {
      err(`missing or invalid required string "${field}"`);
    }
  }

  if (!ALLOWED_CATEGORIES.has(data.category)) {
    err(`invalid category "${data.category}"`);
  }
  if (data.license !== 'MIT') {
    err(`license must be "MIT", got "${data.license}"`);
  }

  // Validate smartRules
  if (!Array.isArray(data.smartRules) || data.smartRules.length === 0) {
    err('smartRules must be a non-empty array');
  } else {
    for (const [idx, rule] of data.smartRules.entries()) {
      const ctx = `smartRules[${idx}]`;
      if (typeof rule.id !== 'string' || !ID_RE.test(rule.id)) err(`${ctx}.id invalid`);
      else if (globalIds.ruleIds.has(rule.id)) err(`duplicate rule id "${rule.id}"`);
      else globalIds.ruleIds.add(rule.id);

      if (typeof rule.name !== 'string' || !rule.name.trim()) err(`${ctx}.name required`);
      if (typeof rule.nameZh !== 'string' || !rule.nameZh.trim()) err(`${ctx}.nameZh required`);
      if (typeof rule.targetPinboard !== 'string' || !rule.targetPinboard.trim()) {
        err(`${ctx}.targetPinboard required`);
      }
      if (rule.pinboardColor !== undefined && !HEX_COLOR_RE.test(rule.pinboardColor)) {
        err(`${ctx}.pinboardColor must be #RRGGBB`);
      }

      if (!rule.match || typeof rule.match !== 'object') {
        err(`${ctx}.match object required`);
      } else {
        if (!ALLOWED_MATCH_TYPES.has(rule.match.type)) err(`${ctx}.match.type invalid`);
        if (typeof rule.match.pattern !== 'string' || !rule.match.pattern) {
          err(`${ctx}.match.pattern required`);
        } else if (rule.match.type === 'regex') {
          try {
            // Verify regex pattern & flags actually compile cleanly
            new RegExp(rule.match.pattern, rule.match.flags || '');
          } catch (reErr) {
            err(`${ctx}.match.pattern invalid regex: ${reErr.message}`);
          }
        }
      }

      if (rule.actions !== undefined) {
        if (!Array.isArray(rule.actions)) {
          err(`${ctx}.actions must be an array`);
        } else {
          for (const action of rule.actions) {
            if (!ALLOWED_ACTIONS.has(action)) err(`${ctx}.actions contains unsupported action "${action}"`);
          }
        }
      }
    }
  }

  // Validate snippets
  if (!Array.isArray(data.snippets) || data.snippets.length === 0) {
    err('snippets must be a non-empty array');
  } else {
    for (const [idx, snippet] of data.snippets.entries()) {
      const ctx = `snippets[${idx}]`;
      if (typeof snippet.id !== 'string' || !ID_RE.test(snippet.id)) err(`${ctx}.id invalid`);
      else if (globalIds.snippetIds.has(snippet.id)) err(`duplicate snippet id "${snippet.id}"`);
      else globalIds.snippetIds.add(snippet.id);

      if (typeof snippet.title !== 'string' || !snippet.title.trim()) err(`${ctx}.title required`);
      if (typeof snippet.titleZh !== 'string' || !snippet.titleZh.trim()) err(`${ctx}.titleZh required`);
      if (typeof snippet.trigger !== 'string' || !TRIGGER_RE.test(snippet.trigger)) {
        err(`${ctx}.trigger "${snippet.trigger}" must match ${TRIGGER_RE}`);
      } else if (globalIds.triggers.has(snippet.trigger)) {
        err(`duplicate snippet trigger "${snippet.trigger}"`);
      } else {
        globalIds.triggers.add(snippet.trigger);
      }

      if (typeof snippet.content !== 'string' || !snippet.content.trim()) {
        err(`${ctx}.content required`);
      }
    }
  }

  // Validate pipelines (optional)
  if (data.pipelines !== undefined) {
    if (!Array.isArray(data.pipelines)) {
      err('pipelines must be an array');
    } else {
      for (const [idx, pipe] of data.pipelines.entries()) {
        const ctx = `pipelines[${idx}]`;
        if (typeof pipe.id !== 'string' || !ID_RE.test(pipe.id)) err(`${ctx}.id invalid`);
        else if (globalIds.pipelineIds.has(pipe.id)) err(`duplicate pipeline id "${pipe.id}"`);
        else globalIds.pipelineIds.add(pipe.id);

        if (typeof pipe.name !== 'string' || !pipe.name.trim()) err(`${ctx}.name required`);
        if (typeof pipe.nameZh !== 'string' || !pipe.nameZh.trim()) err(`${ctx}.nameZh required`);
        if (!Array.isArray(pipe.steps) || pipe.steps.length === 0) {
          err(`${ctx}.steps must be a non-empty array`);
        } else {
          for (const [sIdx, step] of pipe.steps.entries()) {
            if (!ALLOWED_PIPELINE_OPS.has(step.op)) {
              err(`${ctx}.steps[${sIdx}].op unsupported: "${step.op}"`);
            }
          }
        }
      }
    }
  }

  return errors;
}

function main() {
  // Verify schema.json itself is valid JSON
  JSON.parse(readFileSync(SCHEMA_PATH, 'utf8'));

  const files = readdirSync(TEMPLATES_DIR)
    .filter((f) => f.endsWith('.json') && f !== 'schema.json')
    .sort();

  if (files.length === 0) {
    console.error('No template packs found in templates/');
    process.exit(1);
  }

  const globalIds = {
    packIds: new Set(),
    ruleIds: new Set(),
    snippetIds: new Set(),
    triggers: new Set(),
    pipelineIds: new Set(),
  };

  let allErrors = [];
  let totalRules = 0;
  let totalSnippets = 0;
  let totalPipelines = 0;

  for (const file of files) {
    const raw = readFileSync(join(TEMPLATES_DIR, file), 'utf8');
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      allErrors.push(`${file}: invalid JSON (${e.message})`);
      continue;
    }

    const errors = validatePack(file, parsed, globalIds);
    allErrors.push(...errors);

    if (errors.length === 0) {
      const r = parsed.smartRules.length;
      const s = parsed.snippets.length;
      const p = parsed.pipelines?.length || 0;
      totalRules += r;
      totalSnippets += s;
      totalPipelines += p;
      console.log(`PASS  templates/${file}  (${r} smart rules, ${s} snippets, ${p} pipelines)`);
    }
  }

  if (allErrors.length > 0) {
    console.error('\nTemplate validation failed:');
    for (const msg of allErrors) {
      console.error(`  - ${msg}`);
    }
    process.exit(1);
  }

  console.log(
    `\nAll ${files.length} template packs valid (${totalRules} rules, ${totalSnippets} snippets, ${totalPipelines} pipelines).`,
  );
}

main();
