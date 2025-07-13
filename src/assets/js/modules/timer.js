const timers = document.querySelectorAll('.timer__countdown');
const timersTime = document.querySelectorAll('.timer__countdown_time');

timers.forEach((timer, idx) => {
  // Получаем количество секунд из data-атрибута
  const totalSeconds = parseInt(timer.getAttribute('data-seconds'));
  const timerId = parseInt(timer.getAttribute('data-seconds'));

  // Создаём уникальный ключ для sessionStorage
  const storageKey = `countdown_${timerId || Date.now()}`;

  // Проверяем, есть ли сохранённое значение
  const savedSeconds = sessionStorage.getItem(storageKey);
  let remainingSeconds = savedSeconds ? parseInt(savedSeconds) : totalSeconds;

  // Если сохранённое время некорректно, используем исходное
  if (isNaN(remainingSeconds) || remainingSeconds <= 0) {
    remainingSeconds = totalSeconds;
  }

  // Инициализируем отображение таймера
  renderTimer(timersTime[idx], remainingSeconds);

  // Запускаем таймер
  startCountdown(timersTime[idx], remainingSeconds, storageKey);
});

function startCountdown(element, seconds, storageKey) {
  sessionStorage.setItem(storageKey, seconds.toString());

  const timerInterval = setInterval(function () {
    seconds--;
    sessionStorage.setItem(storageKey, seconds.toString());

    renderTimer(element, seconds);

    if (seconds <= 0) {
      clearInterval(timerInterval);
      element.innerHTML = `
                <span class="timer__countdown_time_digit">0</span>
                <span class="timer__countdown_time_digit">0</span>
                <span class="timer__countdown_time_separator">:</span>
                <span class="timer__countdown_time_digit">0</span>
                <span class="timer__countdown_time_digit">0</span>
            `;
      // sessionStorage.removeItem(storageKey);

      // Добавляем класс по завершении
      element.classList.add('timer-expired');
    }
  }, 1000);
}

function renderTimer(element, totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  // Форматируем с ведущим нулём
  const minStr = minutes.toString().padStart(2, '0');
  const secStr = seconds.toString().padStart(2, '0');

  // Разбиваем на отдельные символы
  const min1 = minStr.charAt(0);
  const min2 = minStr.charAt(1);
  const sec1 = secStr.charAt(0);
  const sec2 = secStr.charAt(1);

  element.innerHTML = `
        <span class="timer__countdown_time_digit">${min1}</span>
        <span class="timer__countdown_time_digit">${min2}</span>
        <span class="timer__countdown_time_separator">:</span>
        <span class="timer__countdown_time_digit">${sec1}</span>
        <span class="timer__countdown_time_digit">${sec2}</span>
    `;
}
