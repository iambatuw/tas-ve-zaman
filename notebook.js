const storageKey = 'tas-ve-zaman/notebook-v1';
const notebookSection = document.querySelector('#defter');
const notebookList = document.querySelector('#notebook-stops');
const notebookEmpty = document.querySelector('#notebook-empty');
const notebookStatus = document.querySelector('#notebook-status');
const notebookSummary = document.querySelector('#notebook-summary');
const notebookActions = document.querySelector('#notebook-actions');
const storageError = document.querySelector('#notebook-storage-error');
const navStopCount = document.querySelector('#nav-stop-count');
const shareToggle = document.querySelector('#trip-share');
const shareBox = document.querySelector('#trip-share-box');
const shareInput = document.querySelector('#trip-share-url');
const shareFeedback = document.querySelector('#trip-copy-feedback');
const sharedTrip = document.querySelector('#shared-trip');
const sharedList = document.querySelector('#shared-trip-stops');
const importTrip = document.querySelector('#import-trip');
let sharedIds = [];

function parseNotebook(raw) {
  let records;
  try {
    records = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(records)) return [];

  const valid = new Map();
  for (const record of records) {
    if (!record || !heritageStops.has(record.id) || valid.has(record.id)) continue;
    valid.set(record.id, { id: record.id, note: typeof record.note === 'string' ? record.note.slice(0, 600) : '' });
  }
  return [...valid.values()];
}

function readNotebook() {
  try {
    return parseNotebook(localStorage.getItem(storageKey));
  } catch {
    storageError.hidden = false;
    return [];
  }
}

let itinerary = readNotebook();

function saveNotebook() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(itinerary));
    storageError.hidden = true;
  } catch {
    storageError.hidden = false;
  }
}

function hasSavedStop(id) {
  return itinerary.some((entry) => entry.id === id);
}

function updateSaveControl(button) {
  const stop = heritageStops.get(button.dataset.saveStop);
  if (!stop) return;
  button.setAttribute('aria-pressed', String(hasSavedStop(stop.id)));
  button.setAttribute('aria-label', `Kaydet (${stop.name})`);
}

function makeSaveControl(id) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'save-stop';
  button.dataset.saveStop = id;
  button.textContent = 'Kaydet';
  updateSaveControl(button);
  return button;
}

function addStops(ids) {
  const additions = [...new Set(ids)].filter((id) => heritageStops.has(id) && !hasSavedStop(id));
  if (!additions.length) return;
  itinerary.push(...additions.map((id) => ({ id, note: '' })));
  saveNotebook();
  renderNotebook();
  notebookStatus.textContent = `${additions.length} durak deftere eklendi.`;
}

function makeTripAction(id, action, visibleText, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.tripAction = action;
  button.textContent = visibleText;
  button.setAttribute('aria-label', `${label} (${heritageStops.get(id).name})`);
  return button;
}

function updateNoteCopy(summary, printNote, note) {
  summary.textContent = note ? 'Notu düzenle' : 'Not ekle';
  printNote.textContent = note;
}

function makeNote(entry, stop) {
  const disclosure = document.createElement('details');
  const summary = document.createElement('summary');

  const label = document.createElement('label');
  const input = document.createElement('textarea');
  input.id = `not-${entry.id}`;
  input.rows = 2;
  input.maxLength = 600;
  input.value = entry.note;
  label.htmlFor = input.id;
  label.textContent = `${stop.name} için not`;
  const printNote = document.createElement('p');
  printNote.className = 'notebook-print-note';
  updateNoteCopy(summary, printNote, entry.note);

  input.addEventListener('input', () => {
    const current = itinerary.find(({ id }) => id === entry.id);
    if (!current) return;
    current.note = input.value;
    updateNoteCopy(summary, printNote, current.note);
    saveNotebook();
  });

  disclosure.append(summary, label, input);
  return [disclosure, printNote];
}

function makeNotebookRow(entry) {
  const stop = heritageStops.get(entry.id);
  const row = document.createElement('li');
  row.dataset.tripId = entry.id;

  const info = document.createElement('div');
  const link = makeStopControl(stop);
  link.className = 'notebook-stop-name';
  const city = document.createElement('p');
  city.textContent = stop.city;
  info.append(link, city, ...makeNote(entry, stop));

  const controls = document.createElement('div');
  controls.className = 'notebook-row-actions';
  controls.append(
    makeTripAction(entry.id, 'up', '↑', 'Yukarı taşı'),
    makeTripAction(entry.id, 'down', '↓', 'Aşağı taşı'),
    makeTripAction(entry.id, 'remove', 'Kaldır', 'Kaldır'),
  );
  row.append(info, controls);
  return row;
}

function syncNotebookRow(row, entry, index) {
  row.querySelector('[data-trip-action="up"]').disabled = index === 0;
  row.querySelector('[data-trip-action="down"]').disabled = index === itinerary.length - 1;
  const input = row.querySelector('textarea');
  if (input.value === entry.note) return;

  const { selectionStart, selectionEnd, selectionDirection } = input;
  input.value = entry.note;
  if (input === document.activeElement) input.setSelectionRange(selectionStart, selectionEnd, selectionDirection);
  updateNoteCopy(row.querySelector('summary'), row.querySelector('.notebook-print-note'), entry.note);
}

function focusNotebookStop(index) {
  const row = notebookList.children[Math.min(index, notebookList.children.length - 1)];
  (row?.querySelector('.notebook-stop-name') ?? notebookEmpty.querySelector('a')).focus();
}

