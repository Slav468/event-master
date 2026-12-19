(() => {document.addEventListener('DOMContentLoaded', () => {

  // src/assets/js/map.js
  var mapElem = document.querySelector("#map");
  var center = [
    Number.parseFloat(mapElem?.dataset?.coordx),
    Number.parseFloat(mapElem?.dataset?.coordy)
  ];
  function init() {
    let map = new ymaps.Map("map", {
      center,
      zoom: 16
    });
    map.controls.remove("searchControl");
    map.controls.remove("trafficControl");
    map.controls.remove("typeSelector");
    map.controls.remove("fullscreenControl");
    map.controls.remove("rulerControl");
    map.behaviors.disable(["scrollZoom"]);
  }
  if (mapElem) {
    ymaps?.ready(init);
  }

});
})();
