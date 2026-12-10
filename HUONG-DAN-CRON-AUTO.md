# Setup 1 lần: Cron

![Cron auto deploy](docs/cpanel-cron-auto-deploy.jpg)
 tự cập nhật web (không cần Webhook / không bấm 2 nút)

Một số hosting Tenten **không có Webhook URL**. Dùng **Cron Jobs** thay thế.

Sau bước này: mình đẩy GitHub → trong vòng ~1 phút website tự cập nhật.

---

## Bước 1 — Mở Cron Jobs

1. Đăng nhập cPanel  
2. Ô Search gõ: `Cron`  
3. Bấm **Cron Jobs**

---

## Bước 2 — Thêm lệnh chạy mỗi phút

1. Mục **Add New Cron Job**
2. **Common Settings:** chọn **Once Per Minute** (`* * * * *`)  
   (hoặc Every 5 Minutes nếu muốn nhẹ hơn)
3. Ô **Command** — dán **nguyên dòng** sau:

```bash
cd /home/sr079whciq1f/repositories/dao-ngoc-plus && /usr/bin/git fetch origin && /usr/bin/git reset --hard origin/main && /bin/cp -RF out/. /home/sr079whciq1f/notejs.daongocplus.vn/
```

4. Bấm **Add New Cron Job**

---

## Bước 3 — Kiểm tra

1. Trong danh sách Cron phải thấy lệnh vừa thêm  
2. Nhắn mình “cron xong” → mình đẩy 1 bản nhỏ  
3. Đợi ~1–2 phút → Ctrl+F5 https://daongocplus.vn  

---

## Lưu ý

- **Không** xóa Cron này nếu muốn web tự cập nhật.  
- Folder deploy đúng là `notejs.daongocplus.vn` (không phải `nodejs`).  
- Repo GitHub đang **Public** nên `git fetch` không cần mật khẩu.

## Nếu Cron báo lỗi

- Sai path `git`: thử `/bin/git` thay `/usr/bin/git`  
- Hỏi Tenten: “giúp bật Cron và xác nhận path git”
