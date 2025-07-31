const typesSliders = document.querySelectorAll('.types__card_slider');
let typesSliderInstances = []; // Массив для хранения экземпляров Swiper

if (typesSliders.length > 0) {
  // Если слайдеры есть на странице
  typesSliders.forEach((sliderEl) => {
    const swiper = new Swiper(sliderEl, {
      slidesPerView: 1,
      loop: true,
      speed: 500,
      navigation: {
        nextEl: sliderEl.querySelector('.types__card_slider_btn.next'),
        prevEl: sliderEl.querySelector('.types__card_slider_btn.prev')
      },
      pagination: {
        el: sliderEl.querySelector('.types__card_slider_pagination')
      },
      autoplay: {
        // Добавляем autoplay, если нужен
        enabled: false,
        delay: 3000,
        disableOnInteraction: false
      }
    });

    // Добавляем обработчики событий для автопрокрутки при наведении
    sliderEl.addEventListener('mouseenter', () => {
      swiper.autoplay?.start(); // ?. на случай, если autoplay не включен
    });

    sliderEl.addEventListener('mouseleave', () => {
      swiper.autoplay?.stop();
    });

    typesSliderInstances.push(swiper); // Сохраняем экземпляр (если понадобится доступ к нему)
  });
}

const imagineSlider = new Swiper('.imagine__preview', {
  slidesPerView: 1.25,
  spaceBetween: 8,
  freeMode: true,
  simulateTouch: true,
  mousewheel: {
    enabled: true,
    forceToAxis: true
  },
  scrollbar: {
    enabled: true,
    el: '.swiper-scrollbar',
    hide: false,
    draggable: true,
    lockClass: 'swiper-scrollbar-lock',
    scrollbarDisabledClass: 'swiper-scrollbar-disabled'
  },
  breakpoints: {
    768: {
      slidesPerView: 1.65
    },
    1025: {
      slidesPerView: 3
    }
  }
});

const locationsSlider = new Swiper('.locations__card_preview', {
  slidesPerView: 1,
  spaceBetween: 8,
  freeMode: true,
  simulateTouch: true,
  mousewheel: {
    enabled: true,
    forceToAxis: true
  },
  scrollbar: {
    enabled: true,
    el: '.swiper-scrollbar',
    hide: false,
    draggable: true,
    lockClass: 'swiper-scrollbar-lock',
    scrollbarDisabledClass: 'swiper-scrollbar-disabled'
  },
  breakpoints: {
    1025: {
      slidesPerView: 2
    }
  }
});

const instNextBtn = document.querySelectorAll('.example__cta_btn');
instNextBtn?.forEach((btn) => {
  btn.addEventListener('click', () => {
    instSlider.slideNext();
  })
})
const instSlider = new Swiper('.example__inst', {
  slidesPerView: 1,
  spaceBetween: 16,
  centeredSlides: false,
  speed: 500,
  direction: 'horizontal',
  allowTouchMove: true, // разрешить свайп
  mousewheel: {
    enabled: true, // разрешить колесо мыши
    forceToAxis: true
  },
  breakpoints: {
    768: {
      slidesPerView: 2.5,
      centeredSlides: true
    }
  }
});

