<?php
declare(strict_types=1);

/**
 * Điền smtp_pass = mật khẩu hộp thư lien-he@daongocplus.vn trên cPanel.
 * File này được giữ khi deploy (không bị ghi đè nếu đã chỉnh trên hosting).
 */
return [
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
    'selftest_secret' => '',
];