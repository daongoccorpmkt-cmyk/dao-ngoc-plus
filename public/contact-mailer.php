<?php
declare(strict_types=1);

function contact_load_mail_config(): array
{
    $defaults = [
        /** Nhận qua hộp domain; đã forward → Gmail trên cPanel. */
        'to' => 'lien-he@daongocplus.vn',
        'to_domain_copy' => '',
        'from_email' => 'lien-he@daongocplus.vn',
        'from_name' => 'Đảo Ngọc Plus Website',
        'use_smtp' => true,
        'smtp_host' => 'localhost',
        'smtp_port' => 587,
        'smtp_encryption' => 'tls',
        'smtp_user' => 'lien-he@daongocplus.vn',
        'smtp_pass' => '',
        /** Hosting shared thường lỗi SSL khi verify chứng chỉ mail.* */
        'smtp_verify_ssl' => false,
        'selftest_secret' => '',
        /** SMTP hết cách → thử mail() gửi nội bộ tới @daongocplus.vn (Exim cPanel). */
        'fallback_mail_local' => true,
        'mail_domain' => 'daongocplus.vn',
    ];

    $configFile = __DIR__ . '/contact-mail-config.php';
    if (is_readable($configFile)) {
        $custom = include $configFile;
        if (is_array($custom)) {
            return array_merge($defaults, $custom);
        }
    }

    return $defaults;
}

function contact_log_lead(array $payload): void
{
    $payload['logged_at'] = date('c');
    $line = json_encode($payload, JSON_UNESCAPED_UNICODE) . "\n";
    @file_put_contents(__DIR__ . '/contact-leads.log', $line, FILE_APPEND | LOCK_EX);
}

function contact_build_headers(
    array $config,
    string $replyToName,
    string $replyToEmail
): string {
    $fromEmail = (string) $config['from_email'];
    $fromName = (string) $config['from_name'];

    $headers = "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $headers .= 'From: ' . contact_encode_address($fromName, $fromEmail) . "\r\n";

    if ($replyToEmail !== '') {
        $headers .= 'Reply-To: ' . contact_encode_address($replyToName, $replyToEmail) . "\r\n";
    }

    $headers .= 'Return-Path: ' . $fromEmail . "\r\n";
    $headers .= "X-Mailer: PHP/" . PHP_VERSION . "\r\n";

    return $headers;
}

function contact_encode_address(string $name, string $email): string
{
    if ($name === '') {
        return $email;
    }

    return '=?UTF-8?B?' . base64_encode($name) . '?= <' . $email . '>';
}

function contact_send_via_mail(
    array $config,
    string $to,
    string $subjectEncoded,
    string $body,
    string $headers
): array {
    $fromEmail = (string) $config['from_email'];
    @ini_set('sendmail_from', $fromEmail);

    $ok = @mail($to, $subjectEncoded, $body, $headers, '-f' . $fromEmail);

    return [
        'ok' => $ok,
        'via' => 'mail',
        'error' => $ok ? '' : 'mail() returned false',
    ];
}

/**
 * @return list<string>
 */
function contact_smtp_hosts_to_try(array $config): array
{
    $primary = (string) $config['smtp_host'];
    $hosts = [$primary];
    foreach (['localhost', '127.0.0.1', 'mail.daongocplus.vn', 'daongocplus.vn'] as $candidate) {
        if ($candidate !== $primary && !in_array($candidate, $hosts, true)) {
            $hosts[] = $candidate;
        }
    }
    return $hosts;
}

function contact_smtp_is_connect_error(string $error): bool
{
    $lower = strtolower($error);
    return str_contains($lower, 'getaddrinfo')
        || str_contains($lower, 'connect')
        || str_contains($lower, 'connection refused')
        || str_contains($lower, 'timed out');
}

function contact_smtp_is_auth_error(string $error): bool
{
    $lower = strtolower($error);
    return str_contains($lower, 'auth_pass')
        || str_contains($lower, 'auth_user')
        || str_contains($lower, 'auth:');
}

/**
 * @return list<array{port: int, encryption: string}>
 */
function contact_smtp_profiles(array $config): array
{
    $configuredPort = (int) $config['smtp_port'];
    $configuredEnc = strtolower((string) $config['smtp_encryption']);

    $candidates = [
        [$configuredPort, $configuredEnc],
        [587, 'tls'],
        [465, 'ssl'],
        [26, 'ssl'],
        [26, 'tls'],
        [25, 'none'],
    ];

    $profiles = [];
    $seen = [];
    foreach ($candidates as [$port, $encryption]) {
        $key = $port . '|' . $encryption;
        if (isset($seen[$key])) {
            continue;
        }
        $seen[$key] = true;
        $profiles[] = ['port' => $port, 'encryption' => $encryption];
    }

    return $profiles;
}

function contact_recipient_on_mail_domain(string $to, array $config): bool
{
    $domain = strtolower((string) ($config['mail_domain'] ?? 'daongocplus.vn'));
    return str_ends_with(strtolower($to), '@' . $domain);
}

/**
 * @return array{ok: bool, via: string, error: string}
 */
function contact_send_via_smtp(
    array $config,
    string $to,
    string $subjectEncoded,
    string $body,
    string $replyToName,
    string $replyToEmail
): array {
    $last = ['ok' => false, 'via' => 'smtp', 'error' => 'smtp unavailable'];
    $lastAuth = null;

    foreach (contact_smtp_hosts_to_try($config) as $host) {
        foreach (contact_smtp_profiles($config) as $profile) {
            $tryConfig = $config;
            $tryConfig['smtp_host'] = $host;
            $tryConfig['smtp_port'] = $profile['port'];
            $tryConfig['smtp_encryption'] = $profile['encryption'];

            $last = contact_smtp_send_once(
                $tryConfig,
                $to,
                $subjectEncoded,
                $body,
                $replyToName,
                $replyToEmail
            );

            if ($last['ok']) {
                return $last;
            }

            if (contact_smtp_is_connect_error($last['error'])) {
                continue;
            }

            if (contact_smtp_is_auth_error($last['error'])) {
                $lastAuth = $last;
                continue;
            }

            return $last;
        }
    }

    return $lastAuth ?? $last;
}

/**
 * @return array{ok: bool, via: string, error: string}
 */
