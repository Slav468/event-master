(() => {document.addEventListener('DOMContentLoaded', () => {

  // src/assets/js/filter.js
  new SlimSelect({
    select: "#sort",
    cssClasses: {
      select: "custome-select",
      option: "custome-option"
    },
    settings: {
      showSearch: false,
      // used in example
      focusSearch: false
      // used in example
    },
    events: {
      afterChange: (newVal) => {
        console.log(newVal);
      }
    }
  });
  var range1 = document.querySelector("#tailmetr1");
  var rangeInputFrom = document.querySelector(".range-number-input.from");
  range1.addEventListener("input", handleInputRange1);
  var range2 = document.querySelector("#tailmetr2");
  var rangeInputTo = document.querySelector(".range-number-input.to");
  range2.addEventListener("input", handleInputRange2);
  function handleInputRange1(event) {
    const value2 = event.target.parentNode.parentNode.parentNode.style.getPropertyValue("--value-2");
    if (parseInt(event.target.value) >= parseInt(value2)) {
      event.target.value = value2;
    }
    if (event.target.value === event.target.max) {
      event.target.style.zIndex = "100";
    } else {
      event.target.style.zIndex = "0";
    }
    event.target.parentNode.parentNode.parentNode.style.setProperty(
      "--value-1",
      event.target.value
    );
    rangeInputFrom.value = event.target.value;
  }
  function handleInputRange2(event) {
    const value1 = event.target.parentNode.parentNode.parentNode.style.getPropertyValue("--value-1");
    if (parseInt(event.target.value) <= parseInt(value1)) {
      event.target.value = value1;
    }
    if (event.target.value === event.target.min) {
      event.target.style.zIndex = "100";
    } else {
      event.target.style.zIndex = "0";
    }
    event.target.parentNode.parentNode.parentNode.style.setProperty(
      "--value-2",
      event.target.value
    );
    rangeInputTo.value = event.target.value;
  }
  rangeInputFrom?.addEventListener("input", (e) => {
    const range = e.target.parentNode.parentNode;
    const value2 = parseInt(range.style.getPropertyValue("--value-2"));
    const minValue = parseInt(range.style.getPropertyValue("--minValue"));
    const current = parseInt(e.target.value);
    if (current >= minValue) {
      if (current > value2) {
        e.target.value = value2;
      }
      range1.value = e.target.value;
      range.style.setProperty(
        "--value-1",
        e.target.value
      );
    }
  });
  rangeInputTo?.addEventListener("input", (e) => {
    const range = e.target.parentNode.parentNode;
    const value1 = parseInt(range.style.getPropertyValue("--value-1"));
    const maxValue = parseInt(range.style.getPropertyValue("--maxValue"));
    let current = parseInt(e.target.value);
    if (isNaN(current)) {
      current = 0;
    }
    if (current <= maxValue) {
      if (current >= value1) {
        range2.value = e.target.value;
        range.style.setProperty(
          "--value-2",
          e.target.value
        );
      }
    } else {
      e.target.value = e.target.value.slice(0, -1);
    }
  });

});
})();
