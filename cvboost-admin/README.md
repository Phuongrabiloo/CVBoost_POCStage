# CV Boost · Admin (運営管理画面) — HTML/CSS/JS prototype

> Cập nhật 2026/12/09 theo spec Phase 1 (bản 11/20) và các quyết định ngày 12/09. Spec tổng hợp xem `../index.html`.
> Toàn bộ giao diện bằng tiếng Nhật (lang="ja"). Tên người, thương hiệu, mã ID, URL, email giữ nguyên.

Mở `index.html` (hoặc `login.html`) bằng trình duyệt. Không cần server, không framework.
Dữ liệu là dữ liệu mẫu tĩnh, các màn hình không liên kết dữ liệu với nhau, không có backend.

## Menu Phase 1 (6 menu)

| Menu | File | Chức năng |
|---|---|---|
| ビジネス | advertisers.html, advertiser-new.html, advertiser-detail.html | Danh sách / tạo / sửa / tạm dừng / mở lại tài khoản business, mời owner, gửi lại email đăng nhập. Gán ASP được dùng, đăng ký LINE OA thay business, đặt tỷ lệ phí dịch vụ (mặc định 20%, áp dụng từ billing tháng sau). **Xuất CSV điểm theo advertiser** (advertiser-detail: 付与・交換充当・失効・残高, theo người tham gia hoặc theo lần đổi) — chỉ dùng khi có tranh chấp hoặc business rút khỏi hệ thống, không hiển thị trên màn hình |
| キャンペーン状況 | dashboard.html | Funnel, điểm đã cấp, ngân sách theo business |
| 〃 › キャンペーン一覧 | campaigns.html | Campaign của mọi business. 表示/編集 mở màn Business ở **運営モード** (link sang `../cvboost-advertiser/campaign-*.html`). Lưu thay đổi bắt buộc nhập lý do, ghi lịch sử là「運営」 |
| 〃 › 参加者検索 | members.html, member-detail.html | Mỗi người tham gia 1 dòng (ID, tên LINE, business, ngày tham gia, CV đã duyệt, số dư ví, đã đổi, trạng thái). Mở dòng: kết quả theo business + lịch sử đổi quà. Admin không duyệt CV ở đây. **Tạm dừng / mở lại** người nghi gian lận (lý do chỉ admin thấy; khi dừng chỉ chặn đổi quà, vẫn ghi kết quả, giữ điểm) |
| ギフト | redemptions.html | Lịch sử đổi Digico, xử lý 発行中 / 失敗 / 結果不明 (Check & retry). Đổi từ 1 số dư ví, không chia theo advertiser |
| 請求・支払 | gift-cost.html | Hóa đơn tháng cho business (điểm cấp × 1円 + phí dịch vụ; chốt và dự kiến), khoản trả Digico (tổng điểm đã đổi) |
| LINE | line-messages.html | LINE chính thức CV Boost, OA đã kết nối (trạng thái, dừng), log gửi + gửi lại |
| 共通設定 | settings.html, asp.html, asp-detail.html | Quy tắc điểm (hạn 180 ngày, **không có mức đổi tối thiểu**, thông báo trước khi hết hạn), cài đặt chung Tag/API, template kết nối ASP + postback URL |
| (Tài khoản) | my-account.html | Thông tin tài khoản admin |
| Đăng nhập | login.html, forgot-password.html, check-email.html, reset-password.html | Đăng nhập, quên / đặt lại mật khẩu |

## File không dùng ở Phase 1

| File | Ghi chú |
|---|---|
| media.html, media-new.html | Menu「メディア」đã bỏ. Media không có tài khoản ở Phase 1; URL đo do business cấp từ màn campaign |

## Để làm sau (chưa có trong mock)

- Thông báo cho business khi admin sửa campaign ở 運営モード.
- Thông báo cho người tham gia khi bị tạm dừng / mở lại.

## Tài nguyên

`../shared/css/app.css` là hệ thống thiết kế chung, `assets/css/theme.css` là phần riêng của Admin (sidebar xanh, font Noto Sans…).
`../shared/js/app.js` (modal, toast, tab, lọc bảng…), `assets/js/admin.js`.

## Phạm vi Phase 1 — small start (chốt 2026/12/14)

Các chức năng dưới đây **đã bỏ khỏi màn hình Phase 1** và chuyển sang Phase 2. File nào vẫn còn thì giữ lại để tham khảo, nhưng không còn link tới.

| Chức năng | Thay đổi trên mock |
|---|---|
| 請求・支払 (gift-cost.html) | Bỏ khỏi menu. Thay bằng nút **「請求用CSV（月次）」** ở ビジネスアカウント一覧 (admin xuất CSV, hoá đơn làm ngoài hệ thống) |
| Đăng ký LINE OA của advertiser | Bỏ khung trong advertiser-new / advertiser-detail, bỏ cột LINE OA ở danh sách. Phase 1 chỉ dùng CV Boost公式LINE |
| Staff (スタッフ) | 1 business = 1 ログインアカウント (担当者名 + ログイン用メールアドレス). Bỏ khung 担当者アカウント, cột 担当者数 |
| Quên mật khẩu của business | Admin dùng「ログインメールを再送」 |
| ポイント内訳CSV | Bỏ khỏi advertiser-detail |
| Funnel, biểu đồ ở キャンペーン状況 | Bỏ 2 khung コンバージョンファネル, 獲得ポイントと交換ポイント; giữ chỉ số và bảng ビジネス別 |
| 運営モード | キャンペーン一覧 chỉ còn danh sách (bỏ 表示/編集, bỏ cột LINE OA) |
| Tạm dừng người tham gia | Bỏ nút / modal / KPI / bộ lọc ở 参加者検索 |
| API | Bỏ "CV受信APIのレート制限" ở 共通設定 |

Lưu ý thiết kế: dù không có màn hình, Phase 1 vẫn giữ **cột quyền owner/staff** của user và **bản ghi cấp điểm** (business, campaign, thời điểm, số điểm) để Phase 2 không phải làm lại.
