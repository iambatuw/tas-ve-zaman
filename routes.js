const suggestedRoutes = [
  {
    name: 'Ege’den Likya’ya',
    area: 'İzmir · Muğla · Antalya',
    cover: 'efes',
    caption: 'Celsus Kütüphanesi, Selçuk',
    description: 'Pergamon’un yamaçlarından Efes’in mermer caddelerine, oradan Kaunos ve Likya kentlerine uzanan bir rota.',
    stops: ['il-35-pergamon-antik-kenti', 'efes', 'il-48-kaunos', 'xanthos-letoon'],
  },
  {
    name: 'Fırat’tan Urfa’ya',
    area: 'Malatya · Adıyaman · Şanlıurfa',
    cover: 'nemrut',
    caption: 'Nemrut Dağı, Adıyaman',
    description: 'Arslantepe’nin höyüğünden Nemrut’un taş teraslarına çık, ardından Göbekli Tepe ve Harran’a yönel.',
    stops: ['il-44-arslantepe-hoyugu', 'nemrut', 'gobekli-tepe', 'il-63-harran-oren-yeri'],
  },
  {
    name: 'İç Anadolu’nun katmanları',
    area: 'Ankara · Çorum · Nevşehir · Konya',
    cover: 'goreme',
    caption: 'Göreme vadileri, Nevşehir',
    description: 'Ankara Kalesi, Hitit başkenti Hattuşa, Göreme’nin kaya yapıları ve Çatalhöyük. Dört farklı yerleşim biçimini aynı rotada gör.',
    stops: ['il-6-ankara-kalesi', 'il-19-hattusa', 'goreme', 'il-42-catalhoyuk'],
  },
  {
    name: 'Doğu’nun taş yapıları',
    area: 'Erzurum · Kars · Ağrı · Van',
    cover: 'ani',
    caption: 'Ani Katedrali, Kars',
    description: 'Erzurum’daki medreseden Ani’ye, İshak Paşa Sarayı’ndan Akdamar’a. Her durakta taş işçiliğinin başka bir örneği var.',
    stops: ['il-25-cifte-minareli-medrese', 'ani', 'il-4-ishak-pasa-sarayi', 'il-65-akdamar-kilisesi'],
  },
];

const routeSection = document.querySelector('#rotalar');
const routeOptions = document.querySelector('#route-options');
const routeImage = document.querySelector('#route-image');
const routeImageCaption = document.querySelector('#route-image-caption');
const routeName = document.querySelector('#route-name');
const routeDescription = document.querySelector('#route-description');
const routeStopList = document.querySelector('#route-stops');
const addRouteButton = document.querySelector('#add-route');
let activeRoute = suggestedRoutes[0];

function makeRouteOption(route, index) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.route = index;
  button.setAttribute('aria-pressed', 'false');
  const name = document.createElement('span');
  name.className = 'route-option-name';
  name.textContent = route.name;
  const area = document.createElement('span');
  area.className = 'route-option-area';
  area.textContent = route.area;
  button.append(name, area);
  return button;
}

function makeRouteStop(id) {
  const stop = heritageStops.get(id);
  const row = document.createElement('li');
  const control = makeStopControl(stop);
  control.className = 'route-stop-link';
  const city = document.createElement('span');
  city.className = 'route-stop-city';
  city.textContent = stop.city;
  row.append(control, city, makeSaveControl(id));
  return row;
}

function updateRouteSave() {
  const allSaved = activeRoute.stops.every(hasSavedStop);
  addRouteButton.disabled = allSaved;
  addRouteButton.textContent = allSaved ? 'Rotanın tamamı defterde' : 'Rotayı deftere ekle';
}

function showRoute(index) {
  const route = suggestedRoutes[index];
  if (!route) return;
  activeRoute = route;
  routeOptions.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.route) === index));
  });
  const cover = heritageStops.get(route.cover).place;
  usePlaceImage(routeImage, cover);
  routeImageCaption.textContent = route.caption;
  routeName.textContent = route.name;
  routeDescription.textContent = route.description;
  routeStopList.replaceChildren(...route.stops.map(makeRouteStop));
  updateRouteSave();
}

routeOptions.append(...suggestedRoutes.map(makeRouteOption));
routeOptions.addEventListener('click', (event) => {
  const index = event.target.closest('[data-route]')?.dataset.route;
  if (index !== undefined) showRoute(Number(index));
});
addRouteButton.addEventListener('click', () => {
  addStops(activeRoute.stops);
  routeSection.querySelector('.route-actions a').focus();
});
document.addEventListener('notebookchange', updateRouteSave);
showRoute(0);
routeSection.hidden = false;
