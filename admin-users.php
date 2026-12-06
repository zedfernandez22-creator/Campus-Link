<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/notifications.php';

$method = $_SERVER['REQUEST_METHOD'];
require_superadmin();
$sessionUser = $_SESSION['user'];

function log_admin_action(PDO $pdo, array $user, string $action): void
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

if ($method === 'GET') {
    $records = db()->query(
        'SELECT u.id, u.identifier, u.name, u.role, u.active, u.must_change_password,
                sp.email, sp.phone, sp.program_code, p.name AS program_name,
                sp.year_level, sp.section, sp.gender,
                sf.department_code, sf.campus, sf.organization, sf.phone AS staff_phone
         FROM users u
         LEFT JOIN student_profiles sp ON sp.user_id = u.id
         LEFT JOIN programs p ON p.code = sp.program_code
         LEFT JOIN staff_profiles sf ON sf.user_id = u.id
         WHERE u.role IN ("student", "faculty", "org", "usg")
         ORDER BY u.name'
    )->fetchAll();

    $students = [];
    $staff = [];
    foreach ($records as $record) {
        $account = [
            'id' => (int) $record['id'],
            'identifier' => $record['identifier'],
            'name' => $record['name'],
            'role' => $record['role'],
            'active' => (bool) $record['active'],
            'must_change_password' => (bool) $record['must_change_password'],
            'email' => $record['email'],
            'phone' => $record['role'] === 'student' ? $record['phone'] : $record['staff_phone'],
            'program_code' => $record['program_code'],
            'program' => $record['program_name'],
            'year' => $record['year_level'],
            'section' => $record['section'],
            'gender' => $record['gender'],
            'department' => $record['department_code'],
            'campus' => $record['campus'],
            'organization' => $record['organization'],
        ];

        if ($record['role'] === 'student') {
            $students[] = $account;
        } else {
            $staff[] = $account;
        }
    }

    json_response(['ok' => true, 'students' => $students, 'staff' => $staff]);
}

$body = json_decode(file_get_contents('php://input'), true) ?? [];

