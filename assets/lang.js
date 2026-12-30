(function () {
  var STORAGE_KEY = "ssl_lang";
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-set-lang]");

  function applyLang(lang) {
    var isTh = lang === "th";
    root.classList.toggle("lang-th", isTh);
    root.setAttribute("lang", isTh ? "th" : "en");
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      /* ignore storage restrictions */
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-set-lang"));
    });
  });

  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (_) {
    saved = null;
  }
  applyLang(saved === "th" ? "th" : "en");
})();
