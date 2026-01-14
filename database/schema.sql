-- ============================================
-- DATABASE SCHEMA - THE HUMAN CANVAS
-- MySQL Database Structure
-- ============================================

-- Create database
CREATE DATABASE IF NOT EXISTS human_canvas_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE human_canvas_db;

-- ============================================
-- NEWSLETTER SUBSCRIBERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    subscribed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    unsubscribed_at DATETIME NULL,
    
    INDEX idx_email (email),
    INDEX idx_subscribed_at (subscribed_at),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- STORIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS stories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NULL,
    location VARCHAR(100) NULL,
    age_group VARCHAR(20) NULL,
    region ENUM('Africa', 'Americas', 'Asia', 'Europe', 'Oceania') NULL,
    title VARCHAR(200) NOT NULL,
    story TEXT NOT NULL,
    message TEXT NULL,
    photo_path VARCHAR(500) NULL,
    newsletter TINYINT(1) NOT NULL DEFAULT 0,
    status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
    is_featured TINYINT(1) NOT NULL DEFAULT 0,
    approved_by INT UNSIGNED NULL,
    approved_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NULL ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_status (status),
    INDEX idx_region (region),
    INDEX idx_is_featured (is_featured),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- CONTACT MESSAGES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    ip_address VARCHAR(45) NULL,
    is_read TINYINT(1) NOT NULL DEFAULT 0,
    is_replied TINYINT(1) NOT NULL DEFAULT 0,
    replied_at DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_is_read (is_read),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- RESOURCES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS resources (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NULL,
    category ENUM('organization', 'guide', 'article', 'video', 'tool') NOT NULL,
    url VARCHAR(500) NULL,
    file_path VARCHAR(500) NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    sort_order INT NOT NULL DEFAULT 0,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NULL ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_category (category),
    INDEX idx_is_active (is_active),
    INDEX idx_sort_order (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- PAGE VIEWS / ANALYTICS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS page_views (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    page_url VARCHAR(500) NOT NULL,
    page_title VARCHAR(200) NULL,
    referrer VARCHAR(500) NULL,
    ip_address VARCHAR(45) NULL,
    user_agent TEXT NULL,
    session_id VARCHAR(100) NULL,
    country_code CHAR(2) NULL,
    device_type ENUM('desktop', 'tablet', 'mobile') NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_page_url (page_url(100)),
    INDEX idx_created_at (created_at),
    INDEX idx_session_id (session_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- ADMIN USERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS admin_users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NULL,
    role ENUM('admin', 'editor', 'moderator') NOT NULL DEFAULT 'moderator',
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    last_login DATETIME NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NULL ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- SAMPLE DATA
-- ============================================

-- Insert sample stories
INSERT INTO stories (name, email, location, region, title, story, status, created_at) VALUES
('Amara O.', 'amara@example.com', 'Nigeria', 'Africa', 'Finding My Gift', 'My vitiligo made me stand out—now I realize that''s a gift.', 'approved', NOW()),
('Marcus J.', 'marcus@example.com', 'USA', 'Americas', 'Self-Love Journey', 'After 30 years, I''ve learned the most important relationship is with yourself.', 'approved', NOW()),
('Sofia A.', 'sofia@example.com', 'Sweden', 'Europe', 'No More Hiding', 'When I stopped hiding, everything changed.', 'approved', NOW()),
('Raj P.', 'raj@example.com', 'India', 'Asia', 'Education Over Stigma', 'Education is the cure for stigma.', 'approved', NOW()),
('Emma T.', 'emma@example.com', 'Australia', 'Oceania', 'Finding Community', 'Social media helped me find my community.', 'approved', NOW()),
('Maria S.', 'maria@example.com', 'Brazil', 'Americas', 'Mama''s Special Spots', 'My daughter calls them mama''s special spots.', 'approved', NOW());

-- Insert sample resources
INSERT INTO resources (title, description, category, url, is_active, sort_order) VALUES
('Vitiligo Research Foundation', 'Leading research organization for vitiligo', 'organization', 'https://vrfoundation.org', 1, 1),
('World Vitiligo Day', 'Global awareness initiative', 'organization', 'https://25june.org', 1, 2),
('Vitiligo Support International', 'International support network', 'organization', 'https://vitiligosupport.org', 1, 3),
('American Academy of Dermatology', 'Medical information and resources', 'organization', 'https://aad.org', 1, 4),
('Vitiligo Fact Sheet', 'Quick reference guide about vitiligo', 'guide', NULL, 1, 1),
('Questions for Your Doctor', 'Helpful questions to ask your dermatologist', 'guide', NULL, 1, 2),
('Sun Safety Guide', 'Protecting your skin from sun damage', 'guide', NULL, 1, 3),
('Guide for Children', 'Explaining vitiligo to kids', 'guide', NULL, 1, 4);

-- Create default admin user (password: admin123 - CHANGE IN PRODUCTION!)
INSERT INTO admin_users (username, email, password_hash, full_name, role, is_active) VALUES
('admin', 'admin@thehumancanvas.org', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Administrator', 'admin', 1);

-- ============================================
-- VIEWS FOR REPORTING
-- ============================================

-- Monthly subscriber growth view
CREATE OR REPLACE VIEW v_monthly_subscribers AS
SELECT 
    DATE_FORMAT(subscribed_at, '%Y-%m') AS month,
    COUNT(*) AS new_subscribers,
    SUM(CASE WHEN is_active = 1 THEN 1 ELSE 0 END) AS active_subscribers
FROM newsletter_subscribers
GROUP BY DATE_FORMAT(subscribed_at, '%Y-%m')
ORDER BY month DESC;

-- Stories by region view
CREATE OR REPLACE VIEW v_stories_by_region AS
SELECT 
    region,
    COUNT(*) AS total_stories,
    SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) AS approved_stories,
    SUM(CASE WHEN is_featured = 1 THEN 1 ELSE 0 END) AS featured_stories
FROM stories
GROUP BY region
ORDER BY total_stories DESC;

-- Daily page views view
CREATE OR REPLACE VIEW v_daily_page_views AS
SELECT 
    DATE(created_at) AS date,
    COUNT(*) AS total_views,
    COUNT(DISTINCT session_id) AS unique_sessions,
    COUNT(DISTINCT ip_address) AS unique_visitors
FROM page_views
GROUP BY DATE(created_at)
ORDER BY date DESC;