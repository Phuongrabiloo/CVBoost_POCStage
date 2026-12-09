/* Create / edit campaign wizard */
window.init_wizard = function (root) {
  'use strict';
  var $ = function (s, r) { return (r || root).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || root).querySelectorAll(s)); };
  var mode = root.dataset.mode, steps = root.dataset.steps.split(','), only = root.dataset.only === '1';
  var method = root.dataset.method;
  var reached = mode === 'edit' ? steps.length - 1 : steps.indexOf(root.dataset.start);
  var cur = steps.indexOf(root.dataset.start);
  var badge = document.querySelector('[data-method-badge]');
  var LABEL = { onestop: 'ワンストップ', asp: 'ASP' };

  function applyMethod() {
    $$('[data-method]').forEach(function (el) { if (el !== root) el.hidden = el.getAttribute('data-method') !== method; });
    if (badge) {
      var l = badge.querySelector('[data-mlabel]');
      if (l) l.textContent = LABEL[method]; else badge.textContent = LABEL[method];
      if (mode === 'new' && !only) badge.hidden = cur === 0;
    }
  }

  function show(i) {
    cur = i; if (i > reached) reached = i;
    steps.forEach(function (k, n) {
      $('[data-step="' + k + '"]').hidden = n !== i;
      var s = $('[data-goto="' + k + '"]');
      s.classList.toggle('cur', n === i);
      s.classList.toggle('done', n !== i && (mode === 'edit' || n < reached || n <= reached && n < i));
      var sep = $('[data-sep="' + n + '"]'); if (sep) sep.classList.toggle('on', n <= reached);
    });
    var last = i === steps.length - 1;
    var B = function (a) { return $('[data-' + a + ']'); };
    if (B('back')) B('back').style.visibility = i === 0 ? 'hidden' : 'visible';
    if (B('next')) B('next').hidden = last;
    if (B('create')) B('create').hidden = !last;
    if (B('draft')) B('draft').hidden = mode === 'new' && (steps[i] === 'method' || steps[i] === 'media');
    var banner = document.querySelector('[data-draft-banner]'); if (banner) banner.hidden = steps[i] !== 'points' || banner.dataset.seen === '1';
    if (banner && steps[i] !== 'points') banner.dataset.seen = '1';
    applyMethod();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function validName() {
    var n = $('[data-req-name]'); if (!n) return true;
    var ok = n.value.trim().length > 0;
    n.closest('.input').classList.toggle('is-err', !ok);
    var e = $('[data-name-err]'); if (e) e.hidden = ok;
    return ok;
  }

  // edit mode: every step is reachable; create/draft: only steps already reached
  $$('[data-goto]').forEach(function (s, n) {
    s.addEventListener('click', function () { if (mode === 'edit' || n <= reached) show(n); });
  });
  var nx = $('[data-next]'), bk = $('[data-back]');
  if (nx) nx.addEventListener('click', function () {
    if (steps[cur] === 'product' && (!validName() || !aspValid())) return;
    show(Math.min(cur + 1, steps.length - 1));
  });
  if (bk) bk.addEventListener('click', function () { show(Math.max(cur - 1, 0)); });
  var dr = $('[data-draft]');
  if (dr) dr.addEventListener('click', function () { if (!validName()) { show(steps.indexOf('product')); validName(); return; } location.href = 'campaigns.html?toast=t-draft'; });
  var cr = $('[data-create]');
  if (cr) cr.addEventListener('click', function () { location.href = 'campaigns.html?toast=' + (method === 'asp' ? 't-created-asp' : 't-created-onestop'); });

  // Method radios
  $$('input[name=method]').forEach(function (r) {
    r.addEventListener('change', function () {
      if (mode === 'draft' && r.value !== method) {
        var m = document.getElementById('m-switch'), from = LABEL[method], to = LABEL[r.value];
        $$('[data-from]', m).forEach(function (x) { x.textContent = from; });
        $$('[data-to]', m).forEach(function (x) { x.textContent = to; });
        m.querySelector('[data-field]').textContent = method === 'onestop' ? '商品ページURL' : 'ASP、プログラムID、ASPトラッキングURL';
        m.querySelector('[data-fill]').textContent = r.value === 'asp' ? 'ASP、プログラムID、ASPトラッキングURL' : '商品ページURL';
        m.querySelector('[data-switch-ok] span').textContent = to + ' に切り替え';
        m.dataset.pending = r.value;
        window.CVB.openModal('m-switch', r);
        return;
      }
      method = r.value; applyMethod();
    });
  });
  var sw = document.getElementById('m-switch');
  if (sw) {
    sw.querySelector('[data-switch-ok]').addEventListener('click', function () { method = sw.dataset.pending; applyMethod(); });
    sw.querySelector('[data-switch-cancel]').addEventListener('click', function () { var r = document.querySelector('input[name=method][value="' + method + '"]'); if (r) r.checked = true; });
    sw.querySelector('.m-x').addEventListener('click', function () { var r = document.querySelector('input[name=method][value="' + method + '"]'); if (r) r.checked = true; });
  }
  var mr = document.querySelector('input[name=method][value="' + method + '"]'); if (mr) mr.checked = true;

  // One-stop redirect preview
  var osu = $('[data-os-url]'), osp = $('[data-os-prev]');
  if (osu) osu.addEventListener('input', function () { var v = osu.value.trim(); osp.textContent = v ? v + (v.indexOf('?') > -1 ? '&' : '?') + 'cvb_click_id=k3J9xQ2mWp' : '—'; });

  // ASP tracking URL domain check
  var au = $('[data-asp-url]');
  function aspValid() {
    if (!au || method !== 'asp') return true;
    var v = au.value.trim(), host = '';
    try { host = new URL(v).hostname; } catch (e) { host = ''; }
    var ok = host === 'asp-a.example.jp';
    $('[data-asp-wrap]').classList.toggle('is-err', !ok);
    $('[data-asp-ok]').hidden = !ok; $('[data-asp-bad]').hidden = ok; $('[data-asp-err]').hidden = ok;
    $('[data-asp-prev]').textContent = ok ? v + (v.indexOf('?') > -1 ? '&' : '?') + 'uid=k3J9xQ2mWp' : '—';
    return ok;
  }
  if (au) au.addEventListener('input', aspValid);

  // LP preview PC / Mobile
  document.querySelectorAll('input[name=pv]').forEach(function (r) {
    r.addEventListener('change', function () {
      document.querySelectorAll('[data-pv]').forEach(function (p) { p.hidden = p.getAttribute('data-pv') !== r.value; });
    });
  });

  // ?step=landing etc. for deep links
  var qs = new URLSearchParams(location.search).get('step');
  if (qs && steps.indexOf(qs) > -1) { reached = Math.max(reached, steps.indexOf(qs)); cur = steps.indexOf(qs); }
  show(cur);
};
