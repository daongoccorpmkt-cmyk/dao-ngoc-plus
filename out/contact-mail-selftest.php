<?php
declare(strict_types=1);

require_once __DIR__ . '/contact-mailer.php';

header('Content-Type: application/json; charset=UTF-8');

$config = contact_load_mail_config();
$secret = (string) ($config['selftest_secret'] ?? '');
$key = is_string($_GET['key'] ?? null) ? (string) $_GET['key'] : '';

if ($secret === '' || !hash_equals($secret, $key)) {
    http_response_code(404);
    echo json_encode(['ok' => false, 'error' => 'not_found']);
    exit;
}

$result = contact_smtp_selftest($config);
echo json_encode(
    [
        'ok' => $result['ok'],
        'error' => $result['error'],
        'host_used' => $result['host'] ?? $config['smtp_host'],
        'port_used' => $result['port'] ?? $config['smtp_port'],
        'encryption_used' => $result['encryption'] ?? $config['smtp_encryption'],
        'smtp_host_config' => $config['smtp_host'],
        'smtp_port' => $config['smtp_port'],
        'smtp_user' => $config['smtp_user'],
        'pass_configured' => (string) $config['smtp_pass'] !== '',
    ],
    JSON_UNESCAPED_UNICODE
);