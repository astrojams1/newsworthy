// Agent-facing markdown (AGENTS.md, the docs and skills it points to) must
// point at things that exist: a dangling link sends an agent to nothing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

// Ledgers, run logs, evaluations, research output, verification records and
// the facts file are records, not instructions; they are left out.
const RECORDS = /(^|\/)(ledger|runs)\.md$|^docs\/(prompt-evaluations|user-research|copy-reviews|caller-reviews|growth|caller-trials|story-updates)\/|^docs\/(facts|accessibility-verification)\.md$/;

function walk(dir) {
  return readdirSync(path.join(root, dir)).flatMap((name) => {
    const rel = path.posix.join(dir, name);
    return statSync(path.join(root, rel)).isDirectory() ? walk(rel) : [rel];
  });
}

const agentDocs = [
  ...readdirSync(root).filter((name) => name.endsWith('.md')),
  ...readdirSync(path.join(root, 'docs')).filter((name) => name.endsWith('.md')).map((name) => `docs/${name}`),
  'design/README.md',
  ...walk('.agents/skills').filter((file) => file.endsWith('.md')),
  ...walk('skills').filter((file) => file.endsWith('.md')),
].filter((file) => !RECORDS.test(file));

// GitHub's heading anchors: lower case, punctuation dropped, spaces to hyphens,
// repeats numbered.
function anchors(markdown) {
  const seen = new Map();
  const found = new Set();
  let fenced = false;
  for (const line of markdown.split('\n')) {
    if (/^\s*```/.test(line)) fenced = !fenced;
    const heading = !fenced && line.match(/^#{1,6}\s+(.*?)\s*#*\s*$/);
    if (!heading) continue;
    const text = heading[1].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '');
    const slug = text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '').replace(/ /g, '-');
    const n = seen.get(slug) ?? 0;
    seen.set(slug, n + 1);
    found.add(n ? `${slug}-${n}` : slug);
  }
  return found;
}

// Relative links outside code; web links and mail are not checked.
function links(markdown) {
  const out = [];
  let fenced = false;
  markdown.split('\n').forEach((line, i) => {
    if (/^\s*```/.test(line)) { fenced = !fenced; return; }
    if (fenced) return;
    const prose = line.replace(/`[^`]*`/g, '');
    for (const match of prose.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      if (!/^[a-z][a-z0-9+.-]*:/i.test(match[1])) out.push({ line: i + 1, target: match[1] });
    }
  });
  return out;
}

const submoduleReady = existsSync(path.join(root, 'vendor/skills/skills'));

function brokenLinks(file, markdown, exists = (p) => existsSync(p), read = (p) => readFileSync(p, 'utf8')) {
  const broken = [];
  for (const { line, target } of links(markdown)) {
    const [rawPath, anchor] = target.split('#');
    const resolved = rawPath ? path.resolve(path.dirname(path.join(root, file)), decodeURIComponent(rawPath)) : path.join(root, file);
    const rel = path.relative(root, resolved);
    if (rel.startsWith('vendor/skills/') && !submoduleReady) continue;
    if (!exists(resolved)) { broken.push(`${file}:${line} → ${target} (no such file)`); continue; }
    if (anchor && resolved.endsWith('.md') && !anchors(read(resolved)).has(anchor)) {
      broken.push(`${file}:${line} → ${target} (no such heading)`);
    }
  }
  return broken;
}

test('there are agent-facing docs to check', () => {
  assert.ok(agentDocs.includes('AGENTS.md') && agentDocs.some((file) => file.startsWith('.agents/skills/')));
});

test('relative links in agent-facing markdown resolve', () => {
  const broken = agentDocs.flatMap((file) => brokenLinks(file, readFileSync(path.join(root, file), 'utf8')));
  assert.deepEqual(broken, [], 'Fix or remove each dangling link (a renamed heading changes its anchor).');
});

test('link check rejects a missing file and a missing heading', () => {
  const doc = 'See [the guide](docs/missing.md) and [rules](PROMPT-RULES.md#no-such-heading).';
  const broken = brokenLinks('AGENTS.md', doc);
  assert.equal(broken.length, 2);
  assert.match(broken[0], /no such file/);
  assert.match(broken[1], /no such heading/);
  assert.deepEqual(brokenLinks('AGENTS.md', '`[not a link](nowhere.md)` and [web](https://example.com/x.md)'), []);
});

// AGENTS.md is loaded in every session and points with backticked paths, so
// those must exist too. Absolute paths (other checkouts on the Mac) and
// placeholders such as `<task-name>` are skipped.
function missingPaths(markdown, exists = (p) => existsSync(path.join(root, p))) {
  const missing = [];
  let fenced = false;
  markdown.split('\n').forEach((line, i) => {
    if (/^\s*```/.test(line)) { fenced = !fenced; return; }
    if (fenced) return;
    for (const [, token] of line.matchAll(/`([^`\s]+)`/g)) {
      const repoPath = /^[\w.-]+(\/[\w.@-]+)*(\.[a-z]{1,5}|\/)$/i.test(token) && (token.includes('/') || /\.md$/.test(token));
      if (repoPath && !/^(origin|https?:)/.test(token) && !exists(token)) missing.push(`AGENTS.md:${i + 1} ${token}`);
    }
  });
  return missing;
}

test('paths AGENTS.md names exist', () => {
  assert.deepEqual(missingPaths(readFileSync(path.join(root, 'AGENTS.md'), 'utf8')), [],
    'AGENTS.md names a path that does not exist: update or remove the pointer.');
});

test('path check rejects a missing path and skips placeholders', () => {
  const doc = 'See `docs/gone.md`, `PROMPT-RULES.md`, `.worktrees/<task-name>/` and `/Volumes/ssd/x.md`.';
  assert.deepEqual(missingPaths(doc), ['AGENTS.md:1 docs/gone.md']);
});

// The skills table in AGENTS.md is how a session finds the repository skills:
// it names every one, and only ones that exist.
function skillTableProblems(markdown, skills) {
  const named = new Set([...markdown.matchAll(/`(newsworthy-[a-z-]+)`/g)].map((match) => match[1]));
  return [
    ...skills.filter((name) => !named.has(name)).map((name) => `${name} is not in AGENTS.md`),
    ...[...named].filter((name) => !skills.includes(name)).map((name) => `${name} is in AGENTS.md but not .agents/skills`),
  ];
}

test('AGENTS.md lists every repository skill', () => {
  const skills = readdirSync(path.join(root, '.agents/skills')).filter((name) => existsSync(path.join(root, '.agents/skills', name, 'SKILL.md')));
  assert.deepEqual(skillTableProblems(readFileSync(path.join(root, 'AGENTS.md'), 'utf8'), skills), [],
    'Add each skill in .agents/skills to the "Repository skills" table in AGENTS.md, and remove rows for skills that are gone.');
});

test('skill table check rejects a missing and a stale row', () => {
  assert.deepEqual(skillTableProblems('| x | `newsworthy-old` |', ['newsworthy-new']),
    ['newsworthy-new is not in AGENTS.md', 'newsworthy-old is in AGENTS.md but not .agents/skills']);
});

test('heading anchors follow GitHub', () => {
  const found = anchors('# Release Newsworthy with Expo\n## Local iOS release\n### Google Play\n## Push — notes\n## Push — notes');
  for (const slug of ['release-newsworthy-with-expo', 'local-ios-release', 'google-play', 'push--notes', 'push--notes-1']) {
    assert.ok(found.has(slug), slug);
  }
});

// Test counts go stale the next time a test is added.
const TEST_COUNT = /\b\d[\d,]*\s+(?:\w+\s+)?tests?\s+(?:passed|pass|ran)\b|\b(?:npm test|test:design):?\s+\d+(?:\/\d+)?\b/i;

test('agent-facing docs record no test counts', () => {
  const found = agentDocs.filter((file) => TEST_COUNT.test(readFileSync(path.join(root, file), 'utf8')));
  assert.deepEqual(found, [], 'Do not record test counts in agent-facing docs; they go stale. Name the command instead.');
});

test('test count check rejects a recorded count', () => {
  assert.match('TypeScript and 175 repository tests passed', TEST_COUNT);
  assert.match('npm test: 189/189', TEST_COUNT);
  assert.doesNotMatch('Run npm test before pushing.', TEST_COUNT);
});
