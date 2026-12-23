<?php
declare(strict_types=1);

function contact_load_mail_config(): array
{
    $defaults = [
        'to' => 'daongocplus@gmail.com',
        'to_domain_copy' => 'lien-he@daongocplus.vn',
        'from_email' => 'lien-he@daongocplus.vn',
        'from_name' => 'Đảo Ngọc Plus Website',
        'use_smtp' => true,
        'smtp_host' => 'mail.daongocplus.vn',
        'smtp_port' => 465,
        'smtp_encryption' => 'ssl',
        'smtp_user' => 'lien-he@daongocplus.vn',
        'smtp_pass' => '',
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
): bool
{
    $fromEmail = (string) $config['from_email'];
    @ini_set('sendmail_from', $fromEmail);

    return @mail($to, $subjectEncoded, $body, $headers, '-f' . $fromEmail);
}

/**
 * SMTP AUTH LOGIN (SSL 465 hoặc STARTTLS 587).
 */
function contact_send_via_smtp(
    array $config,
    string $to,
    string $subjectEncoded,
    string $body,
    string $replyToName,
    string $replyToEmail
): bool {
    $host = (string) $config['smtp_host'];
    $port = (int) $config['smtp_port'];
    $encryption = strtolower((string) $config['smtp_encryption']);
    $user = (string) $config['smtp_user'];
    $pass = (string) $config['smtp_pass'];
    $fromEmail = (string) $config['from_email'];
    $fromName = (string) $config['from_name'];

    if ($pass === '') {
        return false;
    }

    $remote = $encryption === 'ssl'
        ? 'ssl://' . $host . ':' . $port
        : 'tcp://' . $host . ':' . $port;

    $socket = @stream_socket_client(
        $remote,
        $errno,
        $errstr,
        20,
        STREAM_CLIENT_CONNECT,
        stream_context_create([
            'ssl' => [
                'verify_peer' => true,
                'verify_peer_name' => true,
                'allow_self_signed' => false,
            ],
        ])
    );

    if ($socket === false) {
        return false;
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

    $expect = static function (string $response, array $codes) use ($read): bool {
        $code = (int) substr($response, 0, 3);
        return in_array($code, $codes, true);
    };

    $banner = $read();
    if (!$expect($banner, [220])) {
        fclose($socket);
        return false;
    }

    $write('EHLO daongocplus.vn');
    $ehlo = $read();
    if (!$expect($ehlo, [250])) {
        fclose($socket);
        return false;
    }

    if ($encryption === 'tls') {
        $write('STARTTLS');
        if (!$expect($read(), [220])) {
            fclose($socket);
            return false;
        }
        if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            fclose($socket);
            return false;
        }
        $write('EHLO daongocplus.vn');
        if (!$expect($read(), [250])) {
            fclose($socket);
            return false;
        }
    }

    $write('AUTH LOGIN');
    if (!$expect($read(), [334])) {
        fclose($socket);
        return false;
    }

    $write(base64_encode($user));
    if (!$expect($read(), [334])) {
        fclose($socket);
        return false;
    }

    $write(base64_encode($pass));
    if (!$expect($read(), [235])) {
        fclose($socket);
        return false;
    }

    $write('MAIL FROM:<' . $fromEmail . '>');
    if (!$expect($read(), [250])) {
        fclose($socket);
        return false;
    }

    $write('RCPT TO:<' . $to . '>');
    if (!$expect($read(), [250, 251])) {
        fclose($socket);
        return false;
    }

    $write('DATA');
    if (!$expect($read(), [354])) {
        fclose($socket);
        return false;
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
        fclose($socket);
        return false;
    }

    $write('QUIT');
    fclose($socket);

    return true;
}

function contact_deliver_message(
    array $config,
    string $to,
    string $subjectEncoded,
    string $body,
    string $headers,
    string $replyToName,
    string $replyToEmail
): bool {
    if (!empty($config['use_smtp']) && (string) $config['smtp_pass'] !== '') {
        if (contact_send_via_smtp($config, $to, $subjectEncoded, $body, $replyToName, $replyToEmail)) {
            return true;
        }
    }

    return contact_send_via_mail($config, $to, $subjectEncoded, $body, $headers);
}