(() => {document.addEventListener('DOMContentLoaded', () => {

  // src/assets/js/scrollAnimations.js
  gsap.registerPlugin(ScrollTrigger);
  gsap.fromTo(
    ".header__wrap",
    {
      backgroundColor: "rgba(255, 255, 255, 1)"
    },
    {
      backgroundColor: "rgba(255, 255, 255, 0.8)",
      duration: 0.5,
      force3D: true,
      scrollTrigger: {
        trigger: "#main",
        start: "top top",
        end: "+=400",
        scrub: true
      }
    }
  );
  gsap.fromTo(
    ".header__wrap",
    {
      color: "rgb(61, 61, 61)"
    },
    {
      color: "rgb(61, 61, 61)",
      duration: 0.5,
      force3D: true,
      scrollTrigger: {
        trigger: "#main",
        start: "top top",
        end: "+=400",
        scrub: true
      }
    }
  );
  var inclusiveMsgs = gsap.utils.toArray(".inclusive__msg");
  var tlIphone = gsap.timeline({
    scrollTrigger: {
      trigger: ".inclusive__dialog",
      start: "top-=25% 50%",
      end: "bottom 80%",
      scrub: 1,
      // Плавное следование за скроллом
      markers: false,
      pin: false
      // Фиксируем контейнер во время анимации
    }
  });
  inclusiveMsgs.forEach((block, index) => {
    tlIphone.to(
      block,
      {
        duration: 1,
        ease: "elastic.out(1.5, 2)",
        // Bounce-эффект
        y: 0,
        opacity: 1,
        scale: 1
      },
      index * 0.1
    );
  });
  var instMsgs = gsap.utils.toArray(".example__msg");
  var tlInst = gsap.timeline({
    scrollTrigger: {
      trigger: ".example__dialog",
      start: "top bottom",
      end: "bottom 80%",
      scrub: 1,
      // Плавное следование за скроллом
      markers: false,
      pin: false
      // Фиксируем контейнер во время анимации
    }
  });
  instMsgs.forEach((block, index) => {
    tlInst.to(
      block,
      {
        duration: 1,
        ease: "elastic.out(1.5, 2)",
        // Bounce-эффект
        y: 0,
        opacity: 1,
        scale: 1
      },
      index * 0.1
    );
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
    "resize",
    debounce(() => {
      ScrollTrigger.refresh();
    })
  );

});
})();
