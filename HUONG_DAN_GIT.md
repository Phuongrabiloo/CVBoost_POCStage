# Hướng dẫn đẩy code lên GitHub

Repo: https://github.com/Phuongrabiloo/CVBoost_POCStage
Trang web (GitHub Pages): https://phuongrabiloo.github.io/CVBoost_POCStage/

---

## Phần 1: Thiết lập lần đầu (mỗi dự án chỉ làm một lần)

```powershell
git config --global user.name "Tên của bạn"
git config --global user.email "email@cua-ban.com"
```
- Khai báo tên và email của bạn. Thông tin này được ghi vào mỗi commit để biết ai đã sửa code.
- `--global` nghĩa là áp dụng cho mọi dự án trên máy, nên chỉ cần chạy một lần cho cả máy.
- Thông tin này **không phải** tài khoản đăng nhập GitHub, chỉ là tên hiển thị.

```powershell
cd d:\2026_PJ\CVboost_POC
```
- Di chuyển terminal vào thư mục dự án. Mọi lệnh git sau đó sẽ chạy trên thư mục này.

```powershell
git init
```
- Biến thư mục thường thành một **git repo**: git tạo thư mục ẩn `.git` để lưu lịch sử thay đổi.

```powershell
git branch -M main
```
- Đặt tên nhánh chính là `main`, cho khớp với tên nhánh mặc định của GitHub.

```powershell
git remote add origin https://github.com/Phuongrabiloo/CVBoost_POCStage.git
```
- Khai báo địa chỉ repo trên GitHub và đặt tên tắt cho nó là `origin`.
- Phải dùng link có đuôi **`.git`**, không dùng link trang web có `/tree/main`.
- Nếu khai báo sai, sửa lại bằng: `git remote set-url origin <link-đúng>`.

```powershell
git push -u origin main
```
- Đẩy code lần đầu lên nhánh `main` của `origin`.
- `-u` giúp git ghi nhớ cặp `origin` + `main`, nên những lần sau chỉ cần gõ `git push`.

---

## Phần 2: Mỗi lần muốn đẩy code lên (dùng thường xuyên)

```powershell
git status
```
- Xem những file nào đã sửa, thêm mới hoặc xóa. Nên chạy để kiểm tra trước khi commit.

```powershell
git add .
```
- Đưa **mọi thay đổi** vào khu vực chuẩn bị commit (staging). Dấu `.` nghĩa là tất cả file trong thư mục hiện tại.
- Muốn chọn từng file thì dùng: `git add index.html`.

```powershell
git commit -m "Sửa giao diện trang login"
```
- Lưu các thay đổi đã `add` thành một mốc trong lịch sử, **trên máy của bạn**.
- `-m "..."` là lời mô tả thay đổi. Nên viết rõ ràng để sau này dễ tìm lại.
- Nếu quên `-m`, git sẽ mở trình soạn thảo Vim. Khi đó nhấn `Esc`, gõ `:wq`, rồi Enter để thoát.

```powershell
git push
```
- Đẩy các commit từ máy lên GitHub. Phải có bước này thì code mới lên GitHub.
- GitHub Pages sẽ tự cập nhật trang sau khoảng 1 phút.

### Tóm lại quy trình hằng ngày

```
Sửa code → git add . → git commit -m "..." → git push
```

---

## Phần 3: Lỗi hay gặp và cách xử lý

| Tình huống | Lệnh | Ý nghĩa |
|---|---|---|
| Push báo `rejected` / `fetch first` | `git pull` rồi `git push` | GitHub có thay đổi mà máy bạn chưa có (ví dụ bạn sửa file trực tiếp trên web). Cần kéo về gộp trước khi đẩy lên. |
| Lần đầu kết nối mà repo GitHub đã có file sẵn | `git pull origin main --allow-unrelated-histories` | Cho phép gộp hai lịch sử không liên quan đến nhau: code trên máy và README do GitHub tạo. |
| Sai địa chỉ repo | `git remote set-url origin <link.git>` | Sửa lại địa chỉ remote. |
| Xem địa chỉ repo đang kết nối | `git remote -v` | Hiện link của `origin`. |
| Xem lịch sử commit | `git log --oneline` | Mỗi commit hiện trên một dòng. Nhấn `q` để thoát. |
| Lệnh bị treo | `Ctrl + C` | Dừng lệnh đang chạy. |
| Bị kẹt trong Vim | `Esc` → `:wq` → Enter | Lưu và thoát. |
| Đăng nhập sai tài khoản GitHub | `cmdkey /delete:git:https://github.com` | Xóa thông tin đăng nhập cũ. Lần push sau sẽ hiện cửa sổ đăng nhập lại. |

---

## Hiểu nhanh 3 "nơi" chứa code

```
[Thư mục trên máy] --git add--> [Staging] --git commit--> [Lịch sử trên máy] --git push--> [GitHub]
                                                                       <--git pull---
```

- **Thư mục trên máy:** nơi bạn sửa code.
- **Staging:** danh sách thay đổi sẽ được đưa vào commit tiếp theo.
- **Lịch sử trên máy:** các commit đã lưu, nhưng mới chỉ nằm trên máy bạn.
- **GitHub:** bản trên mạng, người khác và GitHub Pages đọc từ đây.

---

## Bật GitHub Pages (đã làm xong, ghi lại để tham khảo)

1. Repo phải để **Public**. Tài khoản GitHub miễn phí không bật được Pages cho repo Private.
2. Vào **Settings → Pages**.
3. **Source**: `Deploy from a branch`. **Branch**: `main` và `/ (root)` → **Save**.
4. Đợi 1–2 phút, trang sẽ chạy ở `https://<username>.github.io/<tên-repo>/`.

Lưu ý: GitHub Pages phân biệt chữ hoa, chữ thường trong tên file (`Login.html` khác `login.html`), còn Windows thì không.
