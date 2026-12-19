const mapElem = document.querySelector('#map');
let center = [
  Number.parseFloat(mapElem?.dataset?.coordx),
  Number.parseFloat(mapElem?.dataset?.coordy)
];
const mapElem2 = document.querySelector('#map2');
let center2 = [
  Number.parseFloat(mapElem?.dataset?.coordx),
  Number.parseFloat(mapElem?.dataset?.coordy)
];

function init() {
  let map = new ymaps.Map('map', {
    center: center,
    zoom: 16
  });

  // map.controls.remove('geolocationControl');
  map.controls.remove('searchControl');
  map.controls.remove('trafficControl');
  map.controls.remove('typeSelector');
  map.controls.remove('fullscreenControl');
  // map.controls.remove('zoomControl');
  map.controls.remove('rulerControl');
  map.behaviors.disable(['scrollZoom']);

  if (mapElem2) {
    let map2 = new ymaps.Map('map2', {
      center: center2,
      zoom: 16
    });

    map2.controls.remove('searchControl');
    map2.controls.remove('trafficControl');
    map2.controls.remove('typeSelector');
    map2.controls.remove('fullscreenControl');
    map2.controls.remove('rulerControl');
    map2.behaviors.disable(['scrollZoom']);
  }
}

if (mapElem) {
  ymaps?.ready(init);
}
