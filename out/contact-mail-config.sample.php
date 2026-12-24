<?php
declare(strict_types=1);

/**
 * Sao chép thành contact-mail-config.php trên hosting (một lần), điền smtp_pass.
 * Deploy giữ file contact-mail-config.php đã chỉnh (xem .cpanel.yml).
 */
return [
    /** Mail tới hộp domain → forwarder cPanel chuyển sang Gmail. */
    'to' => 'lien-he@daongocplus.vn',
    'to_domain_copy' => '',
    'from_email' => 'lien-he@daongocplus.vn',
    'from_name' => 'Đảo Ngọc Plus Website',
    'use_smtp' => true,
    'smtp_host' => 'mail.daongocplus.vn',
    'smtp_port' => 465,
    'smtp_encryption' => 'ssl',
    'smtp_user' => 'lien-he@daongocplus.vn',
    'smtp_pass' => '',
    'smtp_verify_ssl' => false,
    /** Tạm bật để mở /contact-mail-selftest.php?key=... rồi xóa sau khi test. */
    'selftest_secret' => '',
];