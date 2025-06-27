const homeCatalogSlider = new Swiper(".homeCatalog__slider", {
  slidesPerView: 2,
  slidesPerGroup: 1,
  spaceBetween: 8,
  speed: 800,
  navigation: {
    nextEl: '.homeCatalog__slider_btn.next',
    prevEl: '.homeCatalog__slider_btn.prev',
  },
  breakpoints: {
    1025: {
      slidesPerView: 4,
      spaceBetween: 16,
      speed: 500,
    }
  }
});

const productSlider = new Swiper(".productInfo__slider", {
  slidesPerView: 1.6,
  spaceBetween: 16,
  speed: 800,
  breakpoints: {
    1025: {
      slidesPerView: 2.48,
      spaceBetween: 10,
      speed: 500,
    }
  }
});
const productMoreSlider = new Swiper(".productMore__slider", {
  slidesPerView: 2,
  spaceBetween: 8,
  speed: 800,
  breakpoints: {
    1025: {
      slidesPerView: 4,
      spaceBetween: 20,
      speed: 500,
    }
  }
});
