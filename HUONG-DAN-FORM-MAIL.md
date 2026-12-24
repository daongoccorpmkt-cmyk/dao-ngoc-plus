# Form liên hệ — gửi mail về daongocplus@gmail.com

## Vì sao form báo thành công nhưng Gmail chưa thấy mail?

Trên cPanel, hàm `mail()` đôi khi trả về thành công nhưng thư không tới Gmail (thiếu hộp thư domain, chưa SMTP, hoặc bị lọc spam).

Website đã xử lý:

1. **Lưu dự phòng** mọi lượt gửi vào `contact-leads.log` trên hosting (không mở được từ web), kèm dòng `delivery` (thành công / lỗi SMTP).
2. **Gửi qua SMTP** tới **`lien-he@daongocplus.vn`** (không gửi thẳng Gmail — dễ bị chặn). Bạn đã **forward** `lien-he` → `daongocplus@gmail.com`.
3. Nếu `smtp_pass` sai, form có thể báo **lỗi gửi** thay vì báo thành công giả.

## Cấu hình trên cPanel (làm một lần)

### 1. Tạo hộp thư domain

1. Vào **Email Accounts**.
2. Tạo `lien-he@daongocplus.vn` và đặt mật khẩu.

### 2. Forwarder (khuyến nghị)

1. Vào **Forwarders**.
2. Forward `lien-he@daongocplus.vn` → `daongocplus@gmail.com`.

### 3. Điền mật khẩu SMTP cho website

Sau khi deploy, mở File Manager:

`/home/sr079whciq1f/notejs.daongocplus.vn/contact-mail-config.php`

Sửa dòng:

```php
'smtp_pass' => 'MAT_KHAU_HOP_THU',
```

Deploy sau này **giữ file này** (đã cấu hình trong `.cpanel.yml`).

### 4. Kiểm tra

1. Gửi thử form tại https://daongocplus.vn/lien-he/
2. Kiểm tra Gmail (kể cả **Spam**).
3. Mở `contact-leads.log` — dòng `"event":"delivery"` có `primary_ok: true` là SMTP đã gửi được.
4. **Test SMTP (tuỳ chọn):** trong `contact-mail-config.php` đặt `'selftest_secret' => 'abc123'`, mở  
   `https://daongocplus.vn/contact-mail-selftest.php?key=abc123`  
   → `ok: true` là đăng nhập SMTP đúng. Xóa `selftest_secret` sau khi test.

### SMTP vẫn lỗi?

**Lỗi `getaddrinfo for mail.daongocplus.vn`:** hosting không tìm thấy tên `mail.` — trong `contact-mail-config.php` đặt `'smtp_host' => 'localhost'`, hoặc **Zone Editor** thêm bản ghi **A** `mail` trỏ IP server.

Trong **cPanel → Email Accounts → `lien-he@` → Connect Devices / Set up mail client**:

1. Copy **Outgoing Server** → `smtp_host` (thường `localhost` hoặc `mail.daongocplus.vn`).
2. Copy **Port** + loại mã hoá:
   - **465** → `'smtp_encryption' => 'ssl'`
   - **587** → `'smtp_encryption' => 'tls'`
3. `smtp_user` = `lien-he@daongocplus.vn`, `smtp_pass` = mật khẩu hộp thư (nếu quên: **Manage** → **Change Password**).

Lỗi **`auth_pass`** = sai mật khẩu trong `contact-mail-config.php`, không phải lỗi form.

Sau deploy mới, nếu SMTP vẫn lỗi, hệ thống có thể gửi nội bộ tới `lien-he@` bằng `mail()` (forward vẫn đẩy sang Gmail).

## Mail vào Spam Gmail?

Gửi qua `lien-he@daongocplus.vn` là đúng; Gmail lọc spam khi domain chưa xác thực đầy đủ.

Trên **cPanel**:

1. **Email → Email Deliverability** (Khả năng gửi mail) → chọn domain **`daongocplus.vn`**.
2. Bật / sửa **DKIM** và **SPF** theo nút **Repair** / **Install** (cài bản ghi DNS).
3. Chờ DNS cập nhật (thường vài giờ đến 24h).
4. Trong Gmail: mở một thư form → **Không phải thư rác** → tùy chọn **Luôn chuyển các tin từ ... vào Hộp thư đến** (nếu có).

Tuỳ chọn sau: thêm **DMARC** khi SPF + DKIM đã xanh trong Email Deliverability.

## File liên quan

- `public/contact.php` — nhận form
- `public/contact-mailer.php` — SMTP / mail()
- `public/contact-mail-config.php` — mật khẩu SMTP (chỉnh trên server)
- `public/contact-mail-config.sample.php` — mẫu tham khảo