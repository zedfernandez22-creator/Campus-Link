<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/notifications.php';

$user = require_session();
$pdo = db();
$method = $_SERVER['REQUEST_METHOD'];

function log_action(PDO $pdo, array $user, string $action): void
{
    $statement = $pdo->prepare(
        'INSERT INTO audit_logs (user_id, user_name, action)
         VALUES (:user_id, :user_name, :action)'
    );
    $statement->execute([
        'user_id' => $user['id'],
        'user_name' => $user['name'],
        'action' => $action,
    ]);
}

function date_label(?string $date): string
{
    return $date ? date('M j, Y', strtotime($date)) : '';
}

function valid_date(string $date): bool
{
    $parsed = DateTime::createFromFormat('!Y-m-d', $date);
    return $parsed !== false && $parsed->format('Y-m-d') === $date;
}

function event_data(array $row): array
{
    $date = $row['event_date'];
    return [
        'id' => (int) $row['id'],
        'requestId' => (int) $row['id'],
        'status' => 'Upcoming',
        'dept' => $row['department'],
        'm' => strtoupper(date('M', strtotime($date))),
        'd' => (int) date('j', strtotime($date)),
        'yr' => (int) date('Y', strtotime($date)),
        'date' => $date,
        'title' => $row['title'],
        'description' => $row['body'],
        'time' => $row['event_time'] ?: 'TBA',
        'time24' => $row['event_time'] ?: '',
        'place' => $row['event_location'] ?: 'TBA',
        'scope' => $row['event_scope'] ?: 'uni',
        'programCode' => $row['program_code'] ?: '',
        'category' => $row['event_category'] ?: 'Academic',
        'org' => $row['organization'] ?: $row['submitted_name'],
        'image' => $row['event_image'] ?: '',
        'isNew' => strtotime($row['created_at']) >= strtotime('-7 days'),
    ];
}

