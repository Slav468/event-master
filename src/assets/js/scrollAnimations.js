let mm = gsap.matchMedia();

mm.add("(min-width: 1025px)", () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.advantages__content',
      start: 'bottom bottom',
      end: 'top-=40% top',
      scrub: 1,
      markers: false,
    }
  });

  tl.to('.advantages__card', {
    x: (i) => `${i * -30}%`,
    filter: (i) => `brightness(${Math.min(0.85 + i * 0.05, 1)})`,
  });
});

mm.add("(max-width: 1024px)", () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.advantages',
      start: 'top top',
      end: 'bottom top',
      // pin: true,
      scrub: 0.5,
      // pinSpacing: true,
      markers: false,
    }
  });
  tl.to('.advantages__card', {
    marginTop: (i) => `${i + 1 && -10}rem`,
    filter: (i) => `brightness(${Math.min(0.85 + (i + 1) * 0.05, 1)})`,
    stagger: 0.05,
  })
});
