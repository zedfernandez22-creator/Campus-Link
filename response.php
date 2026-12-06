<?php

declare(strict_types=1);

function json_response(array $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data);
    exit;
}

function require_session(): array
{
    if (empty($_SESSION['user'])) {
        json_response(['ok' => false, 'error' => 'Not authenticated'], 401);
    }

    return $_SESSION['user'];
}

function require_superadmin(): array
{
    $user = require_session();
    if ($user['role'] !== 'superadmin') {
        json_response(['ok' => false, 'error' => 'Only a Super Admin can manage these records'], 403);
    }

    return $user;
}
