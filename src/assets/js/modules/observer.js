const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // 1. Активируем анимацию
        entry.target.classList.add('triggered');

        // 2. Отключаем наблюдение (если больше не нужно)
        observer.unobserve(entry.target);
      }
    });
  },
  {
    root: null, // наблюдает за viewport
    rootMargin: '1000px', // расширяет область наблюдения на 1000px во всех направлениях
    threshold: 0.7
  }
);

document.querySelectorAll('.observe').forEach((el) => {
  observer.observe(el);
});
