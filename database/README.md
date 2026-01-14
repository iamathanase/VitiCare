# Database Setup - The Human Canvas

## Requirements
- MySQL 5.7+ or MariaDB 10.3+
- PHP 7.4+ with PDO extension

## Installation

### 1. Create the Database
Run the schema.sql file to create the database and tables:

```bash
mysql -u root -p < schema.sql
```

Or import via phpMyAdmin or your preferred MySQL client.

### 2. Configure Connection
Update the database credentials in `back_end/config/database.php`:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'human_canvas_db');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
```

### 3. Default Admin User
A default admin user is created:
- Username: `admin`
- Password: `admin123`

**IMPORTANT:** Change this password immediately in production!

## Tables Overview

| Table | Description |
|-------|-------------|
| `newsletter_subscribers` | Email newsletter subscriptions |
| `stories` | User-submitted stories |
| `contact_messages` | Contact form submissions |
| `resources` | Educational resources and links |
| `page_views` | Analytics and page tracking |
| `admin_users` | Admin panel users |

## Views

- `v_monthly_subscribers` - Monthly subscriber growth
- `v_stories_by_region` - Stories grouped by region
- `v_daily_page_views` - Daily page view statistics

## Backup

Regular backups are recommended:

```bash
mysqldump -u root -p human_canvas_db > backup_$(date +%Y%m%d).sql
```