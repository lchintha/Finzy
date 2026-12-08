/* Light / dark switch in the header, shared by every page.
   With no saved choice the site follows the system setting. A click saves
   the opposite of whatever is showing now, under "finzy-theme". The saved
   choice is applied before first paint by a one-line script in each <head>. */
(function () {
  "use strict";

  var KEY = "finzy-theme";
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  var system = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;

  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t === "dark") return true;
    if (t === "light") return false;
    return !!(system && system.matches);
  }

  function sync() {
    var dark = isDark();
    if (btn) {
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("aria-pressed", String(dark));
    }
    // Keep the phone browser bar in step with the page.
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      m.setAttribute("content", dark ? "#15171c" : "#fafafc");
    });
  }

  if (btn) {
    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      sync();
    });
  }
  if (system && system.addEventListener) system.addEventListener("change", sync);
  sync();
})();
