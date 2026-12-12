// Shared helpers for the twoXdaily OBS scenes.
// Settings come from the address OBS loads, for example:
//   starting-soon.html?minutes=5&title=Throwback%20Thursday&drips=off
(function () {
  var params = new URLSearchParams(window.location.search);
  window.txParam = function (name, fallback) {
    var value = params.get(name);
    return value === null || value === '' ? fallback : value;
  };
  if (window.txParam('drips', 'on') === 'off') {
    document.documentElement.classList.add('no-drips');
  }
  window.txStill = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hold the page back until its styles, pictures and fonts are all in (Dec 5, 2026), so OBS never
  // shows a half-loaded page, like plain fonts that then jump to the brand fonts. Two seconds at most.
  var root = document.documentElement;
  root.style.opacity = '0';
  function reveal() { root.style.opacity = ''; }
  window.addEventListener('load', function () {
    var faces = document.fonts ? Array.from(document.fonts).map(function (face) {
      return face.load().catch(function () {});
    }) : [];
    Promise.all(faces).then(function () { requestAnimationFrame(reveal); });
  });
  setTimeout(reveal, 2000);

  // txOnActive(fn): fn(true) when this source's scene goes live in OBS, fn(false) when it leaves
  // (Dec 5, 2026). Pages use it to start their countdowns fresh without OBS reloading them, because a
  // reload on every switch shows as a flicker. Outside OBS it never fires.
  window.txOnActive = function (fn) {
    window.addEventListener('obsSourceActiveChanged', function (event) {
      var d = event.detail;
      fn(!!(d && typeof d === 'object' ? d.active : d));
    });
  };
})();
