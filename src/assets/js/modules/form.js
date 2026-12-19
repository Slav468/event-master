function debounce(callback, delay) {
  let timer;
  return function perform(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => callback.apply(this, args), delay);
  };
}

// PhoneMask START
var getInputNumbersValue = function (input) {
  return input.value.replace(/\D/g, '');
};

var onPhonePaste = function (e) {
  var input = e.target,
    inputNumbersValue = getInputNumbersValue(input);
  var pasted = e.clipboardData || window.clipboardData;
  if (pasted) {
    var pastedText = pasted.getData('Text');
    if (/\D/g.test(pastedText)) {
      input.value = inputNumbersValue;
      return;
    }
  }
};

var onPhoneInput = function (e) {
  var input = e.target,
    inputNumbersValue = getInputNumbersValue(input),
    selectionStart = input.selectionStart,
    formattedInputValue = '';

  if (!inputNumbersValue) {
    return (input.value = '');
  }

  if (input.value.length != selectionStart) {
    if (e.data && /\D/g.test(e.data)) {
      input.value = inputNumbersValue;
    }
    return;
  }

  if (['7', '8', '9'].indexOf(inputNumbersValue[0]) > -1) {
    if (inputNumbersValue[0] == '9') inputNumbersValue = '7' + inputNumbersValue;
    var firstSymbols = inputNumbersValue[0] == '8' ? '8' : '+7';
    formattedInputValue = input.value = firstSymbols + ' ';
    if (inputNumbersValue.length > 1) {
      formattedInputValue += '(' + inputNumbersValue.substring(1, 4);
    }
    if (inputNumbersValue.length >= 5) {
      formattedInputValue += ') ' + inputNumbersValue.substring(4, 7);
    }
    if (inputNumbersValue.length >= 8) {
      formattedInputValue += '-' + inputNumbersValue.substring(7, 9);
    }
    if (inputNumbersValue.length >= 10) {
      formattedInputValue += '-' + inputNumbersValue.substring(9, 11);
    }
  } else {
    formattedInputValue = '+' + inputNumbersValue.substring(0, 16);
  }
  input.value = formattedInputValue;
};
var onPhoneKeyDown = function (e) {
  var inputValue = e.target.value.replace(/\D/g, '');
  if (e.keyCode == 8 && inputValue.length == 1) {
    e.target.value = '';
  }
};
// PhoneMask END


const nameInputs = Array.from(document.querySelectorAll('input[name="name"]'));
function handleInputText(e) {
  if (e.target.value.length > 1) {
    e.target.classList.add('valid');
    e.target.classList.remove('invalid');
    // e.target?.nextElementSibling.classList.remove('error-msg');
  } else if (e.target.value.length < 1) {
    e.target.classList.remove('valid');
    e.target.classList.remove('invalid');
    // e.target?.nextElementSibling.classList.remove('error-msg');
  } else {
    e.target.classList.remove('valid');
    e.target.classList.add('invalid');
    // e.target?.nextElementSibling.classList.add('error-msg');
  }
}
nameInputs.forEach((inputName) => {
  inputName.addEventListener(
    'input',
    debounce(handleInputText, 400)
  );
});



const phoneInputs = document.querySelectorAll('input[type="tel"]');
console.log(phoneInputs)
const phoneRegex = /(\+7) \(\d{3}\) \d{3}-\d{2}-\d{2}/;
const phoneRegex2 = /(8) \(\d{3}\) \d{3}-\d{2}-\d{2}/;

function isPhoneValide(phone) {
  return phone.match(phoneRegex) ||
    phone.match(phoneRegex2) ||
    phone.replace(/[^0-9]/g, '').length > 10;
}

function handleInputPhone(e) {
  onPhoneInput(e);
  if (isPhoneValide(e.target.value)) {
    e.target.classList.add('valid');
    e.target.classList.remove('invalid');
    // e.target?.nextElementSibling.classList.remove('error-msg');
  } else {
    if (e.target.value.length < 1) {
      e.target.classList.remove('valid');
      e.target.classList.remove('invalid');
      // e.target?.nextElementSibling.classList.remove('error-msg');
      return;
    }
    e.target.classList.remove('valid');
    e.target.classList.add('invalid');
    // e.target?.nextElementSibling.classList.add('error-msg');
  }
}
phoneInputs.forEach((inputPhone) => {
  inputPhone.addEventListener(
    'keydown',
    onPhoneKeyDown
  );
  inputPhone.addEventListener(
    'input',
    handleInputPhone
  );
  inputPhone.addEventListener('paste', onPhonePaste);
});

const emailInputs = Array.from(document.querySelectorAll('input[type="email"]'));

emailInputs.forEach((inputEmail) => {
  inputEmail.addEventListener(
    'input',
    debounce(handleInputEmail, 400)
  );
});
function handleInputEmail(e) {
  const emailRegex = /[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+/i;
  if (emailRegex.test(e.target.value)) {
    e.target.classList.add('valid');
    e.target.classList.remove('invalid');
    // e.target?.nextElementSibling.classList.remove('error-msg');
  } else {
    if (e.target.value.length < 1) {
      e.target.classList.remove('valid');
      e.target.classList.remove('invalid');
      // e.target?.nextElementSibling.classList.remove('error-msg');
      return;
    }
    e.target.classList.remove('valid');
    e.target.classList.add('invalid');
    // e.target?.nextElementSibling.classList.add('error-msg');
  }
}


const clearBtns = document.querySelectorAll('.input__clear[aria-label="Отчистить поле"]');

clearBtns?.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.previousSibling.value = "";
  })

  btn.addEventListener('keypress', function (event) {
    if (event.key === 'Enter' || event.keyCode === 13) {
      btn.previousSibling.value = "";
      btn.previousSibling.focus();
    }
  });
});


const dialogs = document.querySelectorAll('.dialog');
const form = document.querySelectorAll('.form__form');
const thanksDialog = document.getElementById('thanks');
function handleSubmitContactForm(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  let validation = true;
  Object.keys(data).forEach((key, idx) => {
    if (key === "name" && data[key]?.length < 1 ||
      key === "phone" && !isPhoneValide(data[key])
    ) {
      e.target[idx]?.classList.add('invalid');
      validation = false;
    }
  });
  if (validation) {
    dialogs?.forEach((dialog) => {
      dialog.close();
    });
    Object.keys(data).forEach((_, idx) => {
      e.target[idx].value = "";
    });
    thanksDialog?.showModal();
  }
}
form?.forEach((item, index) => {
  item.addEventListener('submit', (e) => handleSubmitContactForm(e, index));
});
