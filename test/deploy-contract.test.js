// Deployment rules Vercel enforces only at deploy time, checked here so a
// breaking change fails `npm test` instead of the production deploy.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

// Vercel's Node runtime validates the entrypoint's exports and captures its
// listen() call: a named-only export is rejected, and a default-exported
// Server fails at boot.
function entrypointExports(source) {
  const found = [];
  source.split('\n').forEach((line, i) => {
    if (/^\s*export\b/.test(line) || /\bmodule\.exports\b|^\s*exports\.\w+\s*=/.test(line)) found.push(`${i + 1}: ${line.trim()}`);
  });
  return found;
}

test('src/server.js, the Vercel entrypoint, exports nothing', () => {
  assert.deepEqual(entrypointExports(read('src/server.js')), [],
    'src/server.js must stay a side-effect-only module: Vercel rejects an entrypoint with exports. Move the export to another module.');
});

test('entrypoint check rejects an export', () => {
  assert.equal(entrypointExports('const server = createServer();\nexport default server;\n').length, 1);
  assert.equal(entrypointExports('export { handler };').length, 1);
  assert.deepEqual(entrypointExports('// export is only a word here\nserver.listen(3000);'), []);
});

// vercel.json's schema sets additionalProperties: false, so a comment key
// such as "//" fails the deploy before any build runs.
const VERCEL_KEYS = new Set([
  '$schema', 'alias', 'build', 'buildCommand', 'builds', 'bunVersion', 'cleanUrls', 'crons', 'devCommand', 'env',
  'fluid', 'framework', 'functions', 'git', 'github', 'headers', 'ignoreCommand', 'images', 'installCommand', 'name',
  'outputDirectory', 'public', 'redirects', 'regions', 'functionFailoverRegions', 'rewrites', 'routes', 'scope',
  'trailingSlash', 'version',
]);

function vercelConfigProblems(config) {
  const problems = Object.keys(config).filter((key) => !VERCEL_KEYS.has(key)).map((key) => `unknown top-level key "${key}"`);
  const walk = (value, path) => {
    if (!value || typeof value !== 'object') return;
    for (const [key, child] of Object.entries(value)) {
      if (/^(\/\/|#|_?comments?$)/i.test(key)) problems.push(`comment key "${key}" at ${path || '(root)'}`);
      walk(child, path ? `${path}.${key}` : key);
    }
  };
  walk(config, '');
  return problems;
}

test('vercel.json holds only schema keys and no comments', () => {
  assert.deepEqual(vercelConfigProblems(JSON.parse(read('vercel.json'))), [],
    'vercel.json takes no comments or unknown keys (its schema rejects them and the deploy fails). Put the reason in the commit message.');
});

test('vercel.json check rejects a comment key and an unknown key', () => {
  assert.match(vercelConfigProblems({ '//': 'why', crons: [] }).join(), /comment key/);
  assert.match(vercelConfigProblems({ functions: { 'src/server.js': { '// note': 1 } } }).join(), /comment key/);
  assert.match(vercelConfigProblems({ cron: [] }).join(), /unknown top-level key "cron"/);
});

// Vercel skips a build when ignoreCommand exits 0. Previews are skipped; the
// command matches preview rather than negating production, so a deployment
// with VERCEL_ENV unset still builds.
function ignoreOutcome(command, env) {
  const result = spawnSync('sh', ['-c', command], { env: { PATH: process.env.PATH, ...env } });
  return result.status === 0 ? 'skip' : 'build';
}

function ignoreProblems(command) {
  const cases = [['preview', 'skip'], ['production', 'build'], [undefined, 'build']];
  return cases.filter(([env, want]) => ignoreOutcome(command, env === undefined ? {} : { VERCEL_ENV: env }) !== want)
    .map(([env, want]) => `VERCEL_ENV=${env ?? '(unset)'} should ${want}`);
}

test('ignoreCommand skips previews and builds production and an unset environment', () => {
  const { ignoreCommand } = JSON.parse(read('vercel.json'));
  assert.deepEqual(ignoreProblems(ignoreCommand), [],
    'vercel.json ignoreCommand must exit 0 only for VERCEL_ENV=preview: match preview, never negate production.');
});

test('ignoreCommand check rejects a command that negates production', () => {
  assert.deepEqual(ignoreProblems('[ "$VERCEL_ENV" != production ]'), ['VERCEL_ENV=(unset) should build']);
});

// A native dependency broke the first deploy: its install script never ran on
// Vercel. The server's runtime dependencies stay pure JS or HTTP drivers.
function nativeRuntimeDependencies(lock) {
  const packages = lock.packages;
  const resolve = (name, from) => {
    let base = from;
    for (;;) {
      const key = `${base ? `${base}/` : ''}node_modules/${name}`;
      if (packages[key]) return key;
      if (!base) return null;
      const i = base.lastIndexOf('/node_modules/');
      base = i >= 0 ? base.slice(0, i) : '';
    }
  };
  const seen = new Set();
  const stack = Object.keys(packages[''].dependencies ?? {}).map((name) => [name, '']);
  while (stack.length) {
    const [name, from] = stack.pop();
    const key = resolve(name, from);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const meta = packages[key];
    for (const dep of Object.keys({ ...meta.dependencies, ...meta.optionalDependencies })) stack.push([dep, key]);
  }
  return [...seen].filter((key) => packages[key].hasInstallScript || packages[key].os || packages[key].cpu || packages[key].gypfile);
}

test('the server\'s runtime dependencies are pure JS', () => {
  assert.deepEqual(nativeRuntimeDependencies(JSON.parse(read('package-lock.json'))), [],
    'A runtime dependency has an install script or a platform binary; Vercel never runs install scripts. Use a pure-JS or HTTP driver.');
});

test('native dependency check rejects an install script in the runtime tree', () => {
  const lock = { packages: {
    '': { dependencies: { db: '^1' } },
    'node_modules/db': { dependencies: { bindings: '^1' } },
    'node_modules/bindings': { hasInstallScript: true },
    'node_modules/dev-only': { hasInstallScript: true },
  } };
  assert.deepEqual(nativeRuntimeDependencies(lock), ['node_modules/bindings']);
});