if ($method === 'GET') {
    $programCode = null;
    if ($user['role'] === 'student' && !empty($user['program'])) {
        $programQuery = $pdo->prepare('SELECT code FROM programs WHERE name = :name LIMIT 1');
        $programQuery->execute(['name' => $user['program']]);
        $programCode = $programQuery->fetchColumn() ?: null;
    }

    $announcementQuery = $pdo->query(
        'SELECT a.*, u.role AS author_role
         FROM announcements a
         LEFT JOIN users u ON u.id = a.author_id
         WHERE a.is_published = 1
         ORDER BY a.publish_date DESC, a.id DESC'
    );
    $announcements = [];
    foreach ($announcementQuery->fetchAll() as $row) {
        if ($user['role'] === 'student'
            && $row['audience_type'] === 'program'
            && $row['program_code'] !== $programCode) {
            continue;
        }
        if ($user['role'] === 'student' && $row['audience_type'] === 'university') {
            // University announcements are visible to every student.
        } elseif ($user['role'] === 'student' && $row['program_code'] !== $programCode) {
            continue;
        }
        $announcements[] = [
            'id' => (int) $row['id'],
            'cat' => $row['program_code'] ?: 'Announcement',
            'date' => date_label($row['publish_date']),
            'title' => $row['title'],
            'desc' => $row['body'],
            'audienceType' => $row['audience_type'],
            'audience' => $row['audience'],
            'dept' => $row['department'],
            'by' => $row['author_name'],
            'theme' => $row['program_code'] ?: 'ANNOUNCEMENT',
            'color' => '#14307A',
        ];
    }

    $eventQuery = $pdo->query(
        'SELECT * FROM campus_requests
         WHERE request_type = "Event" AND status = "Approved"
         ORDER BY event_date, id DESC'
    );
    $events = array_map('event_data', $eventQuery->fetchAll());
    if ($user['role'] === 'student') {
        $events = array_values(array_filter(
            $events,
            static fn (array $event): bool => $event['scope'] === 'uni'
                || $event['programCode'] === ''
                || $event['programCode'] === $programCode
        ));
    }

    $requestQuery = $pdo->prepare(
        'SELECT * FROM campus_requests
         WHERE (:all_requests = 1 OR submitted_by = :user_id)
         ORDER BY id DESC'
    );
    $allRequests = in_array($user['role'], ['osa', 'superadmin'], true) ? 1 : 0;
    $requestQuery->execute(['all_requests' => $allRequests, 'user_id' => $user['id']]);
    $requests = [];
    foreach ($requestQuery->fetchAll() as $row) {
        $request = [
            'id' => (int) $row['id'],
            'type' => $row['request_type'],
            't' => $row['title'],
            'd' => $row['body'],
            'by' => $row['submitted_name'],
            'dept' => $row['department'],
            'sc' => $row['audience'],
            'dt' => $row['request_type'] === 'Event'
                ? date_label($row['event_date']) . ' • ' . ($row['event_time'] ?: 'TBA') . ' • ' . ($row['event_location'] ?: 'TBA')
                : date_label($row['created_at']),
            'st' => $row['status'],
            'why' => $row['review_note'] ?: '',
            'pr' => $row['program_code'] ?: '',
        ];
        if ($row['request_type'] === 'Event') {
            $request['ev'] = event_data($row);
        }
        $requests[] = $request;
    }

    $attendanceQuery = $pdo->query(
        'SELECT ea.event_id, ea.user_id, u.identifier, u.name, u.role, u.program,
                cr.title AS event_title, cr.event_date, cr.submitted_by AS event_owner_id,
                sf.campus, sf.organization, sp.program_code, sp.section, ea.status, ea.scanned_at
         FROM event_attendance ea
         JOIN users u ON u.id = ea.user_id
         JOIN campus_requests cr ON cr.id = ea.event_id
         LEFT JOIN student_profiles sp ON sp.user_id = u.id
         LEFT JOIN staff_profiles sf ON sf.user_id = u.id
         ORDER BY ea.scanned_at DESC'
    );
    $attendance = [];
    foreach ($attendanceQuery->fetchAll() as $row) {
        if ($user['role'] === 'faculty') {
            continue;
        }
        if (in_array($user['role'], ['org', 'usg'], true)) {
            if ((int) $row['event_owner_id'] !== (int) $user['id']) {
                continue;
            }
        } elseif (!in_array($user['role'], ['osa', 'superadmin'], true)
            && (int) $row['user_id'] !== (int) $user['id']) {
            continue;
        }
        $attendance[] = [
            'eventId' => (int) $row['event_id'],
            'eventTitle' => $row['event_title'],
            'eventDate' => $row['event_date'],
            'studentId' => $row['identifier'],
            'name' => $row['name'],
            'role' => $row['role'] === 'student' ? 'Student' : ucfirst($row['role']),
            'department' => $row['program_code'] ?: ($row['organization'] ?: ($row['campus'] ?: $row['program'] ?: '')),
            'program' => $row['program_code'] ?: '',
            'section' => $row['section'] ?: '',
            'status' => $row['status'],
            'time' => date('g:i A', strtotime($row['scanned_at'])),
            'scannedAt' => $row['scanned_at'],
            'late' => $row['status'] === 'Late',
        ];
    }

    $attendanceRosterCounts = [];
    if (in_array($user['role'], ['osa', 'superadmin', 'org', 'usg'], true)) {
        $attendanceRosterQuery = $pdo->query(
            'SELECT sp.program_code, sp.section, p.campus, COUNT(*) AS student_count
             FROM student_profiles sp
             JOIN users u ON u.id = sp.user_id
             LEFT JOIN programs p ON p.code = sp.program_code
             WHERE u.role = "student" AND u.active = 1
             GROUP BY sp.program_code, sp.section, p.campus'
        );
        foreach ($attendanceRosterQuery->fetchAll() as $row) {
            $attendanceRosterCounts[] = [
                'programCode' => $row['program_code'],
                'section' => $row['section'] ?: '',
                'campus' => $row['campus'] ?: '',
                'count' => (int) $row['student_count'],
            ];
        }
    }

    $engagementQuery = $pdo->prepare(
        'SELECT content_type, content_id, value
         FROM content_engagement WHERE user_id = :user_id'
    );
    $engagementQuery->execute(['user_id' => $user['id']]);
    $engagement = $engagementQuery->fetchAll();

    $logs = [];
    if ($user['role'] === 'superadmin') {
        $logs = $pdo->query(
            'SELECT DATE_FORMAT(created_at, "%h:%i %p") AS time, user_name, action
             FROM audit_logs ORDER BY id DESC LIMIT 500'
        )->fetchAll();
        $logs = array_map(
            static fn (array $row): array => [$row['time'], $row['user_name'], $row['action']],
            $logs
        );
    }
    $studentCount = (int) $pdo->query(
        'SELECT COUNT(*) FROM users WHERE role = "student" AND active = 1'
    )->fetchColumn();
    $roster = [];
    if (in_array($user['role'], ['org', 'usg'], true)) {
        $rosterQuery = $pdo->query(
            'SELECT u.identifier, u.name, p.name AS program_name, p.campus,
                    sp.year_level, sp.section
             FROM users u
             JOIN student_profiles sp ON sp.user_id = u.id
             LEFT JOIN programs p ON p.code = sp.program_code
             WHERE u.role = "student" AND u.active = 1
             ORDER BY u.name'
        );
        foreach ($rosterQuery->fetchAll() as $row) {
            $roster[] = [
                'id' => $row['identifier'],
                'name' => $row['name'],
                'program' => $row['program_name'] ?: '',
                'campus' => $row['campus'] ?: '',
                'year' => $row['year_level'] ?: '',
                'section' => $row['section'] ?: '',
            ];
        }
    }

    $published = array_values(array_filter(
        $announcements,
        static fn (array $item): bool => $item['audienceType'] === 'university'
    ));
    $programAnnouncements = array_values(array_filter(
        $announcements,
        static fn (array $item): bool => $item['audienceType'] === 'program'
    ));
    $programCards = array_map(
        static fn (array $item): array => [
            't' => $item['title'],
            'c' => $item['desc'],
            'p' => $item['cat'],
            'by' => $item['by'],
            'sub' => 'Published',
            'dt' => $item['date'],
            'tm' => '--',
        ],
        $programAnnouncements
    );
    $announcementCards = array_map(
        static fn (array $item): array => [
            'id' => $item['id'],
            't' => $item['title'],
            'd' => $item['desc'],
            'sc' => $item['audience'],
            'dt' => $item['date'],
            'by' => $item['by'],
            'th' => $item['theme'],
            'c' => $item['color'],
            'dept' => $item['dept'],
        ],
        $announcements
    );

    json_response([
        'ok' => true,
        'universityAnnouncements' => $published,
        'programAnnouncements' => $programAnnouncements,
        'announcementCards' => $announcementCards,
        'programCards' => $programCards,
        'events' => $events,
        'requests' => $requests,
        'attendance' => $attendance,
        'attendanceRosterCounts' => $attendanceRosterCounts,
        'studentCount' => $studentCount,
        'roster' => $roster,
        'engagement' => $engagement,
        'logs' => $logs,
    ]);
}

