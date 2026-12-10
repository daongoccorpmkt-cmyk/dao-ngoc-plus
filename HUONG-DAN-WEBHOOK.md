# Setup 1 lần: Webhook (không cần bấm Update / Deploy nữa)

Sau bước này: mỗi lần code lên GitHub → cPanel **tự pull + deploy** ra daongocplus.vn.

![Webhook 1 lan](docs/cpanel-webhook-once.jpg)

---

## Bước 1 — Copy Webhook URL trên cPanel

1. cPanel → **Git Version Control**
2. Dòng `dao-ngoc-plus` → **Manage**
3. Tab **Basic Information** (hoặc Pull or Deploy — tùy giao diện)
4. Tìm dòng **Webhook URL** / **Clone URL** khu vực Deploy  
   (thường là URL dài, có thể bắt đầu bằng `https://` và chứa `/cgi/` hoặc token)
5. Bấm **Copy**

> Nếu không thấy chữ Webhook URL: kéo xuống hết trang Basic Information, hoặc xem mục “Deployment”.

---

## Bước 2 — Dán vào GitHub (1 lần)

1. Mở: https://github.com/daongoccorpmkt-cmyk/dao-ngoc-plus/settings/hooks  
   (đăng nhập đúng tài khoản GitHub)
2. Bấm **Add webhook**
3. Điền:
   - **Payload URL:** dán Webhook URL vừa copy
   - **Content type:** chọn `application/json`
   - **Which events:** chọn **Just the push event**
   - **Active:** tick
4. Bấm **Add webhook**

---

## Bước 3 — Kiểm tra

1. Vào lại hook vừa tạo → **Recent Deliveries**
2. Nhờ mình đẩy 1 commit nhỏ lên GitHub, hoặc bấm **Redeliver**
3. Phải thấy dấu ✓ / code **200**
4. Mở https://daongocplus.vn → Ctrl+F5 — nội dung mới hiện

---

## Từ đó trở đi

Bạn **không** cần bấm Update from Remote / Deploy HEAD Commit nữa.

Luồng: mình đẩy GitHub → webhook gọi cPanel → web tự cập nhật.

---

## Nếu webhook lỗi

| Hiện tượng | Xử lý |
|---|---|
| Recent Deliveries đỏ / lỗi | Copy lại Webhook URL từ cPanel, Edit webhook GitHub |
| Push OK nhưng web không đổi | Trong cPanel Git → Deploy thử 1 lần xem `.cpanel.yml` còn chạy không |
| Không thấy Webhook URL trên cPanel | Hỏi Tenten bật Git Deployment Webhook |
