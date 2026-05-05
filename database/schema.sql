CREATE DATABASE IF NOT EXISTS nexora_labs
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE nexora_labs;

CREATE TABLE IF NOT EXISTS inquiries (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  type ENUM('contact', 'support') NOT NULL DEFAULT 'contact',
  name VARCHAR(160) NOT NULL,
  email VARCHAR(190) NOT NULL,
  company VARCHAR(190) NULL,
  phone VARCHAR(60) NULL,
  subject VARCHAR(220) NOT NULL,
  message TEXT NOT NULL,
  priority ENUM('normal', 'high', 'urgent') NOT NULL DEFAULT 'normal',
  status ENUM('new', 'reviewing', 'resolved', 'closed') NOT NULL DEFAULT 'new',
  source VARCHAR(120) NOT NULL DEFAULT 'website',
  user_agent VARCHAR(500) NULL,
  ip_address VARCHAR(80) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_inquiries_type_status (type, status),
  INDEX idx_inquiries_created_at (created_at)
);