if ($method === 'DELETE') {
    if ($user['role'] !== 'superadmin') {
        json_response(['ok' => false, 'error' => 'Only a Super Admin can remove announcements'], 403);
    }
    $body = json_decode(file_get_contents('php://input'), true) ?? [];
    $id = filter_var($body['id'] ?? null, FILTER_VALIDATE_INT);
    if (!$id) {
        json_response(['ok' => false, 'error' => 'Select a valid announcement'], 422);
    }
    $statement = $pdo->prepare('DELETE FROM announcements WHERE id = :id');
    $statement->execute(['id' => $id]);
    if (!$statement->rowCount()) {
        json_response(['ok' => false, 'error' => 'Announcement not found'], 404);
    }
    log_action($pdo, $user, 'Removed announcement #' . $id);
    json_response(['ok' => true]);
}

if ($method !== 'POST') {
    json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
}

$body = json_decode(file_get_contents('php://input'), true) ?? [];
$action = (string) ($body['action'] ?? '');

if ($action === 'publish-announcement') {
    if (!in_array($user['role'], ['faculty', 'osa'], true)) {
        json_response(['ok' => false, 'error' => 'You cannot publish announcements'], 403);
    }
    $title = trim((string) ($body['title'] ?? ''));
    $text = trim((string) ($body['body'] ?? ''));
    if ($title === '' || $text === '') {
        json_response(['ok' => false, 'error' => 'Enter an announcement title and message'], 422);
    }

    if ($user['role'] === 'faculty') {
        $programCode = strtoupper((string) ($user['department'] ?? ''));
        if ($programCode === '') {
            json_response(['ok' => false, 'error' => 'This faculty account has no assigned program'], 403);
        }
        $audienceType = 'program';
    } else {
        $programCode = strtoupper(trim((string) ($body['programCode'] ?? '')));
        $audienceType = $programCode === '' ? 'university' : 'program';
    }

    $program = null;
    if ($programCode !== '') {
        $statement = $pdo->prepare('SELECT code, name, campus FROM programs WHERE code = :code AND active = 1');
        $statement->execute(['code' => $programCode]);
        $program = $statement->fetch();
        if (!$program) {
            json_response(['ok' => false, 'error' => 'Select an active program'], 422);
        }
    }
    $publishDate = trim((string) ($body['publishDate'] ?? ''));
    $publishDate = $publishDate !== '' ? $publishDate : date('Y-m-d');
    if (!valid_date($publishDate)) {
        json_response(['ok' => false, 'error' => 'Enter a valid publish date'], 422);
    }
    $department = $program['campus'] ?? 'ALL';
    $audience = $program['name'] ?? 'USTP Jasaan-wide';
    $statement = $pdo->prepare(
        'INSERT INTO announcements
         (title, body, audience_type, audience, program_code, department, author_id, author_name, publish_date)
         VALUES (:title, :body, :audience_type, :audience, :program_code, :department, :author_id, :author_name, :publish_date)'
    );
    $statement->execute([
        'title' => $title,
        'body' => $text,
        'audience_type' => $audienceType,
        'audience' => $audience,
        'program_code' => $programCode ?: null,
        'department' => $department,
        'author_id' => $user['id'],
        'author_name' => $user['name'],
        'publish_date' => $publishDate,
    ]);
    log_action($pdo, $user, 'Published announcement: ' . $title);
    json_response(['ok' => true, 'id' => (int) $pdo->lastInsertId()]);
}

