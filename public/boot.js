// Turns on animation styles before first paint. If the app never starts, the page stays readable.
(function () {
  var root = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("fx");
  setTimeout(function () {
    if (!root.classList.contains("fx-ready")) root.classList.remove("fx");
  }, 4000);
})();
