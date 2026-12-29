const catalog = document.querySelector('#place-grid');
const search = document.querySelector('#place-search');
const regionFilter = document.querySelector('#region-filter');
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const timeline = document.querySelector('#timeline-list');
const credits = document.querySelector('#photo-credits');
const placeTemplate = document.querySelector('#place-template');
const dialog = document.querySelector('#place-dialog');
const detail = {
  image: document.querySelector('#detail-image'),
  title: document.querySelector('#detail-title'),
  location: document.querySelector('#detail-location'),
  period: document.querySelector('#detail-period'),
  year: document.querySelector('#detail-year'),
  text: document.querySelector('#detail-text'),
  look: document.querySelector('#detail-look'),
  source: document.querySelector('#detail-source'),
  map: document.querySelector('#detail-map'),
  mapLabel: document.querySelector('#detail-map-label'),
  secondMap: document.querySelector('#detail-map-second'),
  save: document.querySelector('#detail-save'),
};

let activeRegion = 'all';
let detailTrigger;
let detailNotebookIndex;

function normalizeSearch(value) {
  return value.toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('ı', 'i')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function usePlaceImage(image, place) {
  image.alt = place.alt;
  image.src = `assets/${place.id}.webp`;
}

function makeCard(place, index) {
  const card = placeTemplate.content.firstElementChild.cloneNode(true);
  const image = card.querySelector('img');
  if (index < 3) {
    image.loading = 'eager';
    image.fetchPriority = 'low';
  }
  usePlaceImage(image, place);
  card.querySelector('.place-location').textContent = `${place.city} · ${place.region}`;
  const button = card.querySelector('button');
  button.dataset.place = place.id;
  button.textContent = place.name;
  card.querySelector('.place-description').textContent = place.description;
  card.querySelector('.place-period').textContent = place.era;
  card.querySelector('.place-card-foot').append(makeSaveControl(place.id));
  return card;
}

function makeTimelineRow(place) {
  const row = document.createElement('li');
  const button = document.createElement('button');
  const date = document.createElement('span');
  const name = document.createElement('span');
  button.type = 'button';
  button.className = 'timeline-link';
  button.setAttribute('aria-haspopup', 'dialog');
  button.dataset.place = place.id;
  date.className = 'timeline-date';
  date.textContent = place.date;
  name.className = 'timeline-name';
  name.textContent = place.name;
  button.append(date, name);
  row.append(button);
  return row;
}

function makeCredit(place) {
  const [fileName, author, license] = place.photo;
  const item = document.createElement('li');
  const fileLink = document.createElement('a');
  const licenseLink = document.createElement('a');
  fileLink.href = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileName.replaceAll(' ', '_'))}`;
  fileLink.textContent = place.name;
  licenseLink.href = `https://creativecommons.org/licenses/${license}/`;
  licenseLink.textContent = `CC ${license.replace('/', ' ').toUpperCase()}`;
  item.append(fileLink, ` · ${author} · `, licenseLink);
  return item;
}

const entries = places.map((place, index) => ({
  place,
  card: makeCard(place, index),
  searchRegion: normalizeSearch(place.region),
  searchable: normalizeSearch([place.name, place.city, place.locality, place.region, place.era, place.keywords].join(' ')),
}));
const searchRegions = new Set(entries.map(({ searchRegion }) => searchRegion));

catalog.append(...entries.map(({ card }) => card));
timeline.append(...[...places].sort((first, second) => first.order - second.order).map(makeTimelineRow));
credits.append(...places.map(makeCredit));

function updateCatalog() {
  const query = normalizeSearch(search.value);
  const terms = query ? query.split(' ') : [];
  const isRegionQuery = searchRegions.has(query);
  let count = 0;

  for (const { place, card, searchRegion, searchable } of entries) {
    const matchesRegion = activeRegion === 'all' || place.region === activeRegion;
    const matchesSearch = isRegionQuery ? searchRegion === query : terms.every((term) => searchable.includes(term));
    card.hidden = !(matchesRegion && matchesSearch);
    if (!card.hidden) count += 1;
  }

  resultCount.textContent = `${count} yer`;
  emptyState.hidden = count !== 0;
}

function selectRegion(region) {
  activeRegion = region;
  for (const button of regionFilter.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.region === region));
  }
  updateCatalog();
}

regionFilter.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-region]');
  if (button) selectRegion(button.dataset.region);
});

search.addEventListener('input', updateCatalog);
document.querySelector('#reset-filters').addEventListener('click', () => {
  search.value = '';
  search.focus();
  selectRegion('all');
});

function mapUrl([latitude, longitude]) {
  return `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=15/${latitude}/${longitude}`;
}

function openPlace(place, trigger) {
  detailTrigger = trigger;
  const notebookRow = trigger.closest('#notebook-stops > li');
  detailNotebookIndex = notebookRow ? [...notebookRow.parentElement.children].indexOf(notebookRow) : -1;
  usePlaceImage(detail.image, place);
  detail.title.textContent = place.name;
  detail.location.textContent = `${place.locality} · ${place.city} · ${place.region}`;
  detail.period.textContent = place.era;
  detail.year.textContent = place.year;
  detail.text.replaceChildren(...place.text.map((text) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
  }));
  detail.look.textContent = place.look;
  detail.source.href = `https://whc.unesco.org/en/list/${place.unesco}/`;
  detail.map.href = mapUrl(place.coordinates);
  detail.mapLabel.textContent = place.secondCoordinates ? 'Xanthos haritası' : 'Haritada göster';
  detail.secondMap.hidden = !place.secondCoordinates;
  if (place.secondCoordinates) detail.secondMap.href = mapUrl(place.secondCoordinates);
  detail.save.dataset.saveStop = place.id;
  updateSaveControl(detail.save);
  dialog.showModal();
  dialog.scrollTop = 0;
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-place]');
  if (!button) return;
  const place = places.find(({ id }) => id === button.dataset.place);
  if (place) openPlace(place, button);
});

dialog.addEventListener('close', () => {
  if (detailTrigger?.isConnected) detailTrigger.focus();
  else if (detailNotebookIndex >= 0) focusNotebookStop(detailNotebookIndex);
});
updateCatalog();
