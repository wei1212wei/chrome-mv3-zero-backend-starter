import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditExtensionDir } from './preflight.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('bundled extension/ starter passes MV3 preflight with zero errors and zero warnings', () => {
  const res = auditExtensionDir(path.join(repoRoot, 'extension'));
  assert.equal(res.ok, true, `Unexpected errors: ${res.errors.join('; ')}`);
  assert.equal(res.errors.length, 0);
  assert.equal(res.warnings.length, 0);
});

test('preflight catches MV2 manifest, inline <script>, eval(), and warns on <all_urls>', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mv3-preflight-'));
  try {
    fs.writeFileSync(path.join(tmp, 'manifest.json'), JSON.stringify({
      manifest_version: 2,
      name: 'Risky Ext',
      version: 'bad-ver',
      description: 'Test',
      host_permissions: ['<all_urls>'],
      permissions: ['tabs'],
    }));
    fs.writeFileSync(path.join(tmp, 'popup.html'), '<button onclick="x()">Hi</button><script>alert(1)</script>');
    fs.writeFileSync(path.join(tmp, 'bad.js'), 'const fn = eval("1+1");');

    const res = auditExtensionDir(tmp);
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.includes('manifest_version must be 3')));
    assert.ok(res.errors.some((e) => e.includes('Invalid version')));
    assert.ok(res.errors.some((e) => e.includes('inline <script>')));
    assert.ok(res.errors.some((e) => e.includes('inline event handler')));
    assert.ok(res.errors.some((e) => e.includes('eval()')));
    assert.ok(res.warnings.some((w) => w.includes('<all_urls>')));
    assert.ok(res.warnings.some((w) => w.includes('"tabs"')));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
