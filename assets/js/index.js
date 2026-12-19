(() => {document.addEventListener('DOMContentLoaded', () => {

  // src/assets/js/modules/expand.js
  var expands = Array.from(document.querySelectorAll(".expand"));
  var expandOpeners = document.querySelectorAll(".expand-opener");
  var expandsMap = {};
  expands?.forEach((expand) => {
    expandsMap[expand.id] = expand;
  });
  expandOpeners?.forEach((opener) => {
    opener?.addEventListener("click", () => {
      if (opener.getAttribute("aria-expanded") === "false") {
        opener.setAttribute("aria-expanded", "true");
      } else {
        opener.setAttribute("aria-expanded", "false");
      }
      expandsMap[opener.getAttribute("aria-controls")]?.classList?.toggle("open");
      opener?.classList.add("triggered");
    });
  });

  // src/assets/js/modules/header.js
  var headerMenuOpeners = document.querySelectorAll("button.header__menu_link[aria-expanded]");
  var headerMenuClosers = document.querySelectorAll("button.header-menu__close");
  var headerMenuLinks = document.querySelectorAll("a.header__menu_link.link[href]");
  var headerMenus = document.querySelectorAll("dialog.header-menu");
  var headerMenusMap = {};
  var headerMenuOpenersMap = {};
  headerMenus?.forEach((menu) => {
    headerMenusMap[menu.id] = menu;
  });
  headerMenuOpeners?.forEach((opener) => {
    headerMenuOpenersMap[opener.getAttribute("aria-controls")] = opener;
  });
  headerMenuOpeners.forEach((opener) => {
    opener?.addEventListener("click", () => openHeaderMenuClick(opener));
    opener?.addEventListener("mouseover", () => openHeaderMenu(opener));
  });
  function openHeaderMenu(opener) {
    const idMenu = opener.getAttribute("aria-controls");
    if (headerMenusMap[idMenu]?.hasAttribute("open")) return;
    closeAnyHeaderMenu();
    opener?.setAttribute("aria-expanded", "true");
    headerMenusMap[idMenu]?.show();
    document.addEventListener("keydown", closeDialogOnPressEsc);
    headerMenusMap[idMenu]?.addEventListener("mouseover", closeOnBackDrop);
    headerMenuLinks?.forEach((menuLink) => {
      menuLink?.addEventListener("mouseover", closeAnyHeaderMenu);
    });
  }
  function openHeaderMenuClick(opener) {
    const idMenu = opener.getAttribute("aria-controls");
    if (headerMenusMap[idMenu]?.hasAttribute("open")) return;
    opener?.setAttribute("aria-expanded", "true");
    headerMenusMap[idMenu]?.show();
    document.addEventListener("keydown", closeDialogOnPressEsc);
    headerMenuClosers?.forEach((closer) => {
      closer?.addEventListener("click", closeAnyHeaderMenu);
    });
  }
  function closeAnyHeaderMenu() {
    headerMenus?.forEach((menu) => {
      if (menu.hasAttribute("open")) {
        menu?.close();
        headerMenuOpenersMap[menu.id]?.setAttribute("aria-expanded", "false");
        document.removeEventListener("keydown", closeDialogOnPressEsc);
        headerMenuOpenersMap[menu.id]?.removeEventListener("mouseover", closeOnBackDrop);
        headerMenuLinks?.forEach((menuLink) => {
          menuLink?.removeEventListener("mouseover", closeAnyHeaderMenu);
        });
        headerMenuClosers?.forEach((closer) => {
          closer?.removeEventListener("click", closeAnyHeaderMenu);
        });
      }
    });
  }
  function closeDialogOnPressEsc(event) {
    if (event.key === "Escape") {
      closeAnyHeaderMenu();
    }
  }
  function closeOnBackDrop({ currentTarget, target }) {
    const headerMenu = currentTarget;
    const isClickedOnBackDrop = target === headerMenu;
    if (isClickedOnBackDrop) {
      headerMenu?.close();
      headerMenuOpenersMap[headerMenu.id].setAttribute("aria-expanded", "false");
      headerMenu?.removeEventListener("mouseover", closeOnBackDrop);
      headerMenuLinks?.forEach((menuLink) => {
        menuLink?.removeEventListener("mouseover", closeAnyHeaderMenu);
      });
    }
  }

  // src/assets/js/modules/iframeVideoPlayer.js
  if (document.querySelectorAll(".video")) {
    let findVideos = function() {
      let videos = document.querySelectorAll(".video");
      for (let i = 0; i < videos.length; i++) {
        setupVideo(videos[i]);
      }
    }, setupVideo = function(video) {
      let link = video.querySelector(".video__link");
      let media = video.querySelector(".video__media");
      let button = video.querySelector(".video__button");
      let id = parseMediaURL(link);
      button.addEventListener("click", () => {
        let iframe = createIframe(id);
        link.remove();
        button.remove();
        video.appendChild(iframe);
        do_startPlaying(id);
      });
      link.removeAttribute("href");
      video.classList.add("video_enabled");
    }, parseMediaURL = function(link) {
      let regexp = /https:\/\/rutube\.ru\/play\/embed\/([a-zA-Z0-9_-]+)/i;
      let url = link.href;
      let match = url.match(regexp);
      return match[1];
    }, createIframe = function(id) {
      let iframe = document.createElement("iframe");
      iframe.setAttribute("id", `${id}`);
      iframe.setAttribute("width", "100%");
      iframe.setAttribute("height", "100%");
      iframe.setAttribute("webkitAllowFullScreen", "");
      iframe.setAttribute("mozallowfullscreen", "");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("frameBorder", "0");
      iframe.setAttribute("allow", "clipboard-write; autoplay");
      iframe.setAttribute("src", generateURL(id));
      iframe.classList.add("video__media");
      return iframe;
    }, generateURL = function(id) {
      let query = "?skinColor=ae70e1";
      return "https://rutube.ru/play/embed/" + id + query;
    }, do_startPlaying = function(id) {
      const player = document.getElementById(id);
      player.onload = () => {
        player.contentWindow.postMessage(
          JSON.stringify({
            type: "player:play",
            data: { id }
          }),
          "*"
        );
      };
    };
    findVideos();
  }

  // src/assets/js/modules/map.js
  var mapElem = document.querySelector("#map");
  var center = [
    Number.parseFloat(mapElem?.dataset?.coordx),
    Number.parseFloat(mapElem?.dataset?.coordy)
  ];
  var mapElem2 = document.querySelector("#map2");
  var center2 = [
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
    if (mapElem2) {
      let map2 = new ymaps.Map("map2", {
        center: center2,
        zoom: 16
      });
      map2.controls.remove("searchControl");
      map2.controls.remove("trafficControl");
      map2.controls.remove("typeSelector");
      map2.controls.remove("fullscreenControl");
      map2.controls.remove("rulerControl");
      map2.behaviors.disable(["scrollZoom"]);
    }
  }
  if (mapElem) {
    ymaps?.ready(init);
  }

  // src/assets/js/modules/dialog.js
  var dialogs = document.querySelectorAll(".dialog");
  var dialogsOpener = document.querySelectorAll("button[data-dialog-open]");
  var dialogsCloser = document.querySelectorAll("button[data-dialog-close]");
  var dialogsMap = /* @__PURE__ */ new Map();
  dialogs?.forEach((dialog) => {
    dialogsMap.set(dialog.getAttribute("id"), dialog);
  });
  dialogsCloser.forEach((closer) => {
    closer?.addEventListener(
      "click",
      () => dialogsMap.get(closer.dataset.dialogClose)?.close()
    );
  });
  dialogsOpener.forEach((opener) => {
    opener?.addEventListener("click", () => {
      dialogsMap.get(opener.dataset.dialogOpen)?.showModal();
    });
  });
  dialogs?.forEach((dialog) => {
    dialog?.addEventListener("click", closeOnBackDropClick);
  });
  function closeOnBackDropClick({ currentTarget, target }) {
    const dialog = currentTarget;
    const isClickedOnBackDrop = target === dialog;
    if (isClickedOnBackDrop) {
      dialog?.close();
    }
  }

  // src/assets/js/modules/form.js
  function debounce(callback, delay) {
    let timer;
    return function perform(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => callback.apply(this, args), delay);
    };
  }
  var getInputNumbersValue = function(input) {
    return input.value.replace(/\D/g, "");
  };
  var onPhonePaste = function(e) {
    var input = e.target, inputNumbersValue = getInputNumbersValue(input);
    var pasted = e.clipboardData || window.clipboardData;
    if (pasted) {
      var pastedText = pasted.getData("Text");
      if (/\D/g.test(pastedText)) {
        input.value = inputNumbersValue;
        return;
      }
    }
  };
  var onPhoneInput = function(e) {
    var input = e.target, inputNumbersValue = getInputNumbersValue(input), selectionStart = input.selectionStart, formattedInputValue = "";
    if (!inputNumbersValue) {
      return input.value = "";
    }
    if (input.value.length != selectionStart) {
      if (e.data && /\D/g.test(e.data)) {
        input.value = inputNumbersValue;
      }
      return;
    }
    if (["7", "8", "9"].indexOf(inputNumbersValue[0]) > -1) {
      if (inputNumbersValue[0] == "9") inputNumbersValue = "7" + inputNumbersValue;
      var firstSymbols = inputNumbersValue[0] == "8" ? "8" : "+7";
      formattedInputValue = input.value = firstSymbols + " ";
      if (inputNumbersValue.length > 1) {
        formattedInputValue += "(" + inputNumbersValue.substring(1, 4);
      }
      if (inputNumbersValue.length >= 5) {
        formattedInputValue += ") " + inputNumbersValue.substring(4, 7);
      }
      if (inputNumbersValue.length >= 8) {
        formattedInputValue += "-" + inputNumbersValue.substring(7, 9);
      }
      if (inputNumbersValue.length >= 10) {
        formattedInputValue += "-" + inputNumbersValue.substring(9, 11);
      }
    } else {
      formattedInputValue = "+" + inputNumbersValue.substring(0, 16);
    }
    input.value = formattedInputValue;
  };
  var onPhoneKeyDown = function(e) {
    var inputValue = e.target.value.replace(/\D/g, "");
    if (e.keyCode == 8 && inputValue.length == 1) {
      e.target.value = "";
    }
  };
  var nameInputs = Array.from(document.querySelectorAll('input[name="name"]'));
  function handleInputText(e) {
    if (e.target.value.length > 1) {
      e.target.classList.add("valid");
      e.target.classList.remove("invalid");
    } else if (e.target.value.length < 1) {
      e.target.classList.remove("valid");
      e.target.classList.remove("invalid");
    } else {
      e.target.classList.remove("valid");
      e.target.classList.add("invalid");
    }
  }
  nameInputs.forEach((inputName) => {
    inputName.addEventListener(
      "input",
      debounce(handleInputText, 400)
    );
  });
  var phoneInputs = document.querySelectorAll('input[type="tel"]');
  console.log(phoneInputs);
  var phoneRegex = /(\+7) \(\d{3}\) \d{3}-\d{2}-\d{2}/;
  var phoneRegex2 = /(8) \(\d{3}\) \d{3}-\d{2}-\d{2}/;
  function isPhoneValide(phone) {
    return phone.match(phoneRegex) || phone.match(phoneRegex2) || phone.replace(/[^0-9]/g, "").length > 10;
  }
  function handleInputPhone(e) {
    onPhoneInput(e);
    if (isPhoneValide(e.target.value)) {
      e.target.classList.add("valid");
      e.target.classList.remove("invalid");
    } else {
      if (e.target.value.length < 1) {
        e.target.classList.remove("valid");
        e.target.classList.remove("invalid");
        return;
      }
      e.target.classList.remove("valid");
      e.target.classList.add("invalid");
    }
  }
  phoneInputs.forEach((inputPhone) => {
    inputPhone.addEventListener(
      "keydown",
      onPhoneKeyDown
    );
    inputPhone.addEventListener(
      "input",
      handleInputPhone
    );
    inputPhone.addEventListener("paste", onPhonePaste);
  });
  var emailInputs = Array.from(document.querySelectorAll('input[type="email"]'));
  emailInputs.forEach((inputEmail) => {
    inputEmail.addEventListener(
      "input",
      debounce(handleInputEmail, 400)
    );
  });
  function handleInputEmail(e) {
    const emailRegex = /[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+/i;
    if (emailRegex.test(e.target.value)) {
      e.target.classList.add("valid");
      e.target.classList.remove("invalid");
    } else {
      if (e.target.value.length < 1) {
        e.target.classList.remove("valid");
        e.target.classList.remove("invalid");
        return;
      }
      e.target.classList.remove("valid");
      e.target.classList.add("invalid");
    }
  }
  var clearBtns = document.querySelectorAll('.input__clear[aria-label="\u041E\u0442\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043F\u043E\u043B\u0435"]');
  clearBtns?.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.previousSibling.value = "";
    });
    btn.addEventListener("keypress", function(event) {
      if (event.key === "Enter" || event.keyCode === 13) {
        btn.previousSibling.value = "";
        btn.previousSibling.focus();
      }
    });
  });
  var dialogs2 = document.querySelectorAll(".dialog");
  var form = document.querySelectorAll(".form__form");
  var thanksDialog = document.getElementById("thanks");
  function handleSubmitContactForm(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    let validation = true;
    Object.keys(data).forEach((key, idx) => {
      if (key === "name" && data[key]?.length < 1 || key === "phone" && !isPhoneValide(data[key])) {
        e.target[idx]?.classList.add("invalid");
        validation = false;
      }
    });
    if (validation) {
      dialogs2?.forEach((dialog) => {
        dialog.close();
      });
      Object.keys(data).forEach((_, idx) => {
        e.target[idx].value = "";
      });
      thanksDialog?.showModal();
    }
  }
  form?.forEach((item, index) => {
    item.addEventListener("submit", (e) => handleSubmitContactForm(e, index));
  });

  // src/assets/js/modules/timer.js
  var timers = document.querySelectorAll(".timer__countdown");
  var timersTime = document.querySelectorAll(".timer__countdown_time");
  timers.forEach((timer, idx) => {
    const totalSeconds = parseInt(timer.getAttribute("data-seconds"));
    const timerId = parseInt(timer.getAttribute("data-seconds"));
    const storageKey = `countdown_${timerId || Date.now()}`;
    const savedSeconds = sessionStorage.getItem(storageKey);
    let remainingSeconds = savedSeconds ? parseInt(savedSeconds) : totalSeconds;
    if (isNaN(remainingSeconds) || remainingSeconds <= 0) {
      remainingSeconds = totalSeconds;
    }
    renderTimer(timersTime[idx], remainingSeconds);
    startCountdown(timersTime[idx], remainingSeconds, storageKey);
  });
  function startCountdown(element, seconds, storageKey) {
    sessionStorage.setItem(storageKey, seconds.toString());
    const timerInterval = setInterval(function() {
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
        element.classList.add("timer-expired");
      }
    }, 1e3);
  }
  function renderTimer(element, totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const minStr = minutes.toString().padStart(2, "0");
    const secStr = seconds.toString().padStart(2, "0");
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

  // src/assets/js/modules/observer.js
  var observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("triggered");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      // наблюдает за viewport
      rootMargin: "200px",
      // расширяет область наблюдения на 200px во всех направлениях
      threshold: 0.7
    }
  );
  document.querySelectorAll(".observe").forEach((el) => {
    observer.observe(el);
  });

  // src/assets/js/modules/antipattern.js
  var dialogBeforeQuit = document.getElementById("dialog-before-quit");
  var inactivityTimer;
  var startInactivityTimer = () => {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
      let exitDialogShownTimer = sessionStorage.getItem("exitDialogShownTimer") === "true";
      if (!exitDialogShownTimer) {
        dialogBeforeQuit?.showModal();
        sessionStorage.setItem("exitDialogShownTimer", "true");
      } else {
        document.removeEventListener("mousemove", startInactivityTimer);
        document.removeEventListener("keydown", startInactivityTimer);
        document.removeEventListener("scroll", startInactivityTimer);
      }
    }, 3e4);
  };
  document.addEventListener("mousemove", startInactivityTimer);
  document.addEventListener("keydown", startInactivityTimer);
  document.addEventListener("scroll", startInactivityTimer);
  startInactivityTimer();
  var isMouseInside = false;
  document.addEventListener("mousemove", function(e) {
    if (e.clientY > 0) {
      isMouseInside = true;
      return;
    }
    let exitDialogShown = sessionStorage.getItem("exitDialogShown") === "true";
    if (e.clientY < 10 && isMouseInside && !exitDialogShown) {
      dialogBeforeQuit?.showModal();
      exitDialogShown = true;
      sessionStorage.setItem("exitDialogShown", "true");
    }
  });

});
})();
