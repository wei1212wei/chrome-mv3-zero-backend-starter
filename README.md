# Chrome MV3 Zero-Backend Extension Starter Kit (MIT)

[![CI](https://github.com/wei1212wei/chrome-mv3-zero-backend-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/wei1212wei/chrome-mv3-zero-backend-starter/actions/workflows/ci.yml)

Clean, review-friendly **Chrome Extension Manifest V3** starter repository with zero build steps, zero third-party runtime dependencies, a ready-to-host GitHub Pages `privacy.html`, and an automated Node **CWS Preflight Auditor** (`scripts/preflight.mjs`) that catches common Chrome Web Store rejections before you zip and upload.

- **Free Companion Chrome Web Store Launch Suite (100% Browser-Local, Zero Uploads):**
  1. [Chrome MV3 & Yellow Argon Manifest Checker](https://wei1212wei.github.io/chrome-mv3-manifest-checker/)
  2. [Chrome Web Store Privacy Policy (`privacy.html`) Generator](https://wei1212wei.github.io/chrome-extension-privacy-generator/)
  3. [Chrome Web Store Icon (16/32/48/128px ZIP) & 1280×800 Promo Tile Generator](https://wei1212wei.github.io/chrome-store-asset-generator/)
- **All 27 Free Zero-Backend Tools:** https://wei1212wei.github.io/

---

## What's Included

| Path | Purpose |
| :--- | :--- |
| `extension/manifest.json` | Minimal MV3 manifest (`activeTab` + `storage` only — avoids `<all_urls>` / "Yellow Argon" broad-host review delays) |
| `extension/service-worker.js` | Stateless MV3 service worker (persists state via `chrome.storage.local`, safe across worker suspension) |
| `extension/popup.html` & `extension/popup.js` | CSP-clean popup UI (zero inline scripts or `eval()`, strict `textContent` rendering) |
| `docs/privacy.html` | Ready-to-host GitHub Pages privacy policy complying with Chrome Web Store Limited Use disclosure requirements |
| `scripts/preflight.mjs` | Zero-dependency CLI preflight linter auditing `manifest.json`, CSP inline scripts, missing icon declarations, and broad permissions |
| `scripts/preflight.test.mjs` | Node built-in `node:test` suite verifying both clean passes and rejection catches |

---

## 60-Second Quickstart

```bash
# 1. Clone the starter
git clone https://github.com/wei1212wei/chrome-mv3-zero-backend-starter.git my-extension
cd my-extension

# 2. Generate 16/32/48/128px icons into extension/icons/ using our free local ZIP tool:
#    https://wei1212wei.github.io/chrome-store-asset-generator/

# 3. Run the built-in Chrome Web Store preflight check & unit tests (Node 18+)
node scripts/preflight.mjs extension
node --test scripts/preflight.test.mjs
```

Load `extension/` in `chrome://extensions` with **Developer mode** enabled to test immediately.

---

## Zero-Dependency MIT Starter Suite (All Green CI)

| Repository | What it solves |
| :--- | :--- |
| [git-agent-hooks](https://github.com/wei1212wei/git-agent-hooks) | Native Git `pre-commit` & `pre-push` guardrails (zero Husky) blocking `.env`/secrets/conflicts & direct pushes to `main` across Claude Code, Cursor, Codex & terminals |
| [claude-code-guardrails-kit](https://github.com/wei1212wei/claude-code-guardrails-kit) | Hardened `.claude/settings.json` + fail-closed `guard-bash.sh` & branch-aware `guard-main-push.sh` (`v1.0.1`) |
| [mcp-server-minimal-starter](https://github.com/wei1212wei/mcp-server-minimal-starter) | Pure Node 18+ JSON-RPC 2.0 stdio MCP server (`0` npm deps) with E2E stdio tests |
| [llm-prompt-eval-starter](https://github.com/wei1212wei/llm-prompt-eval-starter) | Zero-dep LLM prompt regression runner with hard-fail `assert` vs soft `warn` severities (`v1.1.0`) |
| [ai-context-budget-cli](https://github.com/wei1212wei/ai-context-budget-cli) | Terminal & CI repo token budget, agent-rule bloat & secret-leak auditor |
| [chrome-mv3-zero-backend-starter](https://github.com/wei1212wei/chrome-mv3-zero-backend-starter) | Review-friendly Chrome MV3 boilerplate + `privacy.html` + CWS preflight CLI |

---

## Shipping a Paid Chrome Extension? (Gumroad License Verification + Offline Bundler)

When you're ready to monetize your Manifest V3 extension without running a backend server, check out our **[Zero-Backend Indie Shipping Kit](https://weiwave3.gumroad.com/l/zero-backend-kit/LAUNCH25)** (**$6.75 one-time** — 25% off $9 with code `LAUNCH25`):
- Drop-in **Gumroad license-key verification module** with local `chrome.storage.local` caching & grace period
- Full **17-file MIT production kit** (5/5 automated tests passing)
- Single-file offline HTML bundler + CWS submission & Privacy Tab checklist

*(Free `$0+` Starter Pack also available at https://weiwave3.gumroad.com/l/dpxrvc)*

## License
MIT — free for personal and commercial Chrome extensions.
