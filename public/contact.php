<?php
declare(strict_types=1);

require_once __DIR__ . '/contact-mailer.php';

$config = contact_load_mail_config();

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

$replyEmail = $email;
$headers = contact_build_headers($config, $name, $replyEmail);

contact_log_lead([
    'event' => 'submission',
    'name' => $name,
    'phone' => $phone,
    'email' => $email,
    'type' => $type,
    'message' => $message,
    'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
]);

$primaryTo = (string) $config['to'];
$primaryResult = contact_deliver_message(
    $config,
    $primaryTo,
    $subject,
    $body,
    $headers,
    $name,
    $replyEmail
);

$copyAttempted = false;
$copyResult = ['ok' => false, 'via' => 'skip', 'error' => ''];
$domainCopy = (string) ($config['to_domain_copy'] ?? '');
if ($domainCopy !== '' && $domainCopy !== $primaryTo) {
    $copyAttempted = true;
    $copyResult = contact_deliver_message(
        $config,
        $domainCopy,
        $subject,
        $body,
        $headers,
        $name,
        $replyEmail
    );
}

contact_log_lead([
    'event' => 'delivery',
    'name' => $name,
    'phone' => $phone,
    'primary_to' => $primaryTo,
    'primary_ok' => $primaryResult['ok'],
    'primary_via' => $primaryResult['via'],
    'primary_error' => $primaryResult['error'],
    'copy_to' => $domainCopy,
    'copy_ok' => $copyResult['ok'],
    'copy_error' => $copyResult['error'],
]);

if (!$primaryResult['ok'] && (!$copyAttempted || !$copyResult['ok'])) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'mail_failed',
        'detail' => $primaryResult['error'] ?: $copyResult['error'],
    ]);
    exit;
}

echo json_encode(['ok' => true]);