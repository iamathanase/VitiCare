<?php
/**
 * Story Submission API - VITICARE
 * Handles story submissions from the community
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

require_once '../config/config.php';
require_once '../config/database.php';

// Validate required fields
$required = ['name', 'title', 'story', 'consent'];
$errors = [];

foreach ($required as $field) {
    if (empty($_POST[$field])) {
        $errors[] = ucfirst($field) . ' is required';
    }
}

// Validate consent
if (empty($_POST['consent']) || $_POST['consent'] !== 'on') {
    $errors[] = 'You must consent to share your story';
}

// Validate story length
if (!empty($_POST['story']) && strlen($_POST['story']) > 2000) {
    $errors[] = 'Story must be 2000 characters or less';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
    exit();
}

// Sanitize inputs
$name = htmlspecialchars(trim($_POST['name']), ENT_QUOTES, 'UTF-8');
$location = !empty($_POST['location']) ? htmlspecialchars(trim($_POST['location']), ENT_QUOTES, 'UTF-8') : null;
$age_group = !empty($_POST['age_group']) ? htmlspecialchars(trim($_POST['age_group']), ENT_QUOTES, 'UTF-8') : null;
$email = !empty($_POST['email']) ? filter_var($_POST['email'], FILTER_SANITIZE_EMAIL) : null;
$title = htmlspecialchars(trim($_POST['title']), ENT_QUOTES, 'UTF-8');
$story = htmlspecialchars(trim($_POST['story']), ENT_QUOTES, 'UTF-8');
$message = !empty($_POST['message']) ? htmlspecialchars(trim($_POST['message']), ENT_QUOTES, 'UTF-8') : null;
$photo_consent = !empty($_POST['photo_consent']) && $_POST['photo_consent'] === 'on';
$newsletter = !empty($_POST['newsletter']) && $_POST['newsletter'] === 'on';

// Handle photo upload
$photo_path = null;
if (!empty($_FILES['photo']) && $_FILES['photo']['error'] === UPLOAD_ERR_OK && $photo_consent) {
    $allowed_types = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    $max_size = 5 * 1024 * 1024; // 5MB
    
    $file_type = mime_content_type($_FILES['photo']['tmp_name']);
    $file_size = $_FILES['photo']['size'];
    
    if (!in_array($file_type, $allowed_types)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid image type. Allowed: JPG, PNG, GIF, WebP']);
        exit();
    }
    
    if ($file_size > $max_size) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Image must be less than 5MB']);
        exit();
    }
    
    // Generate unique filename
    $extension = pathinfo($_FILES['photo']['name'], PATHINFO_EXTENSION);
    $filename = 'story_' . uniqid() . '_' . time() . '.' . $extension;
    $upload_dir = '../uploads/stories/';
    
    // Create directory if it doesn't exist
    if (!is_dir($upload_dir)) {
        mkdir($upload_dir, 0755, true);
    }
    
    $upload_path = $upload_dir . $filename;
    
    if (move_uploaded_file($_FILES['photo']['tmp_name'], $upload_path)) {
        $photo_path = 'uploads/stories/' . $filename;
    }
}

try {
    $db = Database::getInstance()->getConnection();
    
    $stmt = $db->prepare("
        INSERT INTO stories (name, location, age_group, email, title, story, message, photo_path, newsletter, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', NOW())
    ");
    
    $stmt->execute([
        $name,
        $location,
        $age_group,
        $email,
        $title,
        $story,
        $message,
        $photo_path,
        $newsletter ? 1 : 0
    ]);
    
    // Log submission
    $log_message = date('Y-m-d H:i:s') . " - Story submitted by: $name\n";
    file_put_contents('../logs/stories.log', $log_message, FILE_APPEND | LOCK_EX);
    
    echo json_encode([
        'success' => true,
        'message' => 'Thank you for sharing your story! It will be reviewed and published soon.'
    ]);
    
} catch (PDOException $e) {
    // Log error
    $error_log = date('Y-m-d H:i:s') . " - Database error: " . $e->getMessage() . "\n";
    file_put_contents('../logs/errors.log', $error_log, FILE_APPEND | LOCK_EX);
    
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Unable to save your story. Please try again later.']);
}