if ($action === 'submit-request') {
    if (!in_array($user['role'], ['org', 'usg'], true)) {
        json_response(['ok' => false, 'error' => 'Only Org and USG officers can submit requests'], 403);
    }
    $type = (string) ($body['type'] ?? '');
    $title = trim((string) ($body['title'] ?? ''));
    $text = trim((string) ($body['body'] ?? ''));
    if (!in_array($type, ['Announcement', 'Event'], true) || $title === '' || $text === '') {
        json_response(['ok' => false, 'error' => 'Complete the request title and details'], 422);
    }
    $profileQuery = $pdo->prepare(
        'SELECT campus, organization FROM staff_profiles WHERE user_id = :user_id'
    );
    $profileQuery->execute(['user_id' => $user['id']]);
    $profile = $profileQuery->fetch() ?: [];
    $department = $profile['campus'] ?? 'USTP Jasaan';
    $organization = ($profile['organization'] ?? '') ?: $user['name'];
    $programCode = null;
    $audience = $department;
    $eventDate = $eventTime = $location = $scope = $category = $image = null;

    if ($type === 'Announcement') {
        $programCode = strtoupper(trim((string) ($body['programCode'] ?? '')));
        $statement = $pdo->prepare('SELECT name FROM programs WHERE code = :code AND active = 1');
        $statement->execute(['code' => $programCode]);
        $programName = $statement->fetchColumn();
        if (!$programName) {
            json_response(['ok' => false, 'error' => 'Select an active program'], 422);
        }
        $audience = $programName . ' students';
    } else {
        $eventDate = (string) ($body['date'] ?? '');
        $eventTime = trim((string) ($body['time'] ?? '')) ?: 'TBA';
        $location = trim((string) ($body['location'] ?? '')) ?: 'TBA';
        $scope = (string) ($body['scope'] ?? 'uni');
        $category = trim((string) ($body['category'] ?? 'Academic'));
        $image = (string) ($body['image'] ?? '');
        if (!valid_date($eventDate)
            || !in_array($scope, ['uni', 'prog'], true)) {
            json_response(['ok' => false, 'error' => 'Enter a valid event date and scope'], 422);
        }
        if ($scope === 'prog') {
            $programCode = strtoupper(trim((string) ($body['programCode'] ?? '')));
            $programQuery = $pdo->prepare(
                'SELECT code, name FROM programs WHERE code = :code AND active = 1'
            );
            $programQuery->execute(['code' => $programCode]);
            $program = $programQuery->fetch();
            if (!$program) {
                json_response(['ok' => false, 'error' => 'Select an active program'], 422);
            }
            $programCode = $program['code'];
            $audience = $program['name'] . ' students';
        } else {
            $audience = 'University-wide';
        }
        if ($image !== '' && (!preg_match('/^data:image\/(?:jpeg|png|gif|webp);base64,/', $image)
            || strlen($image) > 7_000_000)) {
            json_response(['ok' => false, 'error' => 'Choose an image poster no larger than 5 MB'], 422);
        }
    }

    $statement = $pdo->prepare(
        'INSERT INTO campus_requests
         (request_type, title, body, submitted_by, submitted_name, department, audience, program_code,
          event_date, event_time, event_location, event_scope, event_category, organization, event_image)
         VALUES (:request_type, :title, :body, :submitted_by, :submitted_name, :department, :audience, :program_code,
          :event_date, :event_time, :event_location, :event_scope, :event_category, :organization, :event_image)'
    );
    $statement->execute([
        'request_type' => $type,
        'title' => $title,
        'body' => $text,
        'submitted_by' => $user['id'],
        'submitted_name' => $organization,
        'department' => $department,
        'audience' => $audience,
        'program_code' => $programCode,
        'event_date' => $eventDate,
        'event_time' => $eventTime,
        'event_location' => $location,
        'event_scope' => $scope,
        'event_category' => $category,
        'organization' => $organization,
        'event_image' => $image,
    ]);
    $id = (int) $pdo->lastInsertId();
    log_action($pdo, $user, 'Submitted ' . strtolower($type) . ' request: ' . $title);
    json_response(['ok' => true, 'id' => $id]);
}

