/* CV Boost · 会員画面（モバイル）— 画面の状態切り替えとポイント交換の計算 */
(function () {
  'use strict';
  var params = new URLSearchParams(location.search);
  var BALANCE = 1300;   // 保有ポイント（モック値）
  var MIN = 1;          // 最低交換ポイントなし（1ポイント単位）
  var fmt = function (n) { return Number(n).toLocaleString('ja-JP'); };

  /* ---- LP の状態：?state=guest | joined | joined-nofriend | returned(購入先から戻った) | other-browser(別ブラウザで開いた) ---- */
  var states = ['guest', 'joined', 'joined-nofriend', 'returned', 'other-browser'];
  if (document.body.hasAttribute('data-state')) {
    var st = params.get('state');
    if (states.indexOf(st) < 0) st = document.body.getAttribute('data-state') || 'guest';
    document.body.setAttribute('data-state', st);
    document.querySelectorAll('[data-show]').forEach(function (el) {
      if (el.getAttribute('data-show').split(/\s+/).indexOf(st) < 0) el.remove();
    });
  }

  /* ---- data-if="key=value"：URLパラメータが一致するときだけ表示 ---- */
  document.querySelectorAll('[data-if]').forEach(function (el) {
    var kv = el.getAttribute('data-if').split('=');
    if (params.get(kv[0]) !== kv[1]) el.remove();
  });
  /* ---- data-theme-href="lp-{t}.html?..."：?theme=a|b を引き継ぐ ---- */
  var theme = params.get('theme') === 'b' ? 'b' : 'a';
  document.querySelectorAll('[data-theme-href]').forEach(function (a) {
    a.setAttribute('href', a.getAttribute('data-theme-href').replace('{t}', theme));
  });

  /* ---- 参加規約への同意で「LINEで参加する」を有効化 ---- */
  document.querySelectorAll('[data-agree]').forEach(function (cb) {
    var target = document.getElementById(cb.getAttribute('data-agree'));
    var sync = function () { if (target) target.classList.toggle('is-disabled', !cb.checked); };
    cb.addEventListener('change', sync); sync();
  });

  /* ---- 値の差し込み：data-fill="amount|rest|balance" ---- */
  var amt = parseInt(params.get('amt'), 10);
  if (!(amt >= MIN && amt <= BALANCE)) amt = 1000;
  var fill = function (key, val) {
    document.querySelectorAll('[data-fill="' + key + '"]').forEach(function (el) { el.textContent = val; });
  };
  fill('amount', fmt(amt)); fill('rest', fmt(BALANCE - amt)); fill('balance', fmt(BALANCE));
  document.querySelectorAll('[data-href-amt]').forEach(function (a) {
    a.setAttribute('href', a.getAttribute('data-href-amt').replace('{amt}', amt));
  });

  /* ---- 交換：ポイント数の入力 ---- */
  var input = document.getElementById('amount');
  if (input) {
    var box = input.closest('.amount');
    var chips = document.querySelectorAll('.chip');
    var next = document.getElementById('next');
    var hint = document.getElementById('hint');
    var update = function () {
      var v = parseInt(String(input.value).replace(/[^0-9]/g, ''), 10) || 0;
      input.value = v ? fmt(v) : '';
      var ok = v >= MIN && v <= BALANCE;
      box.classList.toggle('error', !ok && v > 0);
      hint.classList.toggle('error', !ok && v > 0);
      hint.textContent = v > BALANCE ? '保有ポイントを超えています' : (v > 0 && v < MIN ? MIN + 'ポイント以上から交換できます' : '1ポイントから、1ポイント＝1円でデジコに交換');
      fill('gift', ok ? fmt(v) : '—');
      fill('after', ok ? fmt(BALANCE - v) : '—');
      next.classList.toggle('is-disabled', !ok);
      next.setAttribute('href', 'exchange-confirm.html?amt=' + v);
      chips.forEach(function (c) { c.classList.toggle('on', parseInt(c.getAttribute('data-v'), 10) === v); });
    };
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var v = c.getAttribute('data-v') === 'all' ? BALANCE : parseInt(c.getAttribute('data-v'), 10);
        input.value = v; update();
      });
    });
    chips.forEach(function (c) { if (c.getAttribute('data-v') === 'all') c.setAttribute('data-v', BALANCE); });
    input.addEventListener('input', update);
    input.value = amt; update();
  }

  /* ---- 交換結果：?status=done | pending | error ---- */
  var res = document.querySelectorAll('[data-status]');
  if (res.length) {
    var s = params.get('status') || 'done';
    res.forEach(function (el) { if (el.getAttribute('data-status') !== s) el.remove(); });
    var no = 'RD-0021';
    fill('rdno', no);
  }
})();
