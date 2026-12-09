# Hướng dẫn upload Đảo Ngọc Plus lên Tenten

File zip đã build sẵn. Bạn chỉ cần upload và bật Node.js App.

## Bước 1 — Upload

1. Đăng nhập cPanel Tenten.
2. Mở **File Manager**.
3. Tạo thư mục mới, ví dụ: `dao-ngoc-plus` (có thể đặt trong `home` hoặc `public_html`).
4. Upload file `dao-ngoc-plus-tenten.zip` vào thư mục đó.
5. Chuột phải → **Extract** để giải nén.

Sau khi giải nén, trong thư mục phải thấy:

- `server.js`
- `package.json`
- `.next/`
- `public/`

## Bước 2 — Setup Node.js App

1. cPanel → **Setup Node.js App** → **Create Application**
2. Điền:
   - **Node.js version:** 20.x (hoặc mới nhất đang hỗ trợ)
   - **Application mode:** Production
   - **Application root:** đường dẫn tới thư mục vừa giải nén (ví dụ `dao-ngoc-plus`)
   - **Application URL:** chọn tên miền muốn gắn (vd `daongocplus.vn`)
   - **Application startup file:** `server.js`
3. Bấm **Create**.

## Bước 3 — Cài package và chạy

1. Trong app vừa tạo, bấm **Run NPM Install**.
2. Đợi xong.
3. Bấm **Restart** / **Start**.
4. Mở tên miền kiểm tra.

## Trỏ tên miền

- Domain mua ở Tenten: chọn domain đó ở **Application URL**.
- Domain mua chỗ khác: trỏ nameserver/A record về hosting Tenten, rồi gắn domain vào app.

## HTTPS

cPanel → **SSL/TLS Status** → gắn Let’s Encrypt cho domain.

## Lưu ý

- Không cần upload `node_modules` (đã loại khỏi zip).
- Không chạy lại `npm run build` trên hosting trừ khi bắt buộc (RAM có thể thiếu).
- Nếu lỗi, Restart app sau khi Run NPM Install.
