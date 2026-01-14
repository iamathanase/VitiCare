<?php
/**
 * Contact API Endpoint - VITICARE
 * 
 * Handles contact form submissions.
 */

require_once __DIR__ . '/../config/config.php';

// Set headers
setCORSHeaders();
header('Content-Type: application/json');

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

try {
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception('Invalid JSON input');
    }
    
    // Validate required fields
    $required = ['name', 'email', 'subject', 'message'];
    foreach ($required as $field) {
        if (empty($input[$field])) {
            jsonResponse([
                'success' => false,
                'message' => ucfirst($field) . ' is required'
            ], 400);
        }
    }
    
    // Validate email
    if (!isValidEmail($input['email'])) {
        jsonResponse([
            'success' => false,
            'message' => 'Invalid email format'
        ], 400);
    }
    
    // Sanitize inputs
    $name = sanitizeInput($input['name']);
    $email = sanitizeInput($input['email']);
    $subject = sanitizeInput($input['subject']);
    $message = sanitizeInput($input['message']);
    
    // Validate lengths
    if (strlen($name) > 100 || strlen($subject) > 200 || strlen($message) > 5000) {
        jsonResponse([
            'success' => false,
            'message' => 'Input too long'
        ], 400);
    }
    
    // Get database connection
    $pdo = getDBConnection();
    
    // Insert contact message
    $stmt = $pdo->prepare('
        INSERT INTO contact_messages (name, email, subject, message, ip_address, created_at)
        VALUES (?, ?, ?, ?, ?, NOW())
    ');
    
    $stmt->execute([
        $name,
        $email,
        $subject,
        $message,
        $_SERVER['REMOTE_ADDR'] ?? null
    ]);
    
    // Log contact submission
    logMessage("New contact message from: $email - Subject: $subject", 'info');
    
    jsonResponse([
        'success' => true,
        'message' => 'Thank you for your message! We will get back to you soon.'
    ], 201);
    
} catch (PDOException $e) {
    logMessage('Database error in contact: ' . $e->getMessage(), 'error');
    jsonResponse([
        'success' => false,
        'message' => 'An error occurred. Please try again later.'
    ], 500);
    
} catch (Exception $e) {
    logMessage('Error in contact: ' . $e->getMessage(), 'error');
    jsonResponse([
        'success' => false,
        'message' => $e->getMessage()
    ], 400);
}