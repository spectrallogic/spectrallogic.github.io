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

  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  var nodes = document.querySelectorAll(".track, .role, .project, .proof > a, .section");
  var pending = [];
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0, rootMargin: "0px 0px -40px 0px" }
  );

  nodes.forEach(function (el) {
    if (el.classList.contains("section") && el.querySelector(".track, .role, .project, .proof")) {
      return;
    }
    if (el.classList.contains("track")) {
      var section = el.closest(".section");
      if (section && section.previousElementSibling && section.previousElementSibling.classList.contains("hero")) {
        return;
      }
    }
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 24 && rect.bottom > 0) return;
    pending.push(el);
  });

  pending.forEach(function (el) {
    var index = 0;
    for (var i = 0; i < pending.length; i++) {
      if (pending[i] === el) break;
      if (pending[i].parentElement === el.parentElement) index += 1;
    }
    el.style.setProperty("--d", Math.min(index, 6) * 70 + "ms");
    el.classList.add("reveal");
    io.observe(el);
  });
})();