function renderNotebookRows() {
  const focused = document.activeElement;
  const focusedRow = focused?.closest('#notebook-stops > li');
  const rows = new Map([...notebookList.children].map((row) => [row.dataset.tripId, row]));
  const previousIndex = [...rows.values()].indexOf(focusedRow);
  const savedIds = new Set(itinerary.map(({ id }) => id));
  for (const [id, row] of rows) {
    if (!savedIds.has(id)) row.remove();
  }

  itinerary.forEach((entry, index) => {
    const row = rows.get(entry.id) ?? makeNotebookRow(entry);
    syncNotebookRow(row, entry, index);
    const current = notebookList.children[index];
    if (current !== row) notebookList.insertBefore(row, current ?? null);
  });

  if (focusedRow && document.activeElement !== focused) {
    if (focused.isConnected && !focused.disabled) focused.focus({ preventScroll: true });
    else focusNotebookStop(previousIndex);
  }
}

function tripShareUrl() {
  const url = new URL(window.location.href);
  url.search = '';
  url.searchParams.set('rota', itinerary.map(({ id }) => id).join(','));
  url.hash = 'defter';
  return url.href;
}

function showShareBox(show) {
  shareBox.hidden = !show;
  shareToggle.setAttribute('aria-expanded', String(show));
  if (!show) return;
  shareInput.value = tripShareUrl();
  shareFeedback.textContent = 'Kişisel notların bağlantıya eklenmez.';
}

function renderNotebook() {
  const count = itinerary.length;
  notebookEmpty.hidden = count > 0;
  notebookActions.hidden = count === 0;
  navStopCount.hidden = count === 0;
  navStopCount.textContent = count;
  notebookSummary.textContent = count ? `${count} durak · Sırayı değiştir, not ekle veya rotayı paylaş.` : 'Kaydettiğin duraklar bu tarayıcıda saklanır.';
  renderNotebookRows();
  if (!shareBox.hidden) showShareBox(count > 0);
  document.querySelectorAll('button[data-save-stop]').forEach(updateSaveControl);
  document.dispatchEvent(new Event('notebookchange'));
}

function removeStop(index) {
  const [entry] = itinerary.splice(index, 1);
  saveNotebook();
  renderNotebook();
  notebookStatus.textContent = `${heritageStops.get(entry.id).name} defterden kaldırıldı.`;
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-save-stop]');
  if (!button) return;
  const id = button.dataset.saveStop;
  const index = itinerary.findIndex((entry) => entry.id === id);
  if (index < 0) addStops([id]);
  else removeStop(index);
});

notebookList.addEventListener('click', (event) => {
  const action = event.target.closest('[data-trip-action]')?.dataset.tripAction;
  if (!action) return;
  const id = event.target.closest('[data-trip-id]').dataset.tripId;
  const index = itinerary.findIndex((entry) => entry.id === id);
  if (index < 0) return;

  if (action === 'remove') {
    removeStop(index);
    focusNotebookStop(index);
    return;
  }

  const destination = index + (action === 'up' ? -1 : 1);
  if (destination < 0 || destination >= itinerary.length) return;
  const [entry] = itinerary.splice(index, 1);
  itinerary.splice(destination, 0, entry);
  saveNotebook();
  renderNotebook();
  const row = notebookList.children[destination];
  (row.querySelector(`[data-trip-action="${action}"]:enabled`) ?? row.querySelector('.notebook-stop-name')).focus();
  notebookStatus.textContent = `${heritageStops.get(id).name}, ${destination + 1}. durak.`;
});

shareToggle.addEventListener('click', () => showShareBox(shareBox.hidden));
document.querySelector('#trip-copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shareInput.value);
    shareFeedback.textContent = 'Rota bağlantısı kopyalandı.';
  } catch {
    shareInput.focus();
    shareInput.select();
    shareFeedback.textContent = 'Bağlantıyı seçili alandan kopyalayabilirsin.';
  }
});

function readSharedTrip() {
  const shared = new URLSearchParams(window.location.search).get('rota');
  sharedTrip.hidden = shared === null;
  if (shared === null) return;

  sharedIds = [...new Set(shared.split(','))].filter((id) => heritageStops.has(id));
  sharedList.replaceChildren(...sharedIds.map((id) => {
    const row = document.createElement('li');
    row.append(makeStopControl(heritageStops.get(id)));
    return row;
  }));
  sharedTrip.querySelector('h3').textContent = sharedIds.length ? 'Paylaşılan rota' : 'Bağlantıda geçerli bir durak bulunamadı';
  importTrip.hidden = !sharedIds.length;
}

function dismissSharedTrip() {
  const url = new URL(window.location.href);
  url.searchParams.delete('rota');
  try {
    history.replaceState(null, '', url);
  } catch {
    window.location.replace(url);
    return;
  }
  sharedTrip.hidden = true;
  if (!shareBox.hidden) showShareBox(itinerary.length > 0);
  (itinerary.length ? shareToggle : notebookEmpty.querySelector('a')).focus();
}

importTrip.addEventListener('click', () => {
  addStops(sharedIds);
  dismissSharedTrip();
});
document.querySelector('#dismiss-trip').addEventListener('click', dismissSharedTrip);
document.querySelector('#trip-print').addEventListener('click', () => {
  document.body.classList.add('print-notebook');
  window.print();
});
window.addEventListener('afterprint', () => document.body.classList.remove('print-notebook'));
window.addEventListener('storage', (event) => {
  if (event.key !== storageKey && event.key !== null) return;
  itinerary = parseNotebook(event.newValue);
  renderNotebook();
});

readSharedTrip();
renderNotebook();
notebookSection.hidden = false;
