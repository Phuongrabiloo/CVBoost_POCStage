# CV Boost · Business (ビジネス画面, tên cũ: Advertiser) — HTML/CSS/JS prototype

> Cập nhật 2026/12/09 theo spec Phase 1 (bản 11/20). Spec tổng hợp xem `../index.html`.
> Toàn bộ giao diện bằng tiếng Nhật (lang="ja"). Tên người, thương hiệu, mã ID, URL, email giữ nguyên.

Giao diện dựng bằng HTML/CSS/JS thuần (không framework, không build). Mở `index.html` (hoặc `login.html`) bằng trình duyệt là chạy.
Font Inter / JetBrains Mono tải từ Google Fonts; khi không có mạng sẽ dùng font hệ thống.
Dữ liệu là dữ liệu mẫu tĩnh trong HTML; không có backend, không lưu thay đổi.

Thuật ngữ: **ビジネス** = công ty dùng CV Boost để chạy campaign; **広告主** = chủ sản phẩm/thương hiệu (có thể là chính business); **運用担当者** = nhân viên đăng nhập (owner/staff); **参加者** = người tham gia qua LINE.

## Menu Phase 1 (4 menu)

| Menu | File | Chức năng |
|---|---|---|
| キャンペーン | campaigns.html | Danh sách campaign. Lọc theo cách đo và kỳ (trùng ít nhất 1 ngày), sắp xếp theo kỳ / người tham gia / click / CV duyệt / CVR / CVR sau tham gia. Cột「媒体数」: **編集** nhập tên media → tự cấp URL đo (「＋」thêm dòng); **詳細** xem URL + kết quả từng media, copy URL. Xoá draft |
| 〃 › tạo | campaign-new.html | Form 4 bước: cách đo (ASP/Tag/API/CSV) & LINE OA → campaign & sản phẩm (tên advertiser) → điểm cố định & quy tắc CV → LP (theme A/B, preview PC/mobile). Media không còn nằm trong form |
| 〃 › sửa | campaign-edit-draft.html, campaign-edit.html, campaign-edit-asp.html | Sửa draft (đổi được cách đo); sửa campaign đang chạy (các mục bị khoá: mã campaign, ngày bắt đầu, cách đo…) |
| 〃 › chi tiết | campaign-detail.html, campaign-detail-asp.html | Chi tiết campaign (Overview / Links / Participants / lịch sử thay đổi, gồm thay đổi bởi「運営」) |
| 成果確認 | results.html, member-detail.html | Mỗi người tham gia 1 dòng (ID, tên LINE, campaign, ngày tham gia, media nguồn, kết bạn OA, kết quả, điểm, ngày mua gần nhất). Mở dòng xem chi tiết CV, duyệt / từ chối, duyệt hàng loạt theo người. Lọc theo campaign / media, import CSV |
| 〃 › ご利用金額 | billing.html | Số tiền phải trả CV Boost theo tháng / campaign: điểm đã cấp và dự kiến × 1円 + phí dịch vụ |
| LINE設定 | line-messages.html | Đăng ký OA, test kết nối, template tin nhắn theo sự kiện, log gửi |
| アカウント設定 | profile.html, users.html, one-stop-integration.html | Thông tin công ty, người dùng & quyền (Add / Deactivate / Activate / Delete), tham số Tag / click_id, API key theo advertiser + domain được phép, CSV, thông tin tài khoản ASP, đổi mật khẩu |
| Đăng nhập | login.html, forgot-password.html, check-email.html, reset-password.html, change-password.html | Đăng nhập, quên / đặt lại / đổi mật khẩu lần đầu |

## File không dùng ở Phase 1 (giữ lại để tham khảo)

| File | Ghi chú |
|---|---|
| campaign-new-asp-only.html, campaign-new-onestop-only.html | Màn tạo riêng ASP / One-stop đã gộp vào campaign-new.html |
| media-applications.html, media-detail.html | Menu「メディア応募」đã bỏ (media không có tài khoản ở Phase 1) |
| members.html | Menu「会員」đã gộp vào 成果確認 (results.html) |

## Tương tác có sẵn

- Sidebar thu gọn / mở rộng (nhớ trạng thái trong trình duyệt), Log out có hộp xác nhận.
- Ô tìm kiếm và bộ lọc lọc dữ liệu ngay trên bảng.
- Wizard: chuyển bước, chọn cách đo đổi nội dung các bước, kiểm tra domain ASP tracking URL, bắt buộc tên campaign khi Save draft, Preview LP.
- Các nút Approve / Reject / Stop / Pause / Import CSV… mở modal và hiện toast kết quả.

## Tài nguyên

`../shared/css/app.css` (design tokens ở :root, dùng chung) + `assets/css/advertiser.css` (sidebar xanh, 運営モード, bảng 成果確認), `../shared/js/app.js` (modal, toast, tab, lọc bảng, chọn nhiều dòng…), `assets/js/wizard.js` (wizard tạo / sửa campaign), `assets/img/` (minh hoạ login, ảnh preview LP).

## Phạm vi Phase 1 — small start (chốt 2026/12/14)

Các chức năng dưới đây **đã bỏ khỏi màn hình Phase 1** và chuyển sang Phase 2. File vẫn được giữ, nhưng không còn link tới.

| Chức năng | Thay đổi trên mock |
|---|---|
| LINE設定 (line-messages.html): OA riêng, sửa mẫu tin | Bỏ khỏi menu. Form campaign chỉ còn CV Boost公式LINE; tin nhắn dùng mẫu cố định |
| ご利用金額 (billing.html) | Bỏ tab trong 成果確認 (admin xuất CSV billing hằng tháng) |
| 運用担当者 (users.html) | Bỏ tab trong アカウント設定 (1 business = 1 tài khoản) |
| API | Bỏ mục 3 API ở 計測連携 (đánh số lại: 3 CSV, 4 ASPアカウント情報). ワンストップ = タグ／CSV |
| Quên mật khẩu | Bỏ link ở login.html (liên hệ admin để gửi lại mật khẩu tạm) |

Giữ ở Phase 1: ASP, ワンストップ (タグ・CSV), ngân sách điểm, duyệt CV, cấp điểm + LINE, ví, đổi Digico.