if ($action === 'review-request') {
    if ($user['role'] !== 'osa') {
        json_response(['ok' => false, 'error' => 'Only OSA can review requests'], 403);
    }
    $id = filter_var($body['id'] ?? null, FILTER_VALIDATE_INT);
    $status = (string) ($body['status'] ?? '');
    $note = trim((string) ($body['note'] ?? ''));
    if (!$id || !in_array($status, ['Approved', 'Declined'], true)) {
        json_response(['ok' => false, 'error' => 'Select a valid review outcome'], 422);
    }

    $pdo->beginTransaction();
    try {
        $statement = $pdo->prepare('SELECT * FROM campus_requests WHERE id = :id FOR UPDATE');
        $statement->execute(['id' => $id]);
        $request = $statement->fetch();
        if (!$request) {
            json_response(['ok' => false, 'error' => 'Request not found'], 404);
        }
        $statement = $pdo->prepare(
            'UPDATE campus_requests SET status = :status, review_note = :note WHERE id = :id'
        );
        $statement->execute(['status' => $status, 'note' => $note, 'id' => $id]);
        if ($request['request_type'] === 'Event'
            && $status === 'Approved'
            && empty($request['attendance_token'])) {
            $updateToken = $pdo->prepare(
                'UPDATE campus_requests SET attendance_token = :token WHERE id = :id'
            );
            $updateToken->execute([
                'token' => bin2hex(random_bytes(32)),
                'id' => $id,
            ]);
        }
        if ($request['request_type'] === 'Announcement') {
            $published = $status === 'Approved' ? 1 : 0;
            $date = date('Y-m-d', strtotime($request['created_at']));
            $statement = $pdo->prepare(
                'INSERT INTO announcements
                 (request_id, title, body, audience_type, audience, program_code, department,
                  author_id, author_name, publish_date, is_published)
                 VALUES (:request_id, :title, :body, "program", :audience, :program_code, :department,
                  :author_id, :author_name, :publish_date, :is_published)
                 ON DUPLICATE KEY UPDATE title = VALUES(title), body = VALUES(body),
                  is_published = VALUES(is_published)'
            );
            $statement->execute([
                'request_id' => $id,
                'title' => $request['title'],
                'body' => $request['body'],
                'audience' => $request['audience'],
                'program_code' => $request['program_code'],
                'department' => $request['department'],
                'author_id' => $request['submitted_by'],
                'author_name' => $request['submitted_name'],
                'publish_date' => $date,
                'is_published' => $published,
            ]);
        }
        log_action($pdo, $user, 'Changed ' . strtolower($request['request_type']) . ' review to ' . $status . ': ' . $request['title']);
        $pdo->commit();
    } catch (Throwable $error) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $error;
    }
    $notifications = null;
    if ($status === 'Approved' && $request['status'] !== 'Approved') {
        $notifications = send_approval_notifications($pdo, $request);
    }
    json_response(['ok' => true, 'notifications' => $notifications]);
}

