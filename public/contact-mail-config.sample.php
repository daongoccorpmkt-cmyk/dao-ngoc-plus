<?php
declare(strict_types=1);

/**
 * Sao chép file này thành contact-mail-config.php trên hosting (một lần),
 * điền mật khẩu hộp thư lien-he@daongocplus.vn.
 * File contact-mail-config.php được giữ khi deploy (xem .cpanel.yml).
 */
return [
    'to' => 'daongocplus@gmail.com',
    /** Gửi thêm bản sao vào hộp thư domain (nên bật forwarder → Gmail trên cPanel). */
    'to_domain_copy' => 'lien-he@daongocplus.vn',
    'from_email' => 'lien-he@daongocplus.vn',
    'from_name' => 'Đảo Ngọc Plus Website',
    /** true + smtp_pass đầy đủ → gửi qua SMTP (ổn định hơn mail()). */
    'use_smtp' => true,
    'smtp_host' => 'mail.daongocplus.vn',
    'smtp_port' => 465,
    'smtp_encryption' => 'ssl',
    'smtp_user' => 'lien-he@daongocplus.vn',
    'smtp_pass' => '',
];