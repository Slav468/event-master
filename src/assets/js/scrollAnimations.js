gsap.registerPlugin(ScrollTrigger);

gsap.fromTo(
  '.header__wrap',
  {
    backgroundColor: 'rgba(255, 255, 255, 0.15)'
  },
  {
    backgroundColor: 'rgba(255, 255, 255, 1)',
    duration: 0.5,
    force3D: true,
    scrollTrigger: {
      trigger: '#main',
      start: 'top top',
      end: '+=400',
      scrub: true
    }
  }
);

gsap.fromTo(
  '.header__wrap',
  {
    color: 'rgb(255, 255, 255)'
  },
  {
    color: 'rgb(61, 61, 61)',
    duration: 0.5,
    force3D: true,
    scrollTrigger: {
      trigger: '#main',
      start: 'top top',
      end: '+=400',
      scrub: true
    }
  }
);

// gsap.fromTo('.header__wrap', {
//   backgroundColor: 'rgba(255, 255, 255, 0.15)',
//   // color: 'rgba(255, 255, 255, 0.15)',
//   color: 'rgb(255, 255, 255)' // Начальное состояние: прозрачный черный
// }, {
//   backgroundColor: 'rgba(255, 255, 255, 1)',
//   // color: '#ffffff',
//   color: 'rgb(61, 61, 61)',
//   duration: 0.5,
//   scrollTrigger: {
//     trigger: '.main', // элемент, который запускает анимацию
//     start: 'top top', // когда верх viewport достигнет верха триггера
//     end: '+=400', // через 100px прокрутки
//     scrub: true, // плавное следование за скроллом
//     markers: false // отладка (можно включить для тестирования)
//   }
// })

// let mm = gsap.matchMedia();

// mm.add('(max-width: 768px)', () => {
//   gsap.to('.bottom', {
//     '--bg': '#fff',
//     color: '#3d3d3d',
//     top: '85%',
//     duration: 1,
//     scrollTrigger: {
//       trigger: 'body', // элемент, который запускает анимацию
//       start: 'top top', // когда верх viewport достигнет верха триггера
//       end: '+=500', // через 100px прокрутки
//       scrub: true, // плавное следование за скроллом
//       markers: false // отладка (можно включить для тестирования)
//     }
//   });
// });

const inclusiveMsgs = gsap.utils.toArray('.inclusive__msg');
// Создаем timeline с привязкой к скроллу
const tlIphone = gsap.timeline({
  scrollTrigger: {
    trigger: '.inclusive__dialog',
    start: 'top-=25% 50%',
    end: 'bottom 80%',
    scrub: 1, // Плавное следование за скроллом
    markers: false,
    pin: false // Фиксируем контейнер во время анимации
  }
});

// Добавляем анимации в timeline
inclusiveMsgs.forEach((block, index) => {
  tlIphone.to(
    block,
    {
      duration: 1,
      ease: 'elastic.out(1.5, 2)', // Bounce-эффект
      y: 0,
      opacity: 1,
      scale: 1
    },
    index * 0.1
  ); // Задержка между анимациями
});

const instMsgs = gsap.utils.toArray('.example__msg');
// Создаем timeline с привязкой к скроллу
const tlInst = gsap.timeline({
  scrollTrigger: {
    trigger: '.example__dialog',
    start: 'top-=5% 50%',
    end: 'bottom 40%',
    scrub: 1, // Плавное следование за скроллом
    markers: false,
    pin: false // Фиксируем контейнер во время анимации
  }
});

// Добавляем анимации в timeline
instMsgs.forEach((block, index) => {
  tlInst.to(
    block,
    {
      duration: 1,
      ease: 'elastic.out(1.5, 2)', // Bounce-эффект
      y: 0,
      opacity: 1,
      scale: 1
    },
    index * 0.1
  ); // Задержка между анимациями
});

function debounce(func, timeout = 100) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, timeout);
  };
}

window.addEventListener(
  'resize',
  debounce(() => {
    ScrollTrigger.refresh();
  })
);
