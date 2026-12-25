// CSP-compliant MV3 Popup Script (no inline handlers, strict textContent rendering)

const input = document.getElementById('noteInput');
const saveBtn = document.getElementById('saveBtn');
const listEl = document.getElementById('noteList');

async function renderNotes() {
  const { notes = [] } = await chrome.storage.local.get(['notes']);
  listEl.innerHTML = '';
  for (const text of notes.slice(-5).reverse()) {
    const li = document.createElement('li');
    li.textContent = text;
    listEl.appendChild(li);
  }
}

saveBtn.addEventListener('click', async () => {
  const val = input.value.trim();
  if (!val) return;
  const { notes = [] } = await chrome.storage.local.get(['notes']);
  notes.push(val);
  await chrome.storage.local.set({ notes: notes.slice(-50) });
  input.value = '';
  await renderNotes();
});

renderNotes();
