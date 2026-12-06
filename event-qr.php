<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

$user = require_session();
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
}
if ($user['role'] !== 'superadmin') {
    json_response(['ok' => false, 'error' => 'Only Super Admin can display an event QR code'], 403);
}

$eventId = filter_var($_GET['eventId'] ?? null, FILTER_VALIDATE_INT);
if (!$eventId || $eventId < 1) {
    json_response(['ok' => false, 'error' => 'Select a valid event'], 422);
}

$statement = db()->prepare(
    'SELECT title, attendance_token
     FROM campus_requests
     WHERE id = :id AND request_type = "Event" AND status = "Approved"
     LIMIT 1'
);
$statement->execute(['id' => $eventId]);
$event = $statement->fetch();
if (!$event) {
    json_response(['ok' => false, 'error' => 'Approved event not found'], 404);
}
if (!is_string($event['attendance_token'])
    || !preg_match('/^[a-f0-9]{64}$/i', $event['attendance_token'])) {
    json_response(['ok' => false, 'error' => 'The event attendance QR is not configured'], 409);
}

json_response([
    'ok' => true,
    'event' => $event['title'],
    'code' => 'campus-link:event:' . strtolower($event['attendance_token']),
]);
