# Hướng dẫn upload Đảo Ngọc Plus lên Tenten (bản static)

Hosting Tenten shared của bạn không chạy được Next.js 16 bằng Node app (lỗi GLIBC).  
Vì vậy site được xuất thành **HTML tĩnh** — giao diện giữ nguyên.

## Bước 1 — Tắt Node app (quan trọng)

1. cPanel → **Setup Node.js App**
2. Mở app `daongocplus.vn` → bấm **STOP APP**
3. Có thể **Destroy/Remove** app Node sau (không bắt buộc ngay)

## Bước 2 — Dọn Document Root

1. Domains → Manage `daongocplus.vn`
2. Document Root trỏ tới thư mục bạn sẽ upload (vd `nodejs.daongocplus.vn`)
3. File Manager → vào thư mục đó → xóa các file Node cũ nếu còn:
   - `server.js`, `package.json`, `node_modules`, `.next`, `stderr.log`…

## Bước 3 — Upload zip static

1. Upload `dao-ngoc-plus-static-tenten.zip`
2. Extract
3. Đảm bảo trong Document Root thấy:
   - `index.html`
   - thư mục `_next/`
   - thư mục `du-an/`, `dich-vu/`, `gioi-thieu/`…
   - `.htaccess`

Nếu giải nén ra thêm 1 folder bọc ngoài, hãy **move toàn bộ nội dung** ra Document Root.

## Bước 4 — Kiểm tra

Mở `https://daongocplus.vn` (Ctrl+F5).

Không cần Run NPM Install / Restart Node nữa.
