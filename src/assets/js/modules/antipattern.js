const dialogBeforeQuit = document.getElementById('dialog-before-quit');
let inactivityTimer;

const startInactivityTimer = () => {
  clearTimeout(inactivityTimer);
  inactivityTimer = setTimeout(() => {
    // Действие при бездействии
    // console.log("Пользователь бездействует 30 секунд");
    let exitDialogShownTimer = sessionStorage.getItem('exitDialogShownTimer') === 'true';
    if (!exitDialogShownTimer) {
      dialogBeforeQuit?.showModal();
      sessionStorage.setItem('exitDialogShownTimer', 'true');
    } else {
      document.removeEventListener("mousemove", startInactivityTimer);
      document.removeEventListener("keydown", startInactivityTimer);
      document.removeEventListener("scroll", startInactivityTimer);
    }
  }, 30000); // 30 секунд
};

// Сбрасываем таймер при активности
document.addEventListener("mousemove", startInactivityTimer);
document.addEventListener("keydown", startInactivityTimer);
document.addEventListener("scroll", startInactivityTimer);

// Запускаем таймер при загрузке страницы
startInactivityTimer();

// document.addEventListener("visibilitychange", () => {
//   if (document.hidden) {
//     console.log("Пользователь переключился на другую вкладку");
//   } else {
//     console.log("Пользователь вернулся на вкладку");
//   }
// });

// document.addEventListener('mouseleave', function (e) {
//   console.log('test')
//   if (e.clientY < 10) {
//     // document.querySelector(".exitblock").style.display = "block";
//     console.log("leave")
//   }
// });
//
let isMouseInside = false;

document.addEventListener('mousemove', function (e) {
  if (e.clientY > 0) {
    isMouseInside = true;
    return;
  }

  let exitDialogShown = sessionStorage.getItem('exitDialogShown') === 'true';
  if (e.clientY < 10 && isMouseInside && !exitDialogShown) {
    dialogBeforeQuit?.showModal();
    exitDialogShown = true;
    sessionStorage.setItem('exitDialogShown', 'true');
  }
});