if ($action === 'edit-event') {
    if ($user['role'] !== 'osa') {
        json_response(['ok' => false, 'error' => 'Only OSA can edit events'], 403);
    }
    $id = filter_var($body['id'] ?? null, FILTER_VALIDATE_INT);
    $title = trim((string) ($body['title'] ?? ''));
    $text = trim((string) ($body['body'] ?? ''));
    $date = (string) ($body['date'] ?? '');
    $time = trim((string) ($body['time'] ?? '')) ?: 'TBA';
    $location = trim((string) ($body['location'] ?? ''));
    $image = (string) ($body['image'] ?? '');
    if (!$id || $title === '' || $text === '' || $location === ''
        || !valid_date($date)) {
        json_response(['ok' => false, 'error' => 'Enter a title, description, date, and location'], 422);
    }
    if ($image !== '' && (!preg_match('/^data:image\/(?:jpeg|png|gif|webp);base64,/', $image)
        || strlen($image) > 7_000_000)) {
        json_response(['ok' => false, 'error' => 'Choose an image poster no larger than 5 MB'], 422);
    }
    $exists = $pdo->prepare(
        'SELECT id FROM campus_requests WHERE id = :id AND request_type = "Event" AND status <> "Pending"'
    );
    $exists->execute(['id' => $id]);
    if (!$exists->fetchColumn()) {
        json_response(['ok' => false, 'error' => 'Reviewed event not found'], 404);
    }
    $statement = $pdo->prepare(
        'UPDATE campus_requests
         SET title = :title, body = :body, event_date = :event_date,
             event_time = :event_time, event_location = :event_location,
             event_image = :event_image
         WHERE id = :id AND request_type = "Event" AND status <> "Pending"'
    );
    $statement->execute([
        'title' => $title,
        'body' => $text,
        'event_date' => $date,
        'event_time' => $time,
        'event_location' => $location,
        'event_image' => $image,
        'id' => $id,
    ]);
    log_action($pdo, $user, 'Edited event: ' . $title);
    json_response(['ok' => true]);
}

