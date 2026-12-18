// 像素导航 (Pixel Nav) pages: Chinese or English. `?lang=zh|en` first, then what was chosen
// last time, then the browser's language (Chinese for any zh, English for the rest).
(function () {
  var root = document.documentElement;
  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "zh" || q === "en") return q;
    try {
      var kept = localStorage.getItem("pixelnav.lang");
      if (kept === "zh" || kept === "en") return kept;
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    return /^zh/i.test(nav) ? "zh" : "en";
  }
  function set(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "zh" ? "zh-Hans" : "en");
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title;
    try {
      localStorage.setItem("pixelnav.lang", lang);
    } catch (e) {}
  }
  set(pick());
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-set]");
    if (b) set(b.getAttribute("data-set"));
  });
})();
