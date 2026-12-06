<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
}

$user = require_session();
$body = json_decode(file_get_contents('php://input'), true);
$password = (string) ($body['password'] ?? '');
$confirmation = (string) ($body['confirmation'] ?? '');

if (strlen($password) < 8) {
    json_response(['ok' => false, 'error' => 'Your new password must be at least 8 characters'], 422);
}
if (!hash_equals($password, $confirmation)) {
    json_response(['ok' => false, 'error' => 'The passwords do not match'], 422);
}

$statement = db()->prepare('SELECT password_hash FROM users WHERE id = :id LIMIT 1');
$statement->execute(['id' => $user['id']]);
$record = $statement->fetch();

if (!$record || password_verify($password, $record['password_hash'])) {
    json_response(['ok' => false, 'error' => 'Choose a password different from the temporary password'], 422);
}

$update = db()->prepare(
    'UPDATE users
     SET password_hash = :password_hash, must_change_password = 0
     WHERE id = :id'
);
$update->execute([
    'password_hash' => password_hash($password, PASSWORD_DEFAULT),
    'id' => $user['id'],
]);

$_SESSION['user']['must_change_password'] = false;
session_regenerate_id(true);

json_response(['ok' => true]);
