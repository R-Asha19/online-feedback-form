-- ============================================================
-- MySQL Setup Script for Online Feedback Form
-- Run this script in MySQL Workbench, DBeaver, or MySQL CLI
-- ============================================================

-- 1. Create the database
CREATE DATABASE IF NOT EXISTS feedback_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- 2. Select the database
USE feedback_db;

-- 3. Create the feedbacks table
CREATE TABLE IF NOT EXISTS feedbacks (
  id          INT            NOT NULL AUTO_INCREMENT,
  name        VARCHAR(100)   NOT NULL,
  email       VARCHAR(150)   NOT NULL,
  rating      TINYINT        NOT NULL CHECK (rating BETWEEN 1 AND 5),
  category    VARCHAR(50)    NOT NULL,
  feedback    TEXT           NOT NULL,
  created_at  DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. (Optional) Seed with sample data for testing
INSERT INTO feedbacks (name, email, rating, category, feedback) VALUES
  ('Alice Johnson',  'alice@example.com',  5, 'Service',    'Absolutely outstanding service! The team responded within minutes and resolved my issue perfectly. I could not be happier with this experience.'),
  ('Bob Martinez',   'bob@example.com',    4, 'Website',    'The website is clean and intuitive. Navigation is straightforward, though the mobile experience could use some polish. Overall a great platform.'),
  ('Carol White',    'carol@example.com',  3, 'Support',    'Support was helpful but response time was a bit slow. The issue was eventually resolved but it took longer than expected.'),
  ('David Lee',      'david@example.com',  5, 'Suggestion', 'Love the product! One suggestion: it would be great to have a dark mode option. That would make it perfect for late-night use.'),
  ('Emma Brown',     'emma@example.com',   2, 'Service',    'My experience was below expectations this time. Usually the service is better but there were some communication gaps that need to be addressed.'),
  ('Frank Wilson',   'frank@example.com',  5, 'Website',    'The new design is fantastic! Everything loads quickly and the layout makes it easy to find what I need. Excellent work by the team.'),
  ('Grace Taylor',   'grace@example.com',  4, 'Support',    'Support team was knowledgeable and friendly. They walked me through the steps clearly. Would be five stars with faster initial response.'),
  ('Henry Adams',    'henry@example.com',  1, 'Other',      'Very disappointed with the recent changes. Several features I relied on have been removed without notice. Hope these are brought back soon.');

-- 5. Verify the setup
SELECT 'Database setup complete!' AS status;
SELECT COUNT(*) AS total_records FROM feedbacks;
