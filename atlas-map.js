const atlasSection = document.querySelector('#harita');
const provinceShapes = document.querySelector('#province-shapes');
const provinceSelect = document.querySelector('#province-select');
const provinceTitle = document.querySelector('#map-province-title');
const provinceAnnouncement = document.querySelector('#map-announcement');
const provincePlaces = document.querySelector('#map-place-list');
const provinceEmpty = document.querySelector('#map-empty');
const svgNamespace = 'http://www.w3.org/2000/svg';
const provinceEntries = new Map();
let selectedProvince;

function makeAtlasEntry(place) {
  const stop = heritageStops.get(place.id);
  const button = makeStopControl(stop);
  const description = document.createElement('span');
  description.className = 'map-place-description';
  description.textContent = place.description;
  const row = makeProvinceRow(stop, button, place.era);
  button.append(description);
  return row;
}

function makeLandmarkEntry(stop) {
  return makeProvinceRow(stop, makeStopControl(stop), stop.source);
}

function makeProvinceRow(stop, control, caption) {
  const row = document.createElement('li');
  const title = document.createElement('span');
  title.className = 'map-place-name';
  if (stop.place) title.textContent = stop.name;
  else title.append(...control.childNodes);
  const subtitle = document.createElement('span');
  subtitle.className = 'map-place-caption';
  subtitle.textContent = caption;
  control.className = 'map-place-open';
  control.replaceChildren(title, subtitle);
  row.append(control, makeSaveControl(stop.id));
  return row;
}

for (const [code, name, outline] of turkeyProvinces) {
  const shape = document.createElementNS(svgNamespace, 'path');
  const tooltip = document.createElementNS(svgNamespace, 'title');
  tooltip.textContent = name;
  shape.dataset.province = code;
  shape.setAttribute('d', outline);
  shape.append(tooltip);

  const articles = places.filter((place) => place.provinceCodes.includes(code));
  shape.classList.toggle('has-atlas-entry', articles.length > 0);
  provinceShapes.append(shape);
  provinceEntries.set(code, { name, shape, articles });
}

const alphabeticalProvinces = [...provinceEntries].sort(([, first], [, second]) => first.name.localeCompare(second.name, 'tr'));
for (const [code, { name }] of alphabeticalProvinces) {
  provinceSelect.add(new Option(name, code));
}

function selectProvince(code) {
  const province = provinceEntries.get(code);
  if (!province) return;

  selectedProvince?.shape.classList.remove('is-selected');
  province.shape.classList.add('is-selected');
  selectedProvince = province;
  provinceSelect.value = code;
  provinceTitle.textContent = province.name;

  const landmarks = landmarksByProvince.get(code) ?? [];
  const rows = [...province.articles.map(makeAtlasEntry), ...landmarks.map(makeLandmarkEntry)];
  provincePlaces.replaceChildren(...rows);
  provinceEmpty.hidden = rows.length > 0;
  provinceAnnouncement.textContent = `${province.name} için ${rows.length} tarihî yer.`;
}

provinceShapes.addEventListener('click', (event) => {
  const code = event.target.closest('[data-province]')?.dataset.province;
  if (code) selectProvince(Number(code));
});
provinceSelect.addEventListener('change', () => selectProvince(Number(provinceSelect.value)));

selectProvince(50);
atlasSection.hidden = false;
