# Setup 1 lần: Git Mac → cPanel tự cập nhật daongocplus.vn

Mục tiêu: trên Mac chỉ cần `build` + `push` là website tự cập nhật.

```
Mac → git push cpanel → cPanel chạy .cpanel.yml → copy out/ → daongocplus.vn
```

---

# PHẦN A — Trên cPanel (làm 1 lần, khoảng 5 phút)

Làm lần lượt **A1 → A2 → A3**. Không cần làm webhook.

---

## A1. Mở Git và tạo kho chứa code trên hosting

### Bước 1 — Đăng nhập
1. Vào trang quản trị hosting Tenten (cPanel).
2. Đăng nhập bằng tài khoản hosting của bạn.

### Bước 2 — Tìm mục Git
1. Ở ô **Search** trên cùng cPanel, gõ: `Git`
2. Bấm vào mục tên đúng là **Git Version Control**  
   (có icon giống nhánh Git).

### Bước 3 — Bấm Create
1. Trong trang Git Version Control, nhìn góc phải / phía trên.
2. Bấm nút **Create** (hoặc **Create Repository**).

### Bước 4 — Điền form (chỉ 2 ô này)

![Form tạo repo](docs/cpanel-a1-create-repo.jpg)

Điền **y hệt** như sau:

| Ô trên form | Gõ gì | Ghi chú |
|---|---|---|
| **Repository Name** | `dao-ngoc-plus` | Tên hiển thị |
| **Repository Path** | `repositories/dao-ngoc-plus` | Thư mục chứa Git trên server |

**Những gì KHÔNG làm:**
- **Không** đặt Path trùng thư mục website (`notejs.daongocplus.vn`, `public_html`, …).
- **Không** cần Clone URL từ ngoài (đây là tạo repo trống trên cPanel).
- Nếu form có ô **Clone URL** và bắt buộc: chọn kiểu **Create a new repository** / tạo mới (không clone từ GitHub).

### Bước 5 — Create
1. Bấm nút **Create**.
2. Đợi vài giây đến khi thấy repo `dao-ngoc-plus` xuất hiện trong danh sách.

**Xong A1 khi:** trong danh sách Git có dòng `dao-ngoc-plus`.

---

## A2. Copy đường dẫn (Clone URL) để Mac đẩy code vào

### Bước 1 — Mở Manage
1. Trong danh sách Git, tìm `dao-ngoc-plus`.
2. Bấm **Manage** (hoặc biểu tượng bánh răng / Manage).

### Bước 2 — Copy Clone URL
1. Trong trang Manage, tìm dòng **Clone URL** (đôi khi tên **Repository URL**).
2. Bấm nút **Copy** bên cạnh, hoặc bôi đen URL rồi Cmd+C.

![Copy Clone URL](docs/cpanel-a2-copy-url.jpg)

URL thường nhìn giống 1 trong 2 kiểu này:

```text
ssh://sr079whciq1f@daongocplus.vn:PORT/home/sr079whciq1f/repositories/dao-ngoc-plus
```

hoặc

```text
https://daongocplus.vn/git/dao-ngoc-plus.git
```

3. Dán tạm vào Ghi chú / Notes trên Mac (sẽ dùng ở **Phần B**).

**Xong A2 khi:** bạn đã lưu được 1 dòng URL dài đó.

---

## A3. Biết chỗ Deploy (chưa cần bấm nhiều)

1. Vẫn trong **Manage** của repo `dao-ngoc-plus`.
2. Mở tab tên gần giống một trong các tên sau:
   - **Pull or Deploy**
   - **Deployment**
   - **Deploy**
3. Bạn sẽ thấy nút kiểu **Deploy HEAD Commit** (sau này dùng nếu muốn deploy tay).
4. Không cần cấu hình thêm: khi Mac `git push cpanel`, file `.cpanel.yml` trong repo sẽ tự copy thư mục `out/` vào:

```text
/home/sr079whciq1f/notejs.daongocplus.vn/
```

**Xong A3 khi:** bạn đã thấy được tab Deploy / nút Deploy HEAD Commit.

---

## Checklist phần A (đánh dấu)

- [ ] Đã tạo repo `dao-ngoc-plus` path `repositories/dao-ngoc-plus`
- [ ] Đã copy Clone URL và lưu lại
- [ ] Đã thấy tab Deploy trong Manage

Xong checklist → sang **Phần B** (Mac).

---

# PHẦN B — Trên Mac (1 lần)

Mở **Terminal**:

```bash
cd ~/dao-ngoc-plus   # đổi nếu project nằm chỗ khác

# Dán đúng Clone URL đã copy ở A2
git remote add cpanel "DÁN_CLONE_URL_CPANEL_VÀO_ĐÂY"

# Kiểm tra đã có remote cpanel
git remote -v
```

### Nếu Clone URL bắt đầu bằng `ssh://` — thêm khóa SSH (1 lần)

1. Trên Mac:
```bash
ssh-keygen -t ed25519 -C "cpanel-deploy"
# Enter hết (không bắt buộc đặt mật khẩu)
```
2. Hiện khóa công khai:
```bash
cat ~/.ssh/id_ed25519.pub
```
3. Copy toàn bộ dòng bắt đầu bằng `ssh-ed25519 ...`
4. cPanel → Search `SSH` → **SSH Access** / **Manage SSH Keys** → **Import Key** → dán → **Authorize**

---

# PHẦN C — Mỗi lần cập nhật website

```bash
cd ~/dao-ngoc-plus
npm run build
git add -A
git commit -m "cap nhat noi dung"
git push origin main
git push cpanel main
```

Rồi mở https://daongocplus.vn và Ctrl+F5.

---

## Webhook? (không bắt buộc)

Không cần webhook nếu bạn dùng `git push cpanel main`.

Origin/Cursor thường **không có** Webhooks như GitHub. Cách push thẳng lên cPanel ổn định hơn.

---

## Lỗi thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Không tìm thấy Git Version Control | Hosting chưa bật Git — hỏi Tenten hỗ trợ |
| Create báo path đã tồn tại | Đổi path thành `repositories/dao-ngoc-plus-web` |
| Push bị từ chối | Chưa Authorize SSH key (Phần B) |
| Website không đổi | Quên `npm run build` trước khi commit |
| Vẫn 503 | STOP hẳn Setup Node.js App |

---

## File trong repo liên quan

- `.cpanel.yml` — lệnh copy `out/` ra Document Root  
- `out/` — bản website static đã build  
- `docs/cpanel-a1-create-repo.jpg` / `docs/cpanel-a2-copy-url.jpg` — ảnh minh họa phần A
