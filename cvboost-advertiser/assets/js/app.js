/* CV Boost · Advertiser — shared interactions (no dependencies) */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- Sidebar collapse ---------- */
  $$('[data-collapse]').forEach(function (b) {
    b.addEventListener('click', function () {
      var on = document.documentElement.classList.toggle('collapsed');
      store('cvb-collapsed', on ? '1' : '0');
    });
  });

  /* ---------- Modals ---------- */
  var lastFocus = null;
  function openModal(id, trigger) {
    var m = document.getElementById(id);
    if (!m) return;
    closeAll();
    lastFocus = trigger || document.activeElement;
    m.hidden = false;
    document.body.style.overflow = 'hidden';
    var f = m.querySelector('[autofocus], input:not([type=hidden]):not([disabled]), textarea, select, .btn-primary, .btn-danger');
    if (f) setTimeout(function () { f.focus(); }, 30);
    m.dispatchEvent(new CustomEvent('modal:open', { bubbles: true, detail: { trigger: trigger } }));
  }
  function closeModal(m) {
    if (!m || m.hidden) return;
    m.hidden = true;
    if (!$('.modal:not([hidden]), .side-panel:not([hidden])')) document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function closeAll() { $$('.modal:not([hidden]), .side-panel:not([hidden])').forEach(closeModal); $$('.sp-backdrop').forEach(function (b) { b.hidden = true; }); }
  window.CVB = { openModal: openModal, closeAll: closeAll, toast: showToast };

  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); openModal(o.getAttribute('data-open'), o); var bd = o.getAttribute('data-backdrop'); if (bd) document.getElementById(bd).hidden = false; return; }
    var c = e.target.closest('[data-close]');
    if (c) { e.preventDefault(); closeModal(c.closest('.modal, .side-panel')); $$('.sp-backdrop').forEach(function (b) { b.hidden = true; }); var t = c.getAttribute('data-toast'); if (t) showToast(t); return; }
    if (e.target.classList && e.target.classList.contains('modal')) { closeModal(e.target); return; }
    if (e.target.classList && e.target.classList.contains('sp-backdrop')) { closeAll(); return; }
    var tt = e.target.closest('[data-toast]');
    if (tt && !tt.hasAttribute('data-close')) { showToast(tt.getAttribute('data-toast')); }
    var ct = e.target.closest('[data-close-toast]');
    if (ct) ct.closest('.toast').hidden = true;
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  /* ---------- Toasts ---------- */
  var tTimer;
  function showToast(id) {
    $$('.toast').forEach(function (t) { t.hidden = true; });
    var t = document.getElementById(id);
    if (!t) return;
    t.hidden = false;
    clearTimeout(tTimer);
    tTimer = setTimeout(function () { t.hidden = true; }, 5000);
  }
  var q = new URLSearchParams(location.search);
  if (q.get('toast')) showToast(q.get('toast'));

  /* ---------- Tabs (with #hash support) ---------- */
  $$('[data-tabs]').forEach(function (wrap) {
    var tabs = $$('[data-tab]', wrap);
    var scope = document.getElementById(wrap.getAttribute('data-tabs'));
    if (!scope) return;
    function show(name, push) {
      var found = false;
      tabs.forEach(function (t) { var on = t.getAttribute('data-tab') === name; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); if (on) found = true; });
      if (!found) return;
      $$(':scope > [data-panel]', scope).forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== name; });
      if (push && wrap.hasAttribute('data-hash')) history.replaceState(null, '', '#' + name);
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { show(t.getAttribute('data-tab'), true); }); });
    var h = location.hash.slice(1);
    if (wrap.hasAttribute('data-hash') && h) show(h, false);
    if (wrap.hasAttribute('data-hash')) window.addEventListener('hashchange', function () { show(location.hash.slice(1), false); });
  });

  /* ---------- Sub-tabs (filter chips) ---------- */
  $$('[data-subtabs]').forEach(function (wrap) {
    var target = document.getElementById(wrap.getAttribute('data-subtabs'));
    $$('.subtab', wrap).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.subtab', wrap).forEach(function (x) { x.classList.toggle('on', x === b); });
        var f = b.getAttribute('data-f');
        if (target) $$('tbody tr[data-s]', target).forEach(function (r) { r.hidden = f !== 'all' && r.getAttribute('data-s') !== f; });
      });
    });
  });

  /* ---------- Password fields ---------- */
  $$('.pw-eye').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = b.closest('.input').querySelector('input');
      var show = i.type === 'password';
      i.type = show ? 'text' : 'password';
      b.querySelector('.i-show').style.display = show ? 'none' : '';
      b.querySelector('.i-hide').style.display = show ? '' : 'none';
    });
  });
  $$('[data-pw-form]').forEach(function (f) {
    var a = $('[data-pw]', f), c = $('[data-pw2]', f), sub = $('button[type=submit]', f);
    function check() {
      var v = a.value, r = { len: v.length >= 8, mix: /[a-z]/i.test(v) && /\d/.test(v), match: v.length > 0 && v === c.value };
      $$('[data-rule]', f).forEach(function (li) { li.classList.toggle('ok', !!r[li.getAttribute('data-rule')]); });
      if (sub) sub.disabled = !(r.len && r.mix && r.match);
    }
    a.addEventListener('input', check); c.addEventListener('input', check); check();
  });

  /* ---------- Simple form submit → navigate ---------- */
  $$('form[data-go]').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); if (f.checkValidity()) location.href = f.getAttribute('data-go'); else f.reportValidity(); });
  });

  /* ---------- Table search / status filter ---------- */
  $$('[data-table]').forEach(function (wrap) {
    var s = $('[data-search]', wrap), sel = $$('[data-filter]', wrap), rows = $$('tbody tr', wrap);
    var empty = $('[data-empty]', wrap);
    function run() {
      var v = s ? s.value.trim().toLowerCase() : '', n = 0;
      rows.forEach(function (r) {
        if (r.hasAttribute('data-empty-row')) return;
        var ok = !v || r.textContent.toLowerCase().indexOf(v) > -1;
        sel.forEach(function (x) { var fv = x.value; if (fv && fv !== 'All' && (r.getAttribute('data-' + (x.getAttribute('data-key') || 'status')) || '') !== fv) ok = false; });
        r.hidden = !ok; if (ok) n++;
      });
      if (empty) empty.hidden = n > 0;
    }
    if (s) s.addEventListener('input', run);
    sel.forEach(function (x) { x.addEventListener('change', run); });
  });

  /* ---------- Row checkboxes → bulk bar ---------- */
  $$('[data-bulk]').forEach(function (wrap) {
    var all = $('[data-check-all]', wrap), bar = document.getElementById(wrap.getAttribute('data-bulk'));
    var boxes = $$('tbody input[type=checkbox]', wrap);
    function upd() {
      var n = boxes.filter(function (b) { return b.checked && !b.closest('tr').hidden; }).length;
      if (bar) { bar.hidden = n === 0; $$('[data-n]', bar).forEach(function (x) { x.textContent = n; }); }
      boxes.forEach(function (b) { b.closest('tr').classList.toggle('sel', b.checked); });
      if (all) { all.checked = n > 0 && n === boxes.length; all.indeterminate = n > 0 && n < boxes.length; }
      $$('[data-n-global]').forEach(function (x) { x.textContent = n; });
    }
    boxes.forEach(function (b) { b.addEventListener('change', upd); });
    if (all) all.addEventListener('change', function () { boxes.forEach(function (b) { if (!b.closest('tr').hidden) b.checked = all.checked; }); upd(); });
    var clr = bar && $('[data-clear]', bar);
    if (clr) clr.addEventListener('click', function () { boxes.forEach(function (b) { b.checked = false; }); upd(); });
    upd();
  });

  /* ---------- Copy buttons ---------- */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var txt = b.getAttribute('data-copy');
      if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(function () {});
      var t = $('#t-copied'); if (t) showToast('t-copied');
    });
  });

  /* ---------- Char counters ---------- */
  $$('[data-count]').forEach(function (i) {
    var out = document.getElementById(i.getAttribute('data-count')), max = i.getAttribute('maxlength');
    function u() { out.textContent = i.value.length + ' / ' + max; }
    i.addEventListener('input', u); u();
  });

  /* ---------- Dropzones (preview only, nothing uploaded) ---------- */
  $$('.dropzone').forEach(function (z) {
    var inp = $('input[type=file]', z), lbl = $('[data-file]', z);
    z.addEventListener('click', function (e) { if (e.target !== inp) inp.click(); });
    ['dragenter', 'dragover'].forEach(function (ev) { z.addEventListener(ev, function (e) { e.preventDefault(); z.classList.add('over'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { z.addEventListener(ev, function (e) { e.preventDefault(); z.classList.remove('over'); }); });
    z.addEventListener('drop', function (e) { if (e.dataTransfer.files[0] && lbl) lbl.textContent = e.dataTransfer.files[0].name; });
    inp.addEventListener('change', function () { if (inp.files[0] && lbl) lbl.textContent = inp.files[0].name; });
  });

  /* ---------- Toggle groups: show element by radio value ---------- */
  $$('[data-show-when]').forEach(function (el) {
    var spec = el.getAttribute('data-show-when').split('='), name = spec[0], val = spec[1];
    function u() { var c = $('input[name="' + name + '"]:checked'); el.hidden = !c || c.value !== val; }
    $$('input[name="' + name + '"]').forEach(function (r) { r.addEventListener('change', u); });
    u();
  });

  /* ---------- Pagination (visual) ---------- */
  $$('.pagination').forEach(function (p) {
    var btns = $$('.pg', p), nums = btns.slice(1, -1);
    function go(i) {
      nums.forEach(function (b, k) { b.classList.toggle('on', k === i); });
      btns[0].disabled = i === 0; btns[btns.length - 1].disabled = i === nums.length - 1;
    }
    nums.forEach(function (b, k) { b.addEventListener('click', function () { go(k); }); });
    btns[0].addEventListener('click', function () { var i = nums.findIndex(function (b) { return b.classList.contains('on'); }); if (i > 0) go(i - 1); });
    btns[btns.length - 1].addEventListener('click', function () { var i = nums.findIndex(function (b) { return b.classList.contains('on'); }); if (i < nums.length - 1) go(i + 1); });
  });

  /* ---------- Page-specific hooks ---------- */
  $$('[data-init]').forEach(function (el) { var fn = window['init_' + el.getAttribute('data-init')]; if (fn) fn(el); });
})();
