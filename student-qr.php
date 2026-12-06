<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$user = require_session();
if ($user['role'] !== 'student') {
    json_response(['ok' => false, 'error' => 'Only students can view their attendance QR code'], 403);
}

$statement = db()->prepare(
    'SELECT sp.qr_token
     FROM student_profiles sp
     JOIN users u ON u.id = sp.user_id
     WHERE sp.user_id = :user_id AND u.active = 1'
);
$statement->execute(['user_id' => $user['id']]);
$token = $statement->fetchColumn();
if (!$token) {
    json_response(['ok' => false, 'error' => 'No attendance QR code is assigned to this student'], 404);
}

json_response(['ok' => true, 'code' => 'campus-link:student:' . $token]);
