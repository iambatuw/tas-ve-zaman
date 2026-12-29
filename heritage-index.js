const provinceNames = new Map(turkeyProvinces.map(([code, name]) => [code, name]));
const heritageStops = new Map(places.map((place) => [place.id, {
  id: place.id,
  name: place.name,
  city: place.city,
  place,
}]));
const landmarksByProvince = new Map();

function landmarkSlug(name) {
  return name.toLocaleLowerCase('tr').normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('ı', 'i')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

for (const [key, landmarks] of Object.entries(mapLandmarks)) {
  const code = Number(key);
  const stops = landmarks.map(([name, reference = name]) => {
    const isSourceUrl = reference.startsWith('https://');
    const stop = {
      id: `il-${code}-${landmarkSlug(name)}`,
      name,
      city: provinceNames.get(code),
      url: isSourceUrl ? reference : `https://tr.wikipedia.org/wiki/${encodeURIComponent(reference.replaceAll(' ', '_'))}`,
      source: isSourceUrl ? 'Kaynak yazısı' : 'Vikipedi',
    };
    heritageStops.set(stop.id, stop);
    return stop;
  });
  landmarksByProvince.set(code, stops);
}

function makeStopControl(stop) {
  if (stop.place) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.place = stop.id;
    button.setAttribute('aria-haspopup', 'dialog');
    button.textContent = stop.name;
    return button;
  }

  const link = document.createElement('a');
  link.href = stop.url;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = stop.name;
  const arrow = document.createElement('span');
  arrow.className = 'stop-external';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = ' ↗';
  const newTab = document.createElement('span');
  newTab.className = 'sr-only';
  newTab.textContent = ' (yeni sekme)';
  link.append(arrow, newTab);
  return link;
}