if ($action === 'record-attendance') {
    if (!in_array($user['role'], ['org', 'usg'], true)) {
        json_response(['ok' => false, 'error' => 'Only ORG and USG officers can record event attendance'], 403);
    }
    $eventId = filter_var($body['eventId'] ?? null, FILTER_VALIDATE_INT);
    $code = (string) ($body['code'] ?? '');
    if (!$eventId || !preg_match('/^campus-link:student:([a-f0-9]{64})$/i', $code, $matches)) {
        json_response(['ok' => false, 'error' => 'This is not a valid student attendance QR code'], 422);
    }

    $eventQuery = $pdo->prepare(
        'SELECT id, event_scope, program_code, submitted_by FROM campus_requests
         WHERE id = :id AND request_type = "Event" AND status = "Approved"'
    );
    $eventQuery->execute(['id' => $eventId]);
    $event = $eventQuery->fetch();
    if (!$event) {
        json_response(['ok' => false, 'error' => 'Select an approved event'], 404);
    }
    if (in_array($user['role'], ['org', 'usg'], true)
        && (int) $event['submitted_by'] !== (int) $user['id']) {
        json_response(['ok' => false, 'error' => 'You can only record attendance for your own events'], 403);
    }
    $studentQuery = $pdo->prepare(
        'SELECT u.id, u.identifier, u.name, sp.program_code, sp.section
         FROM student_profiles sp
         JOIN users u ON u.id = sp.user_id
         WHERE sp.qr_token = :token AND u.role = "student" AND u.active = 1'
    );
    $studentQuery->execute(['token' => strtolower($matches[1])]);
    $student = $studentQuery->fetch();
    if (!$student) {
        json_response(['ok' => false, 'error' => 'Student QR code was not found or the account is inactive'], 404);
    }
    if ($event['event_scope'] === 'prog'
        && $event['program_code'] !== null
        && $event['program_code'] !== $student['program_code']) {
        json_response(['ok' => false, 'error' => 'This event is only for the selected program'], 403);
    }

    $pdo->beginTransaction();
    try {
        $statement = $pdo->prepare(
            'INSERT INTO event_attendance (event_id, user_id, status)
             VALUES (:event_id, :user_id, "Present")'
        );
        $statement->execute(['event_id' => $eventId, 'user_id' => $student['id']]);
        log_action($pdo, $user, 'Recorded attendance for ' . $student['identifier']);
        $pdo->commit();
    } catch (Throwable $error) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        if ($error instanceof PDOException && $error->getCode() === '23000') {
            json_response(['ok' => false, 'error' => 'This student is already recorded for the selected event'], 409);
        }
        throw $error;
    }
    json_response([
        'ok' => true,
        'student' => [
            'identifier' => $student['identifier'],
            'name' => $student['name'],
            'program' => $student['program_code'],
            'section' => $student['section'],
        ],
    ], 201);
}

if ($action === 'student-checkin') {
    json_response([
        'ok' => false,
        'error' => 'Student self-check-in with event QR codes is no longer available. Ask an ORG or USG officer to scan your Attendance QR.',
    ], 403);
}

if ($action === 'engagement') {
    if ($user['role'] !== 'student') {
        json_response(['ok' => false, 'error' => 'Only students can submit reactions'], 403);
    }
    $type = (string) ($body['type'] ?? '');
    $id = filter_var($body['id'] ?? null, FILTER_VALIDATE_INT);
    $value = trim((string) ($body['value'] ?? ''));
    $allowed = $type === 'event'
        ? ['Interested', 'Not interested']
        : ['Like', 'Love', 'Haha', 'Star', 'Heart'];
    if (!$id || !in_array($type, ['event', 'announcement'], true)
        || !in_array($value, $allowed, true)) {
        json_response(['ok' => false, 'error' => 'Invalid engagement value'], 422);
    }
    $check = $type === 'event'
        ? $pdo->prepare('SELECT id FROM campus_requests WHERE id = :id AND request_type = "Event" AND status = "Approved"')
        : $pdo->prepare('SELECT id FROM announcements WHERE id = :id AND is_published = 1');
    $check->execute(['id' => $id]);
    if (!$check->fetchColumn()) {
        json_response(['ok' => false, 'error' => 'Content not found'], 404);
    }
    $statement = $pdo->prepare(
        'SELECT value FROM content_engagement
         WHERE content_type = :content_type AND content_id = :content_id AND user_id = :user_id'
    );
    $statement->execute([
        'content_type' => $type,
        'content_id' => $id,
        'user_id' => $user['id'],
    ]);
    if ($statement->fetchColumn() === $value) {
        $statement = $pdo->prepare(
            'DELETE FROM content_engagement
             WHERE content_type = :content_type AND content_id = :content_id AND user_id = :user_id'
        );
        $statement->execute(['content_type' => $type, 'content_id' => $id, 'user_id' => $user['id']]);
    } else {
        $statement = $pdo->prepare(
            'INSERT INTO content_engagement (content_type, content_id, user_id, value)
             VALUES (:content_type, :content_id, :user_id, :value)
             ON DUPLICATE KEY UPDATE value = VALUES(value)'
        );
        $statement->execute([
            'content_type' => $type,
            'content_id' => $id,
            'user_id' => $user['id'],
            'value' => $value,
        ]);
    }
    json_response(['ok' => true]);
}

json_response(['ok' => false, 'error' => 'Unknown action'], 422);