function contact_smtp_send_once(
    array $config,
    string $to,
    string $subjectEncoded,
    string $body,
    string $replyToName,
    string $replyToEmail
): array {
    $host = (string) $config['smtp_host'];
    $port = (int) $config['smtp_port'];
    $encryption = strtolower((string) $config['smtp_encryption']);
    $user = (string) $config['smtp_user'];
    $pass = (string) $config['smtp_pass'];
    $fromEmail = (string) $config['from_email'];
    $fromName = (string) $config['from_name'];
    $verifySsl = !empty($config['smtp_verify_ssl']);

    if ($pass === '') {
        return ['ok' => false, 'via' => 'smtp', 'error' => 'smtp_pass empty'];
    }

    $remote = $encryption === 'ssl'
        ? 'ssl://' . $host . ':' . $port
        : 'tcp://' . $host . ':' . $port;

    $socket = @stream_socket_client(
        $remote,
        $errno,
        $errstr,
        25,
        STREAM_CLIENT_CONNECT,
        stream_context_create([
            'ssl' => [
                'verify_peer' => $verifySsl,
                'verify_peer_name' => $verifySsl,
                'allow_self_signed' => !$verifySsl,
            ],
        ])
    );

    if ($socket === false) {
        return [
            'ok' => false,
            'via' => 'smtp',
            'error' => 'connect (' . $host . ':' . $port . ' ' . $encryption . '): '
                . $errstr . ' (' . $errno . ')',
        ];
    }

    $read = static function () use ($socket): string {
        $data = '';
        while (($line = fgets($socket, 515)) !== false) {
            $data .= $line;
            if (isset($line[3]) && $line[3] === ' ') {
                break;
            }
        }
        return $data;
    };

    $write = static function (string $command) use ($socket): void {
        fwrite($socket, $command . "\r\n");
    };

    $expect = static function (string $response, array $codes): bool {
        $code = (int) substr($response, 0, 3);
        return in_array($code, $codes, true);
    };

    $fail = static function (string $step, string $response) use ($socket): array {
        fclose($socket);
        $snippet = trim(preg_replace('/\s+/', ' ', $response) ?? $response);
        if (strlen($snippet) > 200) {
            $snippet = substr($snippet, 0, 200) . '…';
        }
        return ['ok' => false, 'via' => 'smtp', 'error' => $step . ': ' . $snippet];
    };

    $banner = $read();
    if (!$expect($banner, [220])) {
        return $fail('banner', $banner);
    }

    $write('EHLO daongocplus.vn');
    $ehlo = $read();
    if (!$expect($ehlo, [250])) {
        return $fail('ehlo', $ehlo);
    }

    if ($encryption === 'tls') {
        $write('STARTTLS');
        if (!$expect($read(), [220])) {
            return $fail('starttls', '');
        }
        if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            fclose($socket);
            return ['ok' => false, 'via' => 'smtp', 'error' => 'starttls crypto failed'];
        }
        $write('EHLO daongocplus.vn');
        if (!$expect($read(), [250])) {
            return $fail('ehlo_tls', '');
        }
    }

    $write('AUTH LOGIN');
    $authIntro = $read();
    if (!$expect($authIntro, [334])) {
        return $fail('auth', $authIntro);
    }

    $write(base64_encode($user));
    if (!$expect($read(), [334])) {
        return $fail('auth_user', '');
    }

    $write(base64_encode($pass));
    $authResp = $read();
    if (!$expect($authResp, [235])) {
        return $fail('auth_pass', $authResp);
    }

    $write('MAIL FROM:<' . $fromEmail . '>');
    if (!$expect($read(), [250])) {
        return $fail('mail_from', '');
    }

    $write('RCPT TO:<' . $to . '>');
    if (!$expect($read(), [250, 251])) {
        return $fail('rcpt_to', '');
    }

    $write('DATA');
    if (!$expect($read(), [354])) {
        return $fail('data', '');
    }

    $message = '';
    $message .= 'To: <' . $to . ">\r\n";
    $message .= 'Subject: ' . $subjectEncoded . "\r\n";
    $message .= 'From: ' . contact_encode_address($fromName, $fromEmail) . "\r\n";
    if ($replyToEmail !== '') {
        $message .= 'Reply-To: ' . contact_encode_address($replyToName, $replyToEmail) . "\r\n";
    }
    $message .= "MIME-Version: 1.0\r\n";
    $message .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $message .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $message .= str_replace(["\r\n", "\r"], "\n", $body);
    $message = str_replace("\n", "\r\n", $message);
    $message = preg_replace('/^\./m', '..', $message) ?? $message;
    $message .= "\r\n.\r\n";

    fwrite($socket, $message);
    if (!$expect($read(), [250])) {
        return $fail('body', '');
    }

    $write('QUIT');
    fclose($socket);

    return ['ok' => true, 'via' => 'smtp', 'error' => ''];
}

/**
 * @return array{ok: bool, via: string, error: string}
 */
function contact_deliver_message(
    array $config,
    string $to,
    string $subjectEncoded,
    string $body,
    string $headers,
    string $replyToName,
    string $replyToEmail
): array {
    $smtpConfigured = !empty($config['use_smtp']) && (string) $config['smtp_pass'] !== '';

    if ($smtpConfigured) {
        $smtpResult = contact_send_via_smtp(
            $config,
            $to,
            $subjectEncoded,
            $body,
            $replyToName,
            $replyToEmail
        );
        if ($smtpResult['ok']) {
            return $smtpResult;
        }

        if (
            !empty($config['fallback_mail_local'])
            && contact_recipient_on_mail_domain($to, $config)
        ) {
            $mailResult = contact_send_via_mail($config, $to, $subjectEncoded, $body, $headers);
            if ($mailResult['ok']) {
                $mailResult['via'] = 'mail_local';
                $mailResult['error'] = 'smtp_failed:' . $smtpResult['error'];
                return $mailResult;
            }
        }

        return $smtpResult;
    }

    return contact_send_via_mail($config, $to, $subjectEncoded, $body, $headers);
}

/**
 * Kiểm tra SMTP tới (AUTH, không gửi DATA). Dùng contact-mail-selftest.php.
 *
 * @return array{ok: bool, error: string}
 */
function contact_smtp_selftest(array $config): array
{
    $pass = (string) $config['smtp_pass'];
    if ($pass === '') {
        return ['ok' => false, 'error' => 'smtp_pass empty'];
    }

    $last = ['ok' => false, 'error' => 'smtp unavailable'];
    $lastAuth = null;

    foreach (contact_smtp_hosts_to_try($config) as $host) {
        foreach (contact_smtp_profiles($config) as $profile) {
            $try = $config;
            $try['smtp_host'] = $host;
            $try['smtp_port'] = $profile['port'];
            $try['smtp_encryption'] = $profile['encryption'];
            $last = contact_smtp_selftest_on_host($try);
            $last['host'] = $host;
            $last['port'] = $profile['port'];
            $last['encryption'] = $profile['encryption'];
            if ($last['ok']) {
                return $last;
            }
            if (contact_smtp_is_connect_error((string) ($last['error'] ?? ''))) {
                continue;
            }
            if (contact_smtp_is_auth_error((string) ($last['error'] ?? ''))) {
                $lastAuth = $last;
                continue;
            }
            return $last;
        }
    }

    return $lastAuth ?? $last;
}

/**
 * @return array{ok: bool, error: string}
 */
function contact_smtp_selftest_on_host(array $config): array
{
    $host = (string) $config['smtp_host'];
    $port = (int) $config['smtp_port'];
    $encryption = strtolower((string) $config['smtp_encryption']);
    $user = (string) $config['smtp_user'];
    $pass = (string) $config['smtp_pass'];
    $verifySsl = !empty($config['smtp_verify_ssl']);

    $remote = $encryption === 'ssl'
        ? 'ssl://' . $host . ':' . $port
        : 'tcp://' . $host . ':' . $port;

    $socket = @stream_socket_client(
        $remote,
        $errno,
        $errstr,
        25,
        STREAM_CLIENT_CONNECT,
        stream_context_create([
            'ssl' => [
                'verify_peer' => $verifySsl,
                'verify_peer_name' => $verifySsl,
                'allow_self_signed' => !$verifySsl,
            ],
        ])
    );

    if ($socket === false) {
        return ['ok' => false, 'error' => 'connect (' . $host . '): ' . $errstr . ' (' . $errno . ')'];
    }

    $read = static function () use ($socket): string {
        $data = '';
        while (($line = fgets($socket, 515)) !== false) {
            $data .= $line;
            if (isset($line[3]) && $line[3] === ' ') {
                break;
            }
        }
        return $data;
    };

    $write = static function (string $command) use ($socket): void {
        fwrite($socket, $command . "\r\n");
    };

    $banner = $read();
    if ((int) substr($banner, 0, 3) !== 220) {
        fclose($socket);
        return ['ok' => false, 'error' => 'banner (' . $host . ')'];
    }

    $write('EHLO daongocplus.vn');
    $read();

    $write('AUTH LOGIN');
    $read();
    $write(base64_encode($user));
    $read();
    $write(base64_encode($pass));
    $authResp = $read();

    fclose($socket);

    if ((int) substr($authResp, 0, 3) === 235) {
        return ['ok' => true, 'error' => ''];
    }

    return ['ok' => false, 'error' => 'auth (' . $host . '): ' . trim($authResp)];
}