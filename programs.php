<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $programs = db()->query(
        'SELECT p.code, p.name, p.campus, p.active, COUNT(sp.user_id) AS students
         FROM programs p
         LEFT JOIN student_profiles sp ON sp.program_code = p.code
         WHERE p.active = 1
         GROUP BY p.code, p.name, p.campus, p.active
         ORDER BY p.code'
    )->fetchAll();

    json_response(['ok' => true, 'programs' => $programs]);
}

require_superadmin();
$body = json_decode(file_get_contents('php://input'), true) ?? [];

if ($method === 'POST') {
    $code = strtoupper(trim((string) ($body['code'] ?? '')));
    $name = trim((string) ($body['name'] ?? ''));
    $campus = trim((string) ($body['campus'] ?? ''));

    if (!preg_match('/^[A-Z0-9][A-Z0-9_-]{1,19}$/', $code) || $name === '' || $campus === '') {
        json_response(['ok' => false, 'error' => 'Enter a valid program code, name, and campus'], 422);
    }

    $insert = db()->prepare(
        'INSERT INTO programs (code, name, campus)
         VALUES (:code, :name, :campus)'
    );
    try {
        $insert->execute(['code' => $code, 'name' => $name, 'campus' => $campus]);
    } catch (PDOException $error) {
        if ($error->getCode() === '23000') {
            json_response(['ok' => false, 'error' => 'That program code or name already exists'], 409);
        }
        throw $error;
    }

    json_response(['ok' => true], 201);
}

if ($method === 'DELETE') {
    $code = strtoupper(trim((string) ($body['code'] ?? '')));
    if ($code === '') {
        json_response(['ok' => false, 'error' => 'A program code is required'], 422);
    }

    $delete = db()->prepare('DELETE FROM programs WHERE code = :code');
    try {
        $delete->execute(['code' => $code]);
    } catch (PDOException $error) {
        if ($error->getCode() === '23000') {
            json_response(['ok' => false, 'error' => 'This program is assigned to an account and cannot be deleted'], 409);
        }
        throw $error;
    }

    if ($delete->rowCount() === 0) {
        json_response(['ok' => false, 'error' => 'Program not found'], 404);
    }

    json_response(['ok' => true]);
}

json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
