# CV Boost · Media portal — HTML/CSS/JS prototype

> **Không thuộc Phase 1** (cập nhật 2026/12/09). Ở Phase 1 media không có tài khoản; business cấp URL đo cho từng media từ màn campaign và xem kết quả ở 成果確認. Bộ màn hình này giữ lại để xem xét cho Phase 2. Spec tổng hợp xem `../index.html`.

> Bản này đã chuyển toàn bộ nội dung giao diện sang tiếng Nhật (lang="ja"). Tên người, thương hiệu, mã ID, URL, email giữ nguyên.

Mở `index.html` (hoặc `login.html`) bằng trình duyệt. Không cần server, không framework.

| File | Màn hình (trang trong media.pdf) |
|---|---|
| login.html | Login + trạng thái tài khoản inactive (gõ email bắt đầu bằng `inactive`) (1–2) |
| forgot-password.html, check-email.html, reset-password.html, change-password.html | Quên / đặt lại / đổi mật khẩu lần đầu (3–6) |
| dashboard.html | Dashboard có số liệu (7) |
| dashboard-new.html | Dashboard tài khoản mới, chưa có kết quả (8) |
| campaigns.html | Danh sách campaign + Log out (9, 29) |
| campaign-spring.html (+ pet-food, granola, hair-oil) | Campaign chưa apply, modal Apply (10–11) |
| my-campaigns.html | My campaigns, lọc All / Approved / Pending / Rejected / Stopped (14–18) |
| my-campaign-protein.html | Approved: Results / Campaign info / Application history (19–21) |
| my-campaign-spring.html, my-campaign-coffee.html | Pending review (12, 22–23) |
| my-campaign-sunscreen.html | Rejected + Re-apply (13, 24–25) |
| my-campaign-winter.html | Partnership stopped, link inactive (26) |
| my-campaign-baby-food.html | Rejected · can't re-apply (27) |
| profile.html | Profile, channels, audience, password (28) |

`../shared/css/app.css` là hệ thống thiết kế chung với Admin và Advertiser, `assets/css/theme.css` là phần riêng của Media (màu tím, header, sidebar…).
`../shared/js/app.js` (modal, toast, tab, lọc bảng…) và `assets/js/media.js` (menu header, re-apply, thêm sample link…).
Dữ liệu là dữ liệu mẫu tĩnh; không có backend.
