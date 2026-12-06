<?php

declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

require_once __DIR__ . '/config.php';

$pdo = new PDO(
    sprintf('mysql:host=%s;port=%s;charset=utf8mb4', DB_HOST, DB_PORT),
    DB_USER,
    DB_PASS,
    [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]
);

$programs = [
    ['ESM', 'Bachelor of Science in Energy Systems and Management'],
    ['IT', 'Bachelor of Science in Information Technology'],
    ['MET', 'Bachelor of Science in Manufacturing Engineering Technology'],
    ['NAME', 'Bachelor of Science in Naval Architecture and Marine Engineering'],
    ['TCM', 'Bachelor of Science in Technology Communication Management'],
];

$schema = file_get_contents(__DIR__ . '/../database.sql');
if ($schema === false) {
    throw new RuntimeException('Could not read database.sql');
}

foreach (preg_split('/;\s*(?:\r?\n|$)/', trim($schema)) as $statement) {
    if (trim($statement) !== '') {
        $pdo->exec($statement);
    }
}

$eventQrTokenColumn = $pdo->query(
    "SHOW COLUMNS FROM campus_requests LIKE 'attendance_token'"
)->fetch();
if (!$eventQrTokenColumn) {
    $pdo->exec('ALTER TABLE campus_requests ADD attendance_token CHAR(64) NULL');
}
$eventQrTokenIndex = $pdo->query(
    "SHOW INDEX FROM campus_requests WHERE Key_name = 'uq_campus_requests_attendance_token'"
)->fetch();
if (!$eventQrTokenIndex) {
    $pdo->exec(
        'ALTER TABLE campus_requests
         ADD UNIQUE KEY uq_campus_requests_attendance_token (attendance_token)'
    );
}
$missingEventQrTokens = $pdo->query(
    'SELECT id FROM campus_requests
     WHERE request_type = "Event" AND (attendance_token IS NULL OR attendance_token = "")'
)->fetchAll(PDO::FETCH_COLUMN);
$updateEventQrToken = $pdo->prepare(
    'UPDATE campus_requests SET attendance_token = :token WHERE id = :id'
);
foreach ($missingEventQrTokens as $eventId) {
    $updateEventQrToken->execute([
        'token' => bin2hex(random_bytes(32)),
        'id' => $eventId,
    ]);
}

$qrTokenColumn = $pdo->query("SHOW COLUMNS FROM student_profiles LIKE 'qr_token'")->fetch();
if (!$qrTokenColumn) {
    $pdo->exec('ALTER TABLE student_profiles ADD qr_token CHAR(64) NULL UNIQUE');
}
$staffPhoneColumn = $pdo->query("SHOW COLUMNS FROM staff_profiles LIKE 'phone'")->fetch();
if (!$staffPhoneColumn) {
    $pdo->exec('ALTER TABLE staff_profiles ADD phone VARCHAR(50) NULL');
}
$announcementAuthorDeleteRule = $pdo->query(
    'SELECT DELETE_RULE FROM information_schema.REFERENTIAL_CONSTRAINTS
     WHERE CONSTRAINT_SCHEMA = DATABASE()
       AND TABLE_NAME = "announcements"
       AND CONSTRAINT_NAME = "fk_announcements_author"'
)->fetchColumn();
if ($announcementAuthorDeleteRule && $announcementAuthorDeleteRule !== 'SET NULL') {
    $pdo->exec('ALTER TABLE announcements DROP FOREIGN KEY fk_announcements_author');
    $pdo->exec('ALTER TABLE announcements MODIFY author_id INT UNSIGNED NULL');
    $pdo->exec(
        'ALTER TABLE announcements ADD CONSTRAINT fk_announcements_author
         FOREIGN KEY (author_id) REFERENCES users (id) ON DELETE SET NULL'
    );
}
$missingQrTokens = $pdo->query(
    'SELECT user_id FROM student_profiles WHERE qr_token IS NULL OR qr_token = ""'
)->fetchAll(PDO::FETCH_COLUMN);
$updateQrToken = $pdo->prepare('UPDATE student_profiles SET qr_token = :token WHERE user_id = :user_id');
foreach ($missingQrTokens as $userId) {
    $updateQrToken->execute([
        'token' => bin2hex(random_bytes(32)),
        'user_id' => $userId,
    ]);
}

$insertProgram = $pdo->prepare(
    'INSERT INTO programs (code, name, campus)
     VALUES (:code, :name, :campus)
     ON DUPLICATE KEY UPDATE name = VALUES(name), campus = VALUES(campus), active = 1'
);
foreach ($programs as [$code, $name]) {
    $insertProgram->execute([
        'code' => $code,
        'name' => $name,
        'campus' => 'USTP Jasaan',
    ]);
}

$accounts = [
    ['STUDENT001', 'Student Demo', 'student', 'Bachelor of Science in Information Technology'],
    ['faculty', 'Faculty Demo', 'faculty', null],
    ['superadmin', 'Super Admin', 'superadmin', null],
    ['org', 'Org Officer', 'org', null],
    ['usg', 'USG Officer', 'usg', null],
    ['osa', 'OSA Staff', 'osa', null],
];
$passwordHash = password_hash('Password123!', PASSWORD_DEFAULT);
$insert = $pdo->prepare(
    'INSERT INTO users (identifier, name, role, program, password_hash, must_change_password, active)
     VALUES (:identifier, :name, :role, :program, :password_hash, 1, 1)
     ON DUPLICATE KEY UPDATE name = VALUES(name), role = VALUES(role), program = VALUES(program), active = 1'
);

foreach ($accounts as [$identifier, $name, $role, $program]) {
    $insert->execute([
        'identifier' => $identifier,
        'name' => $name,
        'role' => $role,
        'program' => $program,
        'password_hash' => $passwordHash,
    ]);
}

$studentId = $pdo->query("SELECT id FROM users WHERE identifier = 'STUDENT001'")->fetchColumn();
$studentProfile = $pdo->prepare(
    'INSERT IGNORE INTO student_profiles (user_id, email, program_code, year_level, section)
     VALUES (:user_id, NULL, :program_code, :year_level, :section)'
);
$studentProfile->execute([
    'user_id' => $studentId,
    'program_code' => 'IT',
    'year_level' => '1st Year',
    'section' => 'IT-1A',
]);
$missingQrTokens = $pdo->query(
    'SELECT user_id FROM student_profiles WHERE qr_token IS NULL OR qr_token = ""'
)->fetchAll(PDO::FETCH_COLUMN);
foreach ($missingQrTokens as $userId) {
    $updateQrToken->execute([
        'token' => bin2hex(random_bytes(32)),
        'user_id' => $userId,
    ]);
}

$staffProfiles = $pdo->prepare(
    'INSERT IGNORE INTO staff_profiles (user_id, campus, organization)
     SELECT id, :campus, :organization FROM users WHERE identifier = :identifier'
);
foreach ([
    ['faculty', 'USTP Jasaan', null],
    ['org', 'USTP Jasaan', 'USTP Jasaan Organization'],
    ['usg', 'USTP Jasaan', 'USG – USTP Jasaan'],
    ['osa', 'USTP Jasaan', 'Office of Student Affairs'],
] as [$identifier, $campus, $organization]) {
    $staffProfiles->execute([
        'identifier' => $identifier,
        'campus' => $campus,
        'organization' => $organization,
    ]);
}

echo "Database and demo accounts are ready.\n";
echo "Programs, campus content, attendance, and QR token tables are ready.\n";
echo "Temporary demo password: Password123! (change it on first sign-in)\n";
