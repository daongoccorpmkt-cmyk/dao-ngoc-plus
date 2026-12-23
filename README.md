# Đảo Ngọc Plus

Website giới thiệu Đảo Ngọc Plus — kiến trúc, nội thất và thi công trọn gói tại Đà Nẵng. Nội dung lấy từ trang gốc, giao diện thiết kế lại hoàn toàn.

## Chạy local

```bash
npm install
npm run dev
```

Mở [http://localhost:3457](http://localhost:3457) (hoặc cổng bạn cấu hình).

## Build

```bash
npm run build
npm start
```

## Cấu trúc chính

- `src/app` — các trang: Trang chủ, Giới thiệu, Dịch vụ, Dự án, Quy trình, Góc Đảo Ngọc, Liên hệ
- `src/data/site.ts` — toàn bộ nội dung và dự án
- `src/components` — header, footer, form liên hệ, gallery dự án
- `public/images` — ảnh công trình và dịch vụ

Form liên hệ gửi tới `daongocplus@gmail.com` qua `public/contact.php` trên hosting cPanel.

Trên Tenten/cPanel, tạo hộp thư `lien-he@daongocplus.vn` (Email Accounts) để địa chỉ gửi (`From`) hợp lệ. Sau mỗi lần build, file `out/contact.php` được deploy cùng website.
