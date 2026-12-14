/*
 * Màn hình đăng nhập đơn giản cho bản POC trên GitHub Pages.
 * LƯU Ý: đây chỉ là lớp chặn phía trình duyệt, KHÔNG phải bảo mật thật.
 * Ai đọc được mã nguồn / repo vẫn xem được nội dung các trang.
 *
 * Đổi tài khoản: tính SHA-256 của chuỗi "user:password" rồi dán vào AUTH_HASH.
 *   Git Bash:   printf 'user:password' | sha256sum
 */
(function () {
  var AUTH_HASH = '3902c3f3c9409bd3b743744ba93e6832dac5cebb9a60a0bd1db7cf76a160a5da';
  var KEY = 'cvboost_poc_auth';
  var REMEMBER_DAYS = 30; // số ngày ghi nhớ đăng nhập trên trình duyệt này

  // Ghi nhớ đăng nhập bằng localStorage (giữ lại cả khi đóng tab / trình duyệt).
  function isRemembered() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && s.h === AUTH_HASH && s.exp > Date.now()) return true;
      localStorage.removeItem(KEY); // hết hạn hoặc đổi mật khẩu -> xoá
    } catch (e) {}
    return false;
  }
  function remember(h) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ h: h, exp: Date.now() + REMEMBER_DAYS * 864e5 }));
    } catch (e) {}
  }

  if (isRemembered()) return;

  // Ẩn trang ngay lập tức để nội dung không hiện ra trước khi đăng nhập.
  var hide = document.createElement('style');
  hide.textContent = 'html{visibility:hidden!important}';
  document.head.appendChild(hide);

  function sha256(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
    });
  }

  function render() {
    var box = document.createElement('div');
    box.setAttribute('style',
      'visibility:visible;position:fixed;inset:0;z-index:2147483647;display:flex;' +
      'align-items:center;justify-content:center;background:#f4f5f7;' +
      'font-family:system-ui,-apple-system,"Segoe UI",sans-serif');
    box.innerHTML =
      '<form style="background:#fff;padding:32px;border-radius:12px;width:320px;' +
      'box-shadow:0 4px 24px rgba(0,0,0,.08);display:flex;flex-direction:column;gap:12px">' +
      '<div style="font-size:18px;font-weight:600;margin-bottom:4px">CV Boost POC</div>' +
      '<input name="u" placeholder="Username" autocomplete="username" required ' +
      'style="padding:10px;border:1px solid #ccc;border-radius:6px;font-size:14px">' +
      '<input name="p" type="password" placeholder="Password" autocomplete="current-password" required ' +
      'style="padding:10px;border:1px solid #ccc;border-radius:6px;font-size:14px">' +
      '<div data-err style="color:#d33;font-size:13px;min-height:16px"></div>' +
      '<button style="padding:10px;border:0;border-radius:6px;background:#2563eb;color:#fff;' +
      'font-size:14px;cursor:pointer">Login</button></form>';
    document.body.appendChild(box);

    var form = box.querySelector('form');
    form.u.focus();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      sha256(form.u.value + ':' + form.p.value).then(function (h) {
        if (h === AUTH_HASH) {
          remember(h);
          box.remove();
          hide.remove();
        } else {
          box.querySelector('[data-err]').textContent = 'Sai username hoặc password';
          form.p.value = '';
          form.p.focus();
        }
      });
    });
  }

  if (document.body) render();
  else document.addEventListener('DOMContentLoaded', render);
})();
