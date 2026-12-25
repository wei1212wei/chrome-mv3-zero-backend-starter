#!/usr/bin/env node
// Zero-dependency Chrome Web Store Manifest V3 Preflight Auditor (MIT License)

import fs from 'node:fs';
import path from 'node:path';

const HIGH_RISK_PERMS = new Set([
  'tabs', 'history', 'cookies', 'webRequest', 'webRequestBlocking',
  'debugger', 'management', 'nativeMessaging', 'clipboardRead',
]);

export function auditExtensionDir(extDir) {
  const errors = [];
  const warnings = [];
  const manifestPath = path.join(extDir, 'manifest.json');

  if (!fs.existsSync(manifestPath)) {
    return { ok: false, errors: ['Missing manifest.json in ' + extDir], warnings };
  }

  let m;
  try {
    m = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch (err) {
    return { ok: false, errors: ['Invalid JSON in manifest.json: ' + err.message], warnings };
  }

  if (m.manifest_version !== 3) {
    errors.push(`manifest_version must be 3 (found ${m.manifest_version}).`);
  }
  if (!m.name || String(m.name).length > 75) {
    errors.push('name is required and must be <= 75 characters for Chrome Web Store.');
  }
  if (!m.description || String(m.description).length > 132) {
    errors.push('description is required and must be <= 132 characters for Chrome Web Store.');
  }
  if (!m.version || !/^\d+(\.\d+){0,3}$/.test(String(m.version))) {
    errors.push(`Invalid version "${m.version}" — must be 1 to 4 dot-separated integers.`);
  }

  // Broad host permissions check ("Yellow Argon" review delay risk)
  const hosts = Array.isArray(m.host_permissions) ? m.host_permissions : [];
  if (hosts.some((h) => /<all_urls>|\*:\/\/\*\//.test(String(h)))) {
    warnings.push('Broad host_permissions (<all_urls> or *://*/*) triggers extended CWS manual review. Prefer activeTab when possible.');
  }

  // High-risk permissions warning
  const perms = Array.isArray(m.permissions) ? m.permissions : [];
  for (const p of perms) {
    if (HIGH_RISK_PERMS.has(p)) {
      warnings.push(`Permission "${p}" requires a clear single-purpose justification in CWS Privacy Practices.`);
    }
  }

  // Required icon sizes check
  const icons = m.icons || {};
  for (const sz of ['16', '48', '128']) {
    if (!icons[sz]) {
      warnings.push(`Missing recommended icons.${sz} entry in manifest.json.`);
    }
  }

  // Scan local HTML/JS files for MV3 CSP violations (inline scripts, eval, remote <script src="https://...">)
  const files = fs.readdirSync(extDir);
  for (const f of files) {
    const full = path.join(extDir, f);
    if (!fs.statSync(full).isFile()) continue;
    if (f.endsWith('.html')) {
      const html = fs.readFileSync(full, 'utf8');
      if (/<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?\S/i.test(html)) {
        errors.push(`MV3 CSP violation: inline <script> block detected in ${f}. Move JS to an external file.`);
      }
      if (/<script[^>]+src=["']https?:\/\//i.test(html)) {
        errors.push(`MV3 violation: remotely hosted script detected in ${f}. Bundle all code inside the extension.`);
      }
      if (/\son[a-z]+\s*=/i.test(html)) {
        errors.push(`MV3 CSP violation: inline event handler (onclick=...) detected in ${f}. Use addEventListener.`);
      }
    }
    if (f.endsWith('.js')) {
      const js = fs.readFileSync(full, 'utf8');
      if (/\beval\s*\(|new\s+Function\s*\(/.test(js)) {
        errors.push(`MV3 CSP violation: eval() or new Function() detected in ${f}.`);
      }
    }
  }

  return { ok: errors.length === 0, errors, warnings };
}

// CLI entrypoint when executed directly
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  const target = process.argv[2] || 'extension';
  const res = auditExtensionDir(path.resolve(target));
  console.log(`CWS MV3 Preflight Audit: ${target}`);
  if (res.errors.length) {
    console.error('ERRORS:');
    res.errors.forEach((e) => console.error('  ✗ ' + e));
  }
  if (res.warnings.length) {
    console.warn('WARNINGS:');
    res.warnings.forEach((w) => console.warn('  ⚠ ' + w));
  }
  if (res.ok) {
    console.log('✓ Preflight PASSED (0 blocking MV3 errors).');
  }
  process.exit(res.ok ? 0 : 1);
}