if ($method === 'POST') {
    $type = (string) ($body['type'] ?? '');
    $identifier = trim((string) ($body['identifier'] ?? ''));
    $name = trim((string) ($body['name'] ?? ''));
    $password = (string) ($body['password'] ?? '');

    if ($identifier === '' || $name === '' || strlen($password) < 8) {
        json_response(['ok' => false, 'error' => 'Enter an ID/email, name, and password of at least 8 characters'], 422);
    }

    if ($type === 'student') {
        $email = trim((string) ($body['email'] ?? ''));
        $phone = trim((string) ($body['phone'] ?? ''));
        $programCode = strtoupper(trim((string) ($body['programCode'] ?? '')));
        $year = trim((string) ($body['year'] ?? ''));
        $section = trim((string) ($body['section'] ?? ''));

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)
            || normalize_notification_phone($phone) === null
            || $programCode === ''
            || $year === ''
            || $section === '') {
            json_response(['ok' => false, 'error' => 'Enter a valid email, phone number, program, year, and section'], 422);
        }

        $programQuery = db()->prepare('SELECT name FROM programs WHERE code = :code AND active = 1');
        $programQuery->execute(['code' => $programCode]);
        $programName = $programQuery->fetchColumn();
        if (!$programName) {
            json_response(['ok' => false, 'error' => 'Select an active program'], 422);
        }

        $pdo = db();
        $pdo->beginTransaction();
        try {
            $insertUser = $pdo->prepare(
                'INSERT INTO users (identifier, name, role, program, password_hash, must_change_password, active)
                 VALUES (:identifier, :name, "student", :program, :password_hash, 1, :active)'
            );
            $insertUser->execute([
                'identifier' => $identifier,
                'name' => $name,
                'program' => $programName,
                'password_hash' => password_hash($password, PASSWORD_DEFAULT),
                'active' => !empty($body['active']) ? 1 : 0,
            ]);

            $insertProfile = $pdo->prepare(
                'INSERT INTO student_profiles (user_id, email, phone, qr_token, program_code, year_level, section, gender)
                 VALUES (:user_id, :email, :phone, :qr_token, :program_code, :year_level, :section, :gender)'
            );
            $insertProfile->execute([
                'user_id' => $pdo->lastInsertId(),
                'email' => $email,
                'phone' => $phone,
                'qr_token' => bin2hex(random_bytes(32)),
                'program_code' => $programCode,
                'year_level' => $year,
                'section' => $section,
                'gender' => trim((string) ($body['gender'] ?? '')) ?: null,
            ]);
            $pdo->commit();
        } catch (PDOException $error) {
            $pdo->rollBack();
            if ($error->getCode() === '23000') {
                json_response(['ok' => false, 'error' => 'That student ID or email already exists'], 409);
            }
            throw $error;
        }

        log_admin_action($pdo, $sessionUser, 'Created student account: ' . $identifier);
        json_response(['ok' => true], 201);
    }

    if ($type === 'staff') {
        $role = strtolower(trim((string) ($body['role'] ?? '')));
        $departmentCode = strtoupper(trim((string) ($body['departmentCode'] ?? '')));
        $campus = trim((string) ($body['campus'] ?? 'USTP Jasaan'));
        $organization = trim((string) ($body['organization'] ?? ''));
        $phone = trim((string) ($body['phone'] ?? ''));

        if (!in_array($role, ['faculty', 'org', 'usg'], true)) {
            json_response(['ok' => false, 'error' => 'Select Faculty, ORG, or USG'], 422);
        }
        if (!filter_var($identifier, FILTER_VALIDATE_EMAIL)) {
            json_response(['ok' => false, 'error' => 'Enter a valid staff email address'], 422);
        }
        if (normalize_notification_phone($phone) === null) {
            json_response(['ok' => false, 'error' => 'Enter a valid staff phone number'], 422);
        }
        if ($role === 'faculty' && $departmentCode === '') {
            json_response(['ok' => false, 'error' => 'Select a department for the faculty account'], 422);
        }
        if ($role !== 'faculty') {
            $departmentCode = '';
        }
        if ($departmentCode !== '') {
            $programQuery = db()->prepare('SELECT code FROM programs WHERE code = :code AND active = 1');
            $programQuery->execute(['code' => $departmentCode]);
            if (!$programQuery->fetchColumn()) {
                json_response(['ok' => false, 'error' => 'Select an active department'], 422);
            }
        }

        $pdo = db();
        $pdo->beginTransaction();
        try {
            $insertUser = $pdo->prepare(
                'INSERT INTO users (identifier, name, role, password_hash, must_change_password, active)
                 VALUES (:identifier, :name, :role, :password_hash, 1, 1)'
            );
            $insertUser->execute([
                'identifier' => $identifier,
                'name' => $name,
                'role' => $role,
                'password_hash' => password_hash($password, PASSWORD_DEFAULT),
            ]);

            $insertProfile = $pdo->prepare(
                'INSERT INTO staff_profiles (user_id, campus, department_code, organization, phone)
                 VALUES (:user_id, :campus, :department_code, :organization, :phone)'
            );
            $insertProfile->execute([
                'user_id' => $pdo->lastInsertId(),
                'campus' => $campus,
                'department_code' => $departmentCode ?: null,
                'organization' => $organization ?: null,
                'phone' => $phone,
            ]);
            $pdo->commit();
        } catch (PDOException $error) {
            $pdo->rollBack();
            if ($error->getCode() === '23000') {
                json_response(['ok' => false, 'error' => 'An account with that email already exists'], 409);
            }
            throw $error;
        }

        log_admin_action($pdo, $sessionUser, 'Created ' . strtolower($role) . ' account: ' . $identifier);
        json_response(['ok' => true], 201);
    }

    json_response(['ok' => false, 'error' => 'Unknown account type'], 422);
}

if ($method === 'PATCH') {
    $id = filter_var($body['id'] ?? null, FILTER_VALIDATE_INT);
    $action = (string) ($body['action'] ?? '');
    if (!$id) {
        json_response(['ok' => false, 'error' => 'A valid account ID is required'], 422);
    }

    $lookup = db()->prepare('SELECT id, role FROM users WHERE id = :id LIMIT 1');
    $lookup->execute(['id' => $id]);
    $account = $lookup->fetch();
    if (!$account || !in_array($account['role'], ['student', 'faculty', 'org', 'usg'], true)) {
        json_response(['ok' => false, 'error' => 'Account not found'], 404);
    }

    if ($action === 'status') {
        $active = filter_var($body['active'] ?? null, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
        if ($active === null) {
            json_response(['ok' => false, 'error' => 'Choose an account status'], 422);
        }
        $update = db()->prepare('UPDATE users SET active = :active WHERE id = :id');
        $update->execute(['active' => $active ? 1 : 0, 'id' => $id]);
        log_admin_action(db(), $sessionUser, 'Changed account status for account #' . $id . ' to ' . ($active ? 'Active' : 'Inactive'));
    } elseif ($action === 'department' && $account['role'] === 'faculty') {
        $department = strtoupper(trim((string) ($body['departmentCode'] ?? '')));
        if ($department !== '') {
            $programQuery = db()->prepare('SELECT code FROM programs WHERE code = :code AND active = 1');
            $programQuery->execute(['code' => $department]);
            if (!$programQuery->fetchColumn()) {
                json_response(['ok' => false, 'error' => 'Select an active department'], 422);
            }
        }
        $update = db()->prepare('UPDATE staff_profiles SET department_code = :department WHERE user_id = :id');
        $update->execute(['department' => $department ?: null, 'id' => $id]);
        log_admin_action(db(), $sessionUser, 'Changed faculty department for account #' . $id . ' to ' . ($department ?: 'Unassigned'));
    } elseif ($action === 'contacts') {
        $phone = trim((string) ($body['phone'] ?? ''));
        if ($phone !== '' && normalize_notification_phone($phone) === null) {
            json_response(['ok' => false, 'error' => 'Enter a valid phone number'], 422);
        }
        if ($account['role'] === 'student') {
            $email = trim((string) ($body['email'] ?? ''));
            if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
                json_response(['ok' => false, 'error' => 'Enter a valid student email address'], 422);
            }
            $update = db()->prepare(
                'UPDATE student_profiles SET email = :email, phone = :phone WHERE user_id = :id'
            );
            try {
                $update->execute(['email' => $email, 'phone' => $phone ?: null, 'id' => $id]);
            } catch (PDOException $error) {
                if ($error->getCode() === '23000') {
                    json_response(['ok' => false, 'error' => 'That student email address is already in use'], 409);
                }
                throw $error;
            }
        } else {
            $update = db()->prepare(
                'INSERT INTO staff_profiles (user_id, phone)
                 VALUES (:id, :phone)
                 ON DUPLICATE KEY UPDATE phone = VALUES(phone)'
            );
            $update->execute(['phone' => $phone ?: null, 'id' => $id]);
        }
        log_admin_action(db(), $sessionUser, 'Updated contact details for account #' . $id);
    } elseif ($action === 'password') {
        $password = (string) ($body['password'] ?? '');
        if (strlen($password) < 8) {
            json_response(['ok' => false, 'error' => 'The temporary password must be at least 8 characters'], 422);
        }
        $update = db()->prepare(
            'UPDATE users
             SET password_hash = :password_hash, must_change_password = 1
             WHERE id = :id'
        );
        $update->execute([
            'password_hash' => password_hash($password, PASSWORD_DEFAULT),
            'id' => $id,
        ]);
        log_admin_action(db(), $sessionUser, 'Set a temporary password for account #' . $id);
    } else {
        json_response(['ok' => false, 'error' => 'Unsupported account update'], 422);
    }

    json_response(['ok' => true]);
}

if ($method === 'DELETE') {
    $id = filter_var($body['id'] ?? null, FILTER_VALIDATE_INT);
    if (!$id) {
        json_response(['ok' => false, 'error' => 'A valid account ID is required'], 422);
    }

    $delete = db()->prepare(
        'DELETE FROM users
         WHERE id = :id AND role IN ("student", "faculty", "org", "usg")'
    );
    $delete->execute(['id' => $id]);
    if ($delete->rowCount() === 0) {
        json_response(['ok' => false, 'error' => 'Account not found'], 404);
    }

    log_admin_action(db(), $sessionUser, 'Removed account #' . $id);
    json_response(['ok' => true]);
}

json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
