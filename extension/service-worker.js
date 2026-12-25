// Stateless Manifest V3 Service Worker (safe across idle suspension)

chrome.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason === 'install') {
    const existing = await chrome.storage.local.get(['notes', 'installDate']);
    if (!existing.installDate) {
      await chrome.storage.local.set({
        notes: [],
        installDate: new Date().toISOString(),
      });
    }
  }
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg && msg.type === 'PING') {
    sendResponse({ ok: true, ts: Date.now() });
  }
  return false;
});
