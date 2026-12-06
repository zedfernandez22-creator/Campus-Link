<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
}

$body = json_decode(file_get_contents('php://input'), true);
$identifier = trim((string) ($body['identifier'] ?? ''));
$password = (string) ($body['password'] ?? '');

if ($identifier === '' || $password === '') {
    json_response(['ok' => false, 'error' => 'Enter your ID or username and password'], 422);
}

$statement = db()->prepare(
    'SELECT u.id, u.identifier, u.name, u.role,
            COALESCE(p.name, u.program) AS program, sf.department_code AS department,
            u.password_hash, u.must_change_password, u.active
     FROM users u
     LEFT JOIN student_profiles sp ON sp.user_id = u.id
     LEFT JOIN programs p ON p.code = sp.program_code
     LEFT JOIN staff_profiles sf ON sf.user_id = u.id
     WHERE u.identifier = :identifier
     LIMIT 1'
);
$statement->execute(['identifier' => $identifier]);
$user = $statement->fetch();

if (!$user || !(int) $user['active']) {
    json_response(['ok' => false, 'error' => 'Account not found or inactive'], 401);
}

if (!password_verify($password, $user['password_hash'])) {
    json_response(['ok' => false, 'error' => 'Incorrect ID or password'], 401);
}

session_regenerate_id(true);
$_SESSION['user'] = [
    'id' => (int) $user['id'],
    'identifier' => $user['identifier'],
    'name' => $user['name'],
    'role' => $user['role'],
    'program' => $user['program'],
    'department' => $user['department'],
    'must_change_password' => (bool) $user['must_change_password'],
];

json_response([
    'ok' => true,
    'user' => $_SESSION['user'],
]);