if (document.querySelector('.example__inst_slider')) {
  const exampleSliders = new Swiper('.example__inst_slider', {
    slidesPerView: 1,
    speed: 800,
    loop: true,
    allowTouchMove: false, // запретить свайп (только клики)
    autoplay: {
      delay: 2000,
      disableOnInteraction: true // остановка при клике
    },
    mousewheel: {
      enabled: false
    },
    navigation: {
      nextEl: '.example__inst_slider_btn.next',
      prevEl: '.example__inst_slider_btn.prev'
    },
    pagination: {
      el: '.example__inst_slider_pagination'
    }
  });

  // При смене слайда внешнего Swiper
  instSlider.on('slideChange', function () {
    // Останавливаем все внутренние Swiper
    exampleSliders?.forEach((swiper) => {
      swiper.autoplay.stop();
      // swiper.allowTouchMove = false;
    });

    // Запускаем автопрокрутку активного внутреннего Swiper
    const activeExampleSliders = exampleSliders[this.activeIndex];
    activeExampleSliders.autoplay.start();
  });

  exampleSliders.forEach((slider, index) => {
    slider.autoplay.stop();
    console.log('12345', index, exampleSliders.length);
    if (index + 1 < exampleSliders.length) {
      slider.on('reachEnd', function () {
        setTimeout(() => {
          instSlider.slideNext();
          slider.slideTo(0, 0);
        }, 2000); // небольшая задержка перед переходом
      });
    }

    // При взаимодействии (зажатии) останавливаем автопрокрутку
    slider.on('touchStart', function () {
      this.autoplay.stop();
    });
    // При отпускании возобновляем
    slider.on('touchEnd', function () {
      this.autoplay.start();
    });
  });

  // Обработка кликов по левой/правой части экрана
  instSlider.el.addEventListener('click', (e) => {
    const rect = instSlider.el.getBoundingClientRect();
    const clickPosition = e.clientX - rect.left;
    const halfWidth = rect.width / 2;

    if (clickPosition < halfWidth) {
      if (exampleSliders[instSlider.activeIndex].activeIndex === 0) {
        instSlider.slidePrev();
      } else {
        const activeExampleSliders = exampleSliders[instSlider.activeIndex];
        activeExampleSliders.slidePrev(); // переключаем внутренний слайдер назад
      }
    } else {
      if (
        exampleSliders[instSlider.activeIndex].activeIndex ===
        exampleSliders[instSlider.activeIndex].slides.length - 1
      ) {
        instSlider.slideNext();
      } else {
        const activeExampleSliders = exampleSliders[instSlider.activeIndex];
        activeExampleSliders.slideNext(); // переключаем внутренний слайдер вперёд
      }
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Запускаем автопрокрутку только у первого внутреннего Swiper
          exampleSliders[0].autoplay.start();

          // 2. Отключаем наблюдение (если больше не нужно)
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1
    }
  );

  observer.observe(exampleSliders[0].el);
}

const teamSlider = new Swiper('.team__slider', {
  slidesPerView: 1,
  spaceBetween: 16,
  speed: 500,
  navigation: {
    nextEl: '.team__slider_btn.next',
    prevEl: '.team__slider_btn.prev'
  },
  pagination: {
    el: '.team__slider_pagination'
  },
  breakpoints: {
    768: {
      slidesPerView: 3
    },
    1025: {
      slidesPerView: 4
    }
  }
});

const homeReviewsSlider = new Swiper('.homeReviews__slider', {
  slidesPerView: 1,
  spaceBetween: 16,
  speed: 500,
  mousewheel: false,
  allowTouchMove: false,
  navigation: {
    nextEl: '.homeReviews__slider_btn.next',
    prevEl: '.homeReviews__slider_btn.prev'
  },
  pagination: {
    el: '.homeReviews__slider_pagination'
  },
  breakpoints: {
    769: {
      slidesPerView: 2
    },
    1025: {
      slidesPerView: 3,
      mousewheel: true
    }
  }
});

const homeReviewsCardSlider = new Swiper('.homeReviews__card_slider', {
  slidesPerView: 1,
  spaceBetween: 16,
  speed: 500,
  navigation: {
    nextEl: '.homeReviews__card_slider_btn.next',
    prevEl: '.homeReviews__card_slider_btn.prev'
  },
  pagination: {
    el: '.homeReviews__card_slider_pagination'
  }
});

const faqSlider = new Swiper('.faq__slider', {
  slidesPerView: 1,
  spaceBetween: 8,
  speed: 500,
  navigation: {
    nextEl: '.faq__slider_btn.next',
    prevEl: '.faq__slider_btn.prev'
  },
  pagination: {
    el: '.faq__slider_pagination'
  },
  breakpoints: {
    769: {
      spaceBetween: 0,
      noSwiping: true,
      slidesPerView: 1,
      mousewheel: false,
      allowTouchMove: false
    },
    1025: {
      spaceBetween: 0,
      noSwiping: true,
      slidesPerView: 1,
      mousewheel: false,
      allowTouchMove: false
    }
  }
});

const galleryTags = document.querySelectorAll("button.tags__link");
const galleryItems = document.querySelectorAll(".media__section")

galleryItems?.forEach((item) => {
  if (item?.dataset?.group === galleryTags[0]?.dataset?.group) {
    item?.classList.add('active');
  } else {
    item?.classList.remove('active');
  }
})

galleryTags?.forEach((tag) => {
  tag?.addEventListener('click', () => {
    galleryItems?.forEach((item) => {
      if (item?.dataset?.group === tag?.dataset?.group) {
        item?.classList.add('active');
      } else {
        item?.classList.remove('active');
      }
    })

    galleryTags?.forEach((el) => {
      el.classList.remove('active');
      if (el === tag) {
        el.classList.add('active');
      }
    })
  })
})


if (document.querySelector('.media-slider-1')) {
  // Initialize categories swiper
  const categoriesSwiper = new Swiper('#media-categories', {
    slidesPerView: 'auto',
    speed: 500,
    allowTouchMove: true,
    spaceBetween: 15,
    navigation: {
      nextEl: '.media-categories__next',
      prevEl: '.media-categories__prev'
    }
  });

  // Initialize gallery swiper 1
  const gallerySwiper1 = new Swiper('.media-slider-1', {
    slidesPerView: 'auto',
    spaceBetween: 16,
    freeMode: true,
    loop: true,
    autoplay: {
      delay: 0
    },
    speed: 10_000
  });

  // Initialize gallery swiper 2
  const gallerySwiper2 = new Swiper('.media-slider-2', {
    slidesPerView: 'auto',
    spaceBetween: 16,
    freeMode: true,
    loop: true,
    autoplay: {
      delay: 0,
      reverseDirection: true
    },
    speed: 10_000
  });
}
