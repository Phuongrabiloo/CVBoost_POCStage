/* CV Boost · Media portal — page behaviours (runs before app.js) */
(function () {
  'use strict';
  // Header dropdown menus
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-menu]');
    document.querySelectorAll('.menu').forEach(function (m) { if (!b || m.id !== b.getAttribute('data-menu')) m.hidden = true; });
    if (b) { var m = document.getElementById(b.getAttribute('data-menu')); m.hidden = !m.hidden; e.stopPropagation(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') document.querySelectorAll('.menu').forEach(function (m) { m.hidden = true; }); });

  // Login: demo inactive account
  var lf = document.querySelector('[data-login]');
  if (lf) lf.addEventListener('submit', function (e) {
    var em = lf.querySelector('[data-email]').value.trim().toLowerCase();
    if (em.indexOf('inactive') === 0) { e.preventDefault(); e.stopImmediatePropagation(); lf.querySelector('[data-inactive]').hidden = false; }
  }, true);

  // Buttons that switch to another tab on the same page
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-goto-tab]');
    if (!g) return;
    var t = document.querySelector('[data-tab="' + g.getAttribute('data-goto-tab') + '"]');
    if (t) { t.click(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });

  // Re-apply: becomes Pending review
  var rb = document.querySelector('[data-reapply-btn]');
  if (rb) rb.addEventListener('click', function () {
    var box = rb.closest('[data-reapply]');
    box.innerHTML = '<h3>再応募しました</h3><p class="muted mt-12">新しい応募を送信しました。広告主があなたのメモと最新のプロフィールを確認します。</p>';
    var sb = document.querySelector('[data-state-badge]');
    if (sb) sb.innerHTML = '<span class="badge b-amber dot-badge">審査中</span>';
    window.CVB && window.CVB.toast('t-reapplied');
  });

  // Profile: add up to 3 sample links
  var add = document.querySelector('[data-add-sample]');
  if (add) add.addEventListener('click', function () {
    var wrap = document.querySelector('[data-samples]'), n = wrap.children.length + 1;
    if (n > 3) { add.hidden = true; return; }
    var f = wrap.lastElementChild.cloneNode(true);
    f.querySelector('label').textContent = 'サンプル ' + n;
    var i = f.querySelector('input'); i.value = ''; i.placeholder = 'リンク — 簡単な説明';
    wrap.appendChild(f); i.focus();
    if (n === 3) add.hidden = true;
  });
})();
