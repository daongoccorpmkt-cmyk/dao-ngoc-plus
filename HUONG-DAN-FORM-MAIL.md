# Form liên hệ — gửi mail về daongocplus@gmail.com

## Vì sao form báo thành công nhưng Gmail chưa thấy mail?

Trên cPanel, hàm `mail()` đôi khi trả về thành công nhưng thư không tới Gmail (thiếu hộp thư domain, chưa SMTP, hoặc bị lọc spam).

Website đã xử lý:

1. **Lưu dự phòng** mọi lượt gửi vào `contact-leads.log` trên hosting (không truy cập được từ web).
2. **Gửi qua SMTP** khi đã cấu hình mật khẩu trong `contact-mail-config.php`.
3. **Gửi thêm bản sao** tới `lien-he@daongocplus.vn` (nên forward sang Gmail).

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
3. Nếu vẫn chưa có mail, mở `contact-leads.log` trên hosting để xem khách đã gửi gì.

## File liên quan

- `public/contact.php` — nhận form
- `public/contact-mailer.php` — SMTP / mail()
- `public/contact-mail-config.php` — mật khẩu SMTP (chỉnh trên server)
- `public/contact-mail-config.sample.php` — mẫu tham khảo