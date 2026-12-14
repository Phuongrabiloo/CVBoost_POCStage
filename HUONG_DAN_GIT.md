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

## Phần 4: Dành cho người khác muốn lấy code về máy

### Bước 0: Cài Git (chỉ làm một lần)

- Tải và cài Git tại https://git-scm.com/downloads. Khi cài, cứ để các lựa chọn mặc định.
- Kiểm tra đã cài xong bằng lệnh sau. Nếu hiện ra số phiên bản là được.

```powershell
git --version
```

### Khi nào cần đăng nhập (xác thực)?

| Repo đang để | Clone / pull (lấy code về) | Push (đẩy code lên) |
|---|---|---|
| **Public** (hiện tại) | Không cần đăng nhập, ai có link cũng lấy được | Cần đăng nhập **và** được cấp quyền (xem Bước 4) |
| **Private** | Cần đăng nhập **và** được chủ repo mời làm Collaborator | Cần đăng nhập và được cấp quyền |

- Repo này đang **Public** vì GitHub Pages miễn phí bắt buộc repo phải Public. Vì vậy người khác clone và pull được ngay, không cần làm gì thêm.
- Nếu sau này chuyển repo sang **Private**, người khác phải có tài khoản GitHub, được mời làm Collaborator (Bước 4, Cách A), rồi mới clone được.

**Cách đăng nhập GitHub trên máy (khi cần):**
- Git cho Windows có sẵn **Git Credential Manager**. Lần đầu chạy lệnh cần quyền (clone repo Private, hoặc push), Git tự mở cửa sổ đăng nhập GitHub.
- Chọn **Sign in with your browser**, đăng nhập GitHub và bấm **Authorize**. Windows sẽ nhớ thông tin này, lần sau không phải đăng nhập lại.
- GitHub **không cho dùng mật khẩu tài khoản** khi nhập trực tiếp trong terminal. Nếu bị hỏi password trong terminal, phải dùng **Personal Access Token** thay cho mật khẩu:
  1. Vào GitHub → ảnh đại diện → **Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token**.
  2. Đặt tên, chọn thời hạn, tích quyền **`repo`**, bấm **Generate token**.
  3. Copy token ngay (chỉ hiện một lần) và dán vào chỗ hỏi password. Không chia sẻ token cho người khác.
- Đăng nhập nhầm tài khoản thì xoá thông tin cũ bằng lệnh `cmdkey /delete:git:https://github.com` (xem bảng ở Phần 3), rồi chạy lại lệnh để đăng nhập lại.

### Bước 1: Tải code về lần đầu (clone)

```powershell
cd d:\
git clone https://github.com/Phuongrabiloo/CVBoost_POCStage.git
cd CVBoost_POCStage
```
- `cd d:\` là chọn nơi đặt code trên máy. Bạn có thể đổi sang thư mục khác.
- `git clone` tải toàn bộ code và lịch sử về, tạo thư mục mới tên `CVBoost_POCStage`.
- Clone tự kết nối sẵn với GitHub (`origin`), nên **không cần** `git init` hay `git remote add` như Phần 1.
- Chỉ clone **một lần**. Những lần sau dùng `git pull` (Bước 2).

### Bước 2: Cập nhật code mới nhất (pull)

```powershell
cd d:\CVBoost_POCStage
git pull
```
- Kéo những thay đổi mới nhất trên GitHub về máy.
- Nên chạy `git pull` **trước khi bắt đầu sửa code** mỗi ngày, để tránh sửa trên bản cũ và bị xung đột.

### Bước 3: Xem trang trên máy

- Mở file `index.html` bằng trình duyệt (nhấp đúp vào file), hoặc xem bản online ở link GitHub Pages ở đầu file này.
- Trang có màn hình đăng nhập. Hỏi chủ repo để lấy username và password.

### Bước 4 (tuỳ chọn): Muốn sửa và đẩy code lên

Người khác **không tự push được** vào repo này nếu chưa được cấp quyền. Có hai cách:

**Cách A: Được mời làm cộng tác viên (đơn giản nhất, cho người trong nhóm)**
1. Chủ repo vào **Settings → Collaborators → Add people**, nhập username GitHub của người đó.
2. Người được mời mở email (hoặc https://github.com/notifications) và bấm **Accept invitation**.
3. Sau đó, người được mời làm Phần 1 dòng `git config` (khai báo tên, email), rồi sửa code và đẩy lên theo Phần 2: `git pull` → sửa → `git add .` → `git commit -m "..."` → `git push`.

**Cách B: Fork và gửi Pull Request (cho người ngoài nhóm)**
1. Vào trang repo, bấm **Fork** để tạo bản sao về tài khoản GitHub của mình.
2. Clone bản fork đó về máy, sửa code, rồi `git push` lên bản fork.
3. Trên GitHub, bấm **Contribute → Open pull request** để gửi đề xuất thay đổi. Chủ repo xem và bấm **Merge** nếu đồng ý.

### Lưu ý khi nhiều người cùng sửa

- Luôn `git pull` trước khi sửa và trước khi `git push`.
- Nếu `git pull` báo **CONFLICT**, nghĩa là hai người sửa cùng một chỗ. Mở file bị báo, tìm đoạn nằm giữa `<<<<<<<` và `>>>>>>>`, giữ lại nội dung đúng và xoá các dòng đánh dấu. Sau đó chạy `git add .` → `git commit -m "Gộp xung đột"` → `git push`.
- Nên chia việc để mỗi người sửa những file khác nhau, sẽ ít bị xung đột hơn.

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
