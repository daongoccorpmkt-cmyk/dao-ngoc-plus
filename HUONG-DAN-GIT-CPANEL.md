# Setup 1 lần: Git Mac → cPanel tự cập nhật daongocplus.vn

Mục tiêu: trên Mac chỉ cần `build` + `push` là website tự cập nhật.

![Setup 1 lan cPanel Git](docs/cpanel-git-setup-once.jpg)

## Sơ đồ

```
Mac (code) → git push → remote cpanel → .cpanel.yml copy out/ → notejs.daongocplus.vn
```

Cách **ổn định nhất** trên Tenten: push thẳng vào **Git repo trên cPanel** (không phụ thuộc webhook Origin).

---

## Bước A — Trên cPanel (1 lần)

### A1. Tạo repo Git
1. Đăng nhập cPanel Tenten  
2. Mở **Git Version Control**  
3. Bấm **Create**  
4. Điền:
   - **Clone URL**: để trống / tạo repo trống (Create a new repository)  
     *Nếu giao diện bắt Clone URL: chọn “Create a repository” (không clone từ ngoài).*
   - **Repository Path**: ví dụ `repositories/dao-ngoc-plus`  
     (không đặt trùng Document Root website)
   - **Repository Name**: `dao-ngoc-plus`
5. Create

### A2. Lấy Clone URL của repo cPanel
1. Trong danh sách Git → **Manage** repo vừa tạo  
2. Copy **Clone URL** (thường dạng SSH hoặc HTTPS của hosting)  
   Ví dụ kiểu:  
   `ssh://sr079whciq1f@daongocplus.vn:PORT/home/sr079whciq1f/repositories/dao-ngoc-plus`  
   hoặc HTTPS tương tự.

### A3. Bật Deploy
1. Vẫn trong **Manage**  
2. Tab **Pull or Deploy** / **Deploy**  
3. Đảm bảo có thể **Deploy HEAD Commit**  
4. Repo phải có file `.cpanel.yml` (đã có trong source) thì Deploy mới chạy

---

## Bước B — Trên Mac (1 lần)

Mở Terminal:

```bash
cd ~/dao-ngoc-plus   # hoặc đường dẫn project của bạn

# Thêm remote cPanel (dán đúng Clone URL bạn copy ở A2)
git remote add cpanel "DÁN_CLONE_URL_CPANEL_VÀO_ĐÂY"

# Kiểm tra
git remote -v
```

Nếu repo trên Mac chưa có, clone Origin trước rồi mới `remote add cpanel`.

### SSH key (nếu Clone URL là SSH)
1. Mac: `ssh-keygen -t ed25519 -C "cpanel-deploy"`  
2. Copy `~/.ssh/id_ed25519.pub`  
3. cPanel → **SSH Access** / **Manage SSH Keys** → Import key  
4. Authorize key

---

## Bước C — Mỗi lần đăng bài / sửa web (trên Mac)

```bash
cd ~/dao-ngoc-plus
npm run build
git add -A
git commit -m "cap nhat noi dung"
git push origin main      # lưu trên Origin (tuỳ chọn)
git push cpanel main      # đẩy lên host → tự deploy ra website
```

Sau `git push cpanel main`, cPanel chạy `.cpanel.yml` và copy `out/` vào:

`/home/sr079whciq1f/notejs.daongocplus.vn/`

Mở `https://daongocplus.vn` (Ctrl+F5).

---

## Nếu muốn Webhook (push Origin → cPanel tự pull)

1. cPanel Git → Manage → copy **Deployment / Webhook URL**  
2. Nếu remote Origin/GitHub có **Settings → Webhooks** → Add webhook  
3. Dán URL, event **push**  
4. Mỗi lần `git push origin main`, cPanel pull rồi deploy

> Origin của Cursor có thể **không có Webhooks** như GitHub. Khi đó dùng cách **push cpanel** ở trên (khuyên dùng).

---

## Checklist lỗi thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Deploy không chạy | Thiếu `.cpanel.yml` hoặc chưa commit file này |
| Website không đổi | Chưa `npm run build` / chưa có thư mục `out/` trong commit |
| Push bị từ chối | Sai SSH key / chưa authorize key trên cPanel |
| Copy sai chỗ | Sai `DEPLOYPATH` trong `.cpanel.yml` |
| Vẫn 503 | Tắt hẳn **Setup Node.js App** (STOP APP) |

---

## File liên quan trong repo

- `.cpanel.yml` — script copy `out/` ra Document Root  
- `out/` — bản static đã build (cần có trong Git để host không phải build)
