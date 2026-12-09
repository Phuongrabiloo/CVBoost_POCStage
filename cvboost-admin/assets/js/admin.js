/* CV Boost · System admin — dropdown menus (runs before app.js) */
(function () {
  'use strict';
  // Header dropdown menus
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-menu]');
    document.querySelectorAll('.menu').forEach(function (m) { if (!b || m.id !== b.getAttribute('data-menu')) m.hidden = true; });
    if (b) { var m = document.getElementById(b.getAttribute('data-menu')); m.hidden = !m.hidden; e.stopPropagation(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') document.querySelectorAll('.menu').forEach(function (m) { m.hidden = true; }); });


})();
