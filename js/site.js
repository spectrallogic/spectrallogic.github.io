(function () {
  var buttons = document.querySelectorAll("[data-copy]");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy");
      var original = button.textContent;
      function done(label) {
        button.textContent = label;
        window.setTimeout(function () {
          button.textContent = original;
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(
          function () {
            done("Copied");
          },
          function () {
            done("Copy failed");
          }
        );
      } else {
        done("Copy failed");
      }
    });
  });
})();
