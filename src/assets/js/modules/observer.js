const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // 1. Активируем анимацию
      entry.target.classList.add('triggered');
      console.log('test')

      // 2. Отключаем наблюдение (если больше не нужно)
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 1
});

document.querySelectorAll('.observe').forEach(el => {
  console.log(el);
  observer.observe(el);
});
