#!/usr/bin/env node
/**
 * Zero-dependency validator for ClipHelper AI Agent Skills (`skills/*`).
 *
 * Checks every `skills/<name>/SKILL.md` for:
 *   1. Valid YAML frontmatter containing kebab-case `name` (matching directory) and `description`.
 *   2. Non-empty, structured Markdown instructions.
 *   3. Valid relative Markdown links (every referenced local file exists).
 *   4. Zero domestic competitor mentions across all files under `skills/`.
 */

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SKILLS_DIR = resolve(__dirname, '../skills');

const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MD_LINK_RE = /\[[^\]]*\]\(([^)]+)\)/g;

// Encoded domestic competitor blocklist so self-scans stay clean while enforcing zero friction.
const BLOCKED_TERMS = [
  'RWNvUGFzdGU=',
  'UGFzdGVOb3c=',
  'Q2xlYW5DbGlw',
  'dVRvb2xz',
].map((b64) => Buffer.from(b64, 'base64').toString('utf8'));
const BLOCKED_RE = new RegExp(`\\b(?:${BLOCKED_TERMS.join('|')})\\b`, 'i');

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { error: 'missing YAML frontmatter delimited by ---' };
  }

  const yamlBlock = match[1];
  const body = match[2];
  const fields = {};

  let currentKey = null;
  for (const line of yamlBlock.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const kv = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      let val = kv[2].trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (val === '|' || val === '>') {
        fields[currentKey] = '';
      } else {
        fields[currentKey] = val;
      }
    } else if (currentKey && /^\s+/.test(line)) {
      fields[currentKey] = `${fields[currentKey] ? `${fields[currentKey]} ` : ''}${line.trim()}`;
    } else {
      return { error: `malformed frontmatter line: "${line}"` };
    }
  }

  return { fields, body };
}

function stripFencedCodeBlocks(markdown) {
  return markdown.replace(/```[\s\S]*?```/g, '');
}

function collectMarkdownFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...collectMarkdownFiles(fullPath));
    } else if (entry.endsWith('.md')) {
      results.push(fullPath);
    }
  }
  return results;
}

function validateRelativeLinks(filePath, markdown, errors) {
  const cleaned = stripFencedCodeBlocks(markdown);
  const baseDir = dirname(filePath);
  const checkedLinks = [];

  for (const match of cleaned.matchAll(MD_LINK_RE)) {
    const rawTarget = match[1].trim().split(/\s+/)[0];
    if (
      !rawTarget ||
      rawTarget.startsWith('http://') ||
      rawTarget.startsWith('https://') ||
      rawTarget.startsWith('mailto:') ||
      rawTarget.startsWith('#')
    ) {
      continue;
    }

    const relativePart = rawTarget.split('#')[0].split('?')[0];
    if (!relativePart) continue;

    const targetPath = resolve(baseDir, relativePart);
    checkedLinks.push(relativePart);
    if (!existsSync(targetPath)) {
      errors.push(`${filePath}: broken relative link "${rawTarget}" (resolved to ${targetPath})`);
    }
  }

  return checkedLinks;
}

function main() {
  if (!existsSync(SKILLS_DIR)) {
    console.error('Missing skills/ directory.');
    process.exit(1);
  }

  const skillDirs = readdirSync(SKILLS_DIR)
    .filter((entry) => statSync(join(SKILLS_DIR, entry)).isDirectory())
    .sort();

  if (skillDirs.length === 0) {
    console.error('No skill directories found in skills/');
    process.exit(1);
  }

  const errors = [];
  const seenNames = new Set();
  let totalRefs = 0;

  for (const dirName of skillDirs) {
    const skillDir = join(SKILLS_DIR, dirName);
    const skillFile = join(skillDir, 'SKILL.md');
    const relSkillFile = `skills/${dirName}/SKILL.md`;
    const localErrors = [];

    if (!existsSync(skillFile)) {
      localErrors.push(`${relSkillFile}: missing required SKILL.md`);
      errors.push(...localErrors);
      continue;
    }

    const raw = readFileSync(skillFile, 'utf8');
    const parsed = parseFrontmatter(raw);
    if (parsed.error) {
      localErrors.push(`${relSkillFile}: ${parsed.error}`);
    } else {
      const { fields, body } = parsed;
      const name = (fields.name || '').trim();
      const description = (fields.description || '').trim();

      if (!name) {
        localErrors.push(`${relSkillFile}: frontmatter missing required "name"`);
      } else {
        if (!NAME_RE.test(name)) {
          localErrors.push(`${relSkillFile}: frontmatter "name" ("${name}") must be lowercase kebab-case`);
        }
        if (name !== dirName) {
          localErrors.push(`${relSkillFile}: frontmatter "name" ("${name}") must match directory name "${dirName}"`);
        }
        if (seenNames.has(name)) {
          localErrors.push(`${relSkillFile}: duplicate skill name "${name}"`);
        }
        seenNames.add(name);
      }

      if (!description || description.length < 40) {
        localErrors.push(`${relSkillFile}: frontmatter "description" must be at least 40 characters`);
      } else if (description.length > 1024) {
        localErrors.push(`${relSkillFile}: frontmatter "description" exceeds 1024 characters (${description.length})`);
      }

      const trimmedBody = body.trim();
      if (trimmedBody.length < 200) {
        localErrors.push(`${relSkillFile}: instruction body is too short (${trimmedBody.length} chars)`);
      }
      if (!/^#\s+\S+/m.test(trimmedBody)) {
        localErrors.push(`${relSkillFile}: instruction body must contain a top-level Markdown heading`);
      }
    }

    // Validate links & zero competitor friction across SKILL.md and any nested reference docs.
    const mdFiles = collectMarkdownFiles(skillDir);
    let refCount = 0;
    let linkCount = 0;

    for (const mdFile of mdFiles) {
      const content = readFileSync(mdFile, 'utf8');
      if (mdFile !== skillFile) refCount += 1;

      const links = validateRelativeLinks(mdFile, content, localErrors);
      linkCount += links.length;

      const blocked = content.match(BLOCKED_RE);
      if (blocked) {
        localErrors.push(`${mdFile}: disallowed competitor mention detected ("${blocked[0]}")`);
      }
    }

    totalRefs += refCount;

    if (localErrors.length === 0) {
      console.log(`PASS  ${relSkillFile}  (${refCount} reference doc(s), ${linkCount} relative link(s) verified)`);
    } else {
      errors.push(...localErrors);
    }
  }

  // Also validate skills/README.md links and zero competitor friction.
  const skillsReadme = join(SKILLS_DIR, 'README.md');
  if (!existsSync(skillsReadme)) {
    errors.push('skills/README.md: missing skills catalog README');
  } else {
    const readmeContent = readFileSync(skillsReadme, 'utf8');
    validateRelativeLinks(skillsReadme, readmeContent, errors);
    const blocked = readmeContent.match(BLOCKED_RE);
    if (blocked) {
      errors.push(`skills/README.md: disallowed competitor mention detected ("${blocked[0]}")`);
    }
  }

  if (errors.length > 0) {
    console.error('\nSkill validation failed:');
    for (const msg of errors) {
      console.error(`  - ${msg}`);
    }
    process.exit(1);
  }

  console.log(`\nAll ${skillDirs.length} skills valid (${totalRefs} reference doc(s) verified, 0 hygiene issues).`);
}

main();
