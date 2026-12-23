<?php
declare(strict_types=1);

/**
 * Form liên hệ daongocplus.vn — gửi mail qua PHP mail() trên cPanel.
 * Trên hosting: tạo hộp thư lien-he@daongocplus.vn (Email Accounts) để From hợp lệ.
 */
const CONTACT_TO = 'daongocplus@gmail.com';
const CONTACT_FROM = 'lien-he@daongocplus.vn';
const CONTACT_FROM_NAME = 'Đảo Ngọc Plus Website';

header('Content-Type: application/json; charset=UTF-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'method_not_allowed']);
    exit;
}

$secFetchSite = $_SERVER['HTTP_SEC_FETCH_SITE'] ?? '';
if ($secFetchSite !== '' && $secFetchSite !== 'same-origin' && $secFetchSite !== 'none') {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'forbidden']);
    exit;
}

function contact_field(string $key): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

/** Honeypot — bot điền thì bỏ qua nhưng trả ok. */
if (contact_field('company') !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

$name = contact_field('name');
$phone = contact_field('phone');
$email = contact_field('email');
$type = contact_field('type');
$message = contact_field('message');

if ($name === '' || $phone === '' || $type === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'validation']);
    exit;
}

if (
    strlen($name) > 120
    || strlen($phone) > 40
    || strlen($email) > 120
    || strlen($type) > 80
    || strlen($message) > 5000
) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'validation']);
    exit;
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'validation']);
    exit;
}

$subjectRaw = 'Liên hệ website Đảo Ngọc Plus — ' . $name;
$subject = '=?UTF-8?B?' . base64_encode($subjectRaw) . '?=';

$body = "Yêu cầu tư vấn mới từ daongocplus.vn\n\n";
$body .= "Họ tên: {$name}\n";
$body .= "Điện thoại: {$phone}\n";
$body .= "Email khách: " . ($email !== '' ? $email : '(không có)') . "\n";
$body .= "Loại công trình: {$type}\n\n";
$body .= "Nội dung:\n{$message}\n\n";
$body .= "---\n";
$body .= 'Thời gian (server): ' . date('Y-m-d H:i:s') . "\n";
$body .= 'IP: ' . ($_SERVER['REMOTE_ADDR'] ?? '') . "\n";

$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= 'From: ' . CONTACT_FROM_NAME . ' <' . CONTACT_FROM . ">\r\n";
if ($email !== '') {
    $headers .= "Reply-To: {$name} <{$email}>\r\n";
} else {
    $headers .= 'Reply-To: ' . CONTACT_TO . "\r\n";
}

$sent = @mail(CONTACT_TO, $subject, $body, $headers, '-f' . CONTACT_FROM);

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'mail_failed']);
    exit;
}

echo json_encode(['ok' => true]);