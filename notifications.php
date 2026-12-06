<?php

declare(strict_types=1);

function notification_setting(string $name): string
{
    $value = getenv($name);
    return is_string($value) ? trim($value) : '';
}

function approval_notification_recipients(PDO $pdo, array $request): array
{
    $programCode = (string) ($request['program_code'] ?? '');
    $campusWide = $request['request_type'] === 'Event'
        && ($request['event_scope'] ?? 'uni') === 'uni';

    if ($campusWide) {
        $audienceCondition = 'u.role IN ("student", "faculty", "org", "usg")';
        $parameters = ['submitter_id' => $request['submitted_by']];
    } else {
        $audienceCondition = '((u.role = "student" AND sp.program_code = :student_program)
            OR (u.role = "faculty" AND sf.department_code = :faculty_program))';
        $parameters = [
            'student_program' => $programCode,
            'faculty_program' => $programCode,
            'submitter_id' => $request['submitted_by'],
        ];
    }

    $statement = $pdo->prepare(
        'SELECT u.id, u.name, u.identifier, u.role, sp.email, sp.phone AS student_phone,
                sf.phone AS staff_phone
         FROM users u
         LEFT JOIN student_profiles sp ON sp.user_id = u.id
         LEFT JOIN staff_profiles sf ON sf.user_id = u.id
         WHERE u.active = 1
           AND (' . $audienceCondition . ' OR u.id = :submitter_id)
         ORDER BY u.id'
    );
    $statement->execute($parameters);

    return $statement->fetchAll();
}

function normalize_notification_phone(string $phone): ?string
{
    $phone = preg_replace('/[\s().-]/', '', $phone);
    if (!is_string($phone)) {
        return null;
    }
    if (preg_match('/^09\d{9}$/', $phone)) {
        return '+63' . substr($phone, 1);
    }
    if (preg_match('/^9\d{9}$/', $phone)) {
        return '+63' . $phone;
    }
    if (preg_match('/^639\d{9}$/', $phone)) {
        return '+' . $phone;
    }
    if (preg_match('/^\+639\d{9}$/', $phone)) {
        return $phone;
    }

    return null;
}

function send_brevo_notification(string $endpoint, array $payload, string $apiKey): array
{
    if (!function_exists('curl_init')) {
        return ['ok' => false, 'error' => 'The PHP cURL extension is not enabled'];
    }

    $json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    if (!is_string($json)) {
        return ['ok' => false, 'error' => 'Could not encode the notification request'];
    }

    $curl = curl_init('https://api.brevo.com/v3/' . $endpoint);
    if ($curl === false) {
        return ['ok' => false, 'error' => 'Could not initialize the notification request'];
    }

    $configured = curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $json,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_HTTPHEADER => [
            'Accept: application/json',
            'Content-Type: application/json',
            'api-key: ' . $apiKey,
        ],
    ]);
    if (!$configured) {
        $curlError = curl_error($curl);
        curl_close($curl);
        return ['ok' => false, 'error' => 'Could not configure the notification request: ' . $curlError];
    }

    $response = curl_exec($curl);
    $curlError = curl_error($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
    curl_close($curl);

    if ($response === false) {
        return ['ok' => false, 'error' => 'Notification provider connection failed: ' . $curlError];
    }
    if ($status < 200 || $status >= 300) {
        return ['ok' => false, 'error' => 'Notification provider returned HTTP ' . $status];
    }

    return ['ok' => true, 'error' => ''];
}

function send_approval_notifications(PDO $pdo, array $request): array
{
    $recipients = approval_notification_recipients($pdo, $request);
    $apiKey = notification_setting('BREVO_API_KEY');
    $emailSender = notification_setting('BREVO_EMAIL_SENDER');
    $emailSenderName = notification_setting('BREVO_EMAIL_SENDER_NAME') ?: 'Campus Link';
    $smsSender = notification_setting('BREVO_SMS_SENDER');
    $emailReady = $apiKey !== ''
        && filter_var($emailSender, FILTER_VALIDATE_EMAIL) !== false
        && function_exists('curl_init');
    $smsReady = $apiKey !== '' && $smsSender !== '' && function_exists('curl_init');
    $type = strtolower((string) $request['request_type']);
    $title = (string) $request['title'];
    $safeTitle = htmlspecialchars($title, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeType = htmlspecialchars(strtolower((string) $request['request_type']), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $safeBody = htmlspecialchars((string) $request['body'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $emailBody = '<p>' . nl2br($safeBody) . '</p>';
    $eventDetails = '';
    if ($request['request_type'] === 'Event') {
        $eventDetails = '<p>Date: ' . htmlspecialchars((string) ($request['event_date'] ?? ''), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')
            . '<br>Time: ' . htmlspecialchars((string) ($request['event_time'] ?: 'TBA'), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')
            . '<br>Location: ' . htmlspecialchars((string) ($request['event_location'] ?: 'TBA'), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')
            . '</p>';
    }
    $email = [
        'configured' => $emailReady,
        'sent' => 0,
        'failed' => 0,
        'skipped' => 0,
        'error' => '',
    ];
    $sms = [
        'configured' => $smsReady,
        'sent' => 0,
        'failed' => 0,
        'skipped' => 0,
        'error' => '',
    ];
    if (!$emailReady) {
        $email['skipped'] = count($recipients);
        $email['error'] = !function_exists('curl_init')
            ? 'The PHP cURL extension is not enabled'
            : ($apiKey === '' ? 'BREVO_API_KEY is not configured' : 'BREVO_EMAIL_SENDER is not a valid email address');
    }
    if (!$smsReady) {
        $sms['skipped'] = count($recipients);
        $sms['error'] = !function_exists('curl_init')
            ? 'The PHP cURL extension is not enabled'
            : ($apiKey === '' ? 'BREVO_API_KEY is not configured' : 'BREVO_SMS_SENDER is not configured');
    }

    foreach ($recipients as $recipient) {
        $isSubmitter = (int) $recipient['id'] === (int) $request['submitted_by'];
        $emailSubject = 'OSA approved: ' . $title;
        $emailHtml = $isSubmitter
            ? '<p>Your ' . $safeType . ' request <strong>' . $safeTitle . '</strong> has been approved by OSA.</p>' . $eventDetails . $emailBody
            : '<p>A new ' . $safeType . ' has been approved by OSA: <strong>' . $safeTitle . '</strong>.</p>' . $eventDetails . $emailBody;
        $emailText = $isSubmitter
            ? 'Your ' . $type . ' request "' . $title . '" has been approved by OSA.'
            : 'A new ' . $type . ' has been approved by OSA: "' . $title . '".';
        $emailText .= "\n\n" . (string) $request['body'];
        if ($request['request_type'] === 'Event') {
            $emailText .= "\nDate: " . ($request['event_date'] ?: '')
                . "\nTime: " . ($request['event_time'] ?: 'TBA')
                . "\nLocation: " . ($request['event_location'] ?: 'TBA');
        }
        $smsContent = $isSubmitter
            ? 'Campus Link: Your ' . $type . ' was approved: "' . $title . '".'
            : 'Campus Link: Approved ' . $type . ': "' . $title . '".';
        $recipientEmail = $recipient['role'] === 'student'
            ? (string) ($recipient['email'] ?? '')
            : (string) $recipient['identifier'];
        if ($emailReady) {
            if (!filter_var($recipientEmail, FILTER_VALIDATE_EMAIL)) {
                $email['skipped']++;
            } else {
                $result = send_brevo_notification('smtp/email', [
                    'sender' => ['name' => $emailSenderName, 'email' => $emailSender],
                    'to' => [[
                        'email' => $recipientEmail,
                        'name' => (string) $recipient['name'],
                    ]],
                    'subject' => $emailSubject,
                    'textContent' => $emailText,
                    'htmlContent' => $emailHtml,
                ], $apiKey);
                if ($result['ok']) {
                    $email['sent']++;
                } else {
                    $email['failed']++;
                    $email['error'] = $email['error'] ?: $result['error'];
                }
            }
        }

        $phone = $recipient['role'] === 'student'
            ? (string) ($recipient['student_phone'] ?? '')
            : (string) ($recipient['staff_phone'] ?? '');
        if ($smsReady) {
            $normalizedPhone = normalize_notification_phone($phone);
            if ($normalizedPhone === null) {
                $sms['skipped']++;
            } else {
                $result = send_brevo_notification('transactionalSMS/sms', [
                    'sender' => $smsSender,
                    'recipient' => $normalizedPhone,
                    'content' => $smsContent,
                ], $apiKey);
                if ($result['ok']) {
                    $sms['sent']++;
                } else {
                    $sms['failed']++;
                    $sms['error'] = $sms['error'] ?: $result['error'];
                }
            }
        }
    }

    return ['email' => $email, 'sms' => $sms];
}
