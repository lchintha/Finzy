/* Finzy landing page: header border, scroll reveals, the Say it / Snap it
   toggle, and the questions that type themselves into the Ask Fin box.
   With JavaScript off, every section is still fully readable. */
(function () {
  "use strict";

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header and year ---------- */

  var head = document.getElementById("head");
  function onScroll() { head.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Reveal on scroll ---------- */

  var reveals = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || reduce) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Say it / Snap it ---------- */

  var buttons = document.querySelectorAll(".toggle button");
  var layers = document.querySelectorAll("#capture-screen .layer");
  var picked = false, current = "say";
  function show(key) {
    current = key;
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-key") === key)); });
    layers.forEach(function (l) { l.classList.toggle("on", l.getAttribute("data-key") === key); });
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () { picked = true; show(b.getAttribute("data-key")); });
  });
  // Until someone picks, the two take turns while the card is on screen.
  var captureCard = document.getElementById("capture-screen");
  if (captureCard && !reduce && "IntersectionObserver" in window) {
    var swap = null;
    new IntersectionObserver(function (e) {
      if (e[0].isIntersecting && !picked && !swap) {
        swap = setInterval(function () {
          if (picked) { clearInterval(swap); swap = null; return; }
          show(current === "say" ? "snap" : "say");
        }, 3500);
      } else if (!e[0].isIntersecting && swap) { clearInterval(swap); swap = null; }
    }, { threshold: 0.4 }).observe(captureCard);
  }

  /* ---------- Ask Fin: questions type themselves ---------- */

  var ask = document.getElementById("ask-text");
  if (ask && !reduce) {
    var questions = ["Am I on track this month?", "What's my savings rate?", "How much did I spend on dining?", "Where did most of my money go?"];
    var q = 0, i = questions[0].length, deleting = true;
    (function tick() {
      var text = questions[q];
      if (deleting) {
        i--;
        if (i <= 0) { deleting = false; q = (q + 1) % questions.length; }
      } else {
        i++;
        if (i >= questions[q].length) { deleting = true; ask.textContent = questions[q]; return setTimeout(tick, 2200); }
      }
      ask.textContent = questions[q].slice(0, Math.max(0, i));
      setTimeout(tick, deleting ? 28 : 55);
    })();
  }
})();
