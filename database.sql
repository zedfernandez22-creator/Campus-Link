CREATE DATABASE IF NOT EXISTS campus_link
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE campus_link;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  identifier VARCHAR(100) NOT NULL,
  name VARCHAR(150) NOT NULL,
  role ENUM('student','faculty','superadmin','org','usg','osa') NOT NULL,
  program VARCHAR(150) NULL,
  password_hash VARCHAR(255) NOT NULL,
  must_change_password TINYINT(1) NOT NULL DEFAULT 0,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_identifier (identifier)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS programs (
  code VARCHAR(20) NOT NULL,
  name VARCHAR(200) NOT NULL,
  campus VARCHAR(150) NOT NULL,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (code),
  UNIQUE KEY uq_programs_name (name)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS student_profiles (
  user_id INT UNSIGNED NOT NULL,
  email VARCHAR(255) NULL,
  phone VARCHAR(50) NULL,
  qr_token CHAR(64) NULL,
  program_code VARCHAR(20) NOT NULL,
  year_level VARCHAR(30) NOT NULL,
  section VARCHAR(50) NOT NULL,
  gender VARCHAR(30) NULL,
  PRIMARY KEY (user_id),
  UNIQUE KEY uq_student_profiles_email (email),
  UNIQUE KEY uq_student_profiles_qr_token (qr_token),
  CONSTRAINT fk_student_profiles_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_student_profiles_program
    FOREIGN KEY (program_code) REFERENCES programs (code)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS staff_profiles (
  user_id INT UNSIGNED NOT NULL,
  campus VARCHAR(150) NOT NULL DEFAULT 'USTP Jasaan',
  department_code VARCHAR(20) NULL,
  organization VARCHAR(150) NULL,
  phone VARCHAR(50) NULL,
  PRIMARY KEY (user_id),
  CONSTRAINT fk_staff_profiles_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_staff_profiles_program
    FOREIGN KEY (department_code) REFERENCES programs (code)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS campus_requests (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  request_type ENUM('Announcement','Event') NOT NULL,
  status ENUM('Pending','Approved','Declined') NOT NULL DEFAULT 'Pending',
  title VARCHAR(200) NOT NULL,
  body TEXT NOT NULL,
  submitted_by INT UNSIGNED NOT NULL,
  submitted_name VARCHAR(150) NOT NULL,
  department VARCHAR(150) NOT NULL,
  audience VARCHAR(200) NOT NULL,
  program_code VARCHAR(20) NULL,
  review_note TEXT NULL,
  event_date DATE NULL,
  event_time VARCHAR(30) NULL,
  event_location VARCHAR(200) NULL,
  event_scope ENUM('uni','prog') NULL,
  event_category VARCHAR(50) NULL,
  organization VARCHAR(150) NULL,
  event_image LONGTEXT NULL,
  attendance_token CHAR(64) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_campus_requests_attendance_token (attendance_token),
  KEY idx_campus_requests_status (status, request_type),
  KEY idx_campus_requests_submitter (submitted_by),
  CONSTRAINT fk_campus_requests_user
    FOREIGN KEY (submitted_by) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_campus_requests_program
    FOREIGN KEY (program_code) REFERENCES programs (code)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS announcements (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  request_id BIGINT UNSIGNED NULL,
  title VARCHAR(200) NOT NULL,
  body TEXT NOT NULL,
  audience_type ENUM('university','program') NOT NULL,
  audience VARCHAR(200) NOT NULL,
  program_code VARCHAR(20) NULL,
  department VARCHAR(150) NOT NULL,
  author_id INT UNSIGNED NULL,
  author_name VARCHAR(150) NOT NULL,
  publish_date DATE NOT NULL,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_announcements_request (request_id),
  KEY idx_announcements_published (is_published, publish_date),
  CONSTRAINT fk_announcements_request
    FOREIGN KEY (request_id) REFERENCES campus_requests (id) ON DELETE CASCADE,
  CONSTRAINT fk_announcements_program
    FOREIGN KEY (program_code) REFERENCES programs (code),
  CONSTRAINT fk_announcements_author
    FOREIGN KEY (author_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS content_engagement (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  content_type ENUM('announcement','event') NOT NULL,
  content_id BIGINT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  value VARCHAR(30) NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_content_engagement (content_type, content_id, user_id),
  CONSTRAINT fk_content_engagement_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS event_attendance (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  event_id BIGINT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Present',
  scanned_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_event_attendance (event_id, user_id),
  CONSTRAINT fk_event_attendance_event
    FOREIGN KEY (event_id) REFERENCES campus_requests (id) ON DELETE CASCADE,
  CONSTRAINT fk_event_attendance_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS audit_logs (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NULL,
  user_name VARCHAR(150) NOT NULL,
  action TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_audit_logs_created (created_at),
  CONSTRAINT fk_audit_logs_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB;
