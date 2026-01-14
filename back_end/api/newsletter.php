<?php
/**
 * Newsletter API Endpoint - VITICARE
 * 
 * Handles newsletter subscription requests.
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
    
    // Validate email
    $email = $input['email'] ?? '';
    
    if (empty($email)) {
        jsonResponse([
            'success' => false,
            'message' => 'Email is required'
        ], 400);
    }
    
    if (!isValidEmail($email)) {
        jsonResponse([
            'success' => false,
            'message' => 'Invalid email format'
        ], 400);
    }
    
    // Sanitize email
    $email = sanitizeInput($email);
    
    // Get database connection
    $pdo = getDBConnection();
    
    // Check if email already exists
    $stmt = $pdo->prepare('SELECT id FROM newsletter_subscribers WHERE email = ?');
    $stmt->execute([$email]);
    
    if ($stmt->fetch()) {
        jsonResponse([
            'success' => true,
            'message' => 'You are already subscribed!'
        ]);
    }
    
    // Insert new subscriber
    $stmt = $pdo->prepare('
        INSERT INTO newsletter_subscribers (email, subscribed_at, ip_address, user_agent)
        VALUES (?, NOW(), ?, ?)
    ');
    
    $stmt->execute([
        $email,
        $_SERVER['REMOTE_ADDR'] ?? null,
        $_SERVER['HTTP_USER_AGENT'] ?? null
    ]);
    
    // Log subscription
    logMessage("New newsletter subscription: $email", 'info');
    
    jsonResponse([
        'success' => true,
        'message' => 'Thank you for subscribing!'
    ]);
    
} catch (PDOException $e) {
    logMessage('Database error in newsletter: ' . $e->getMessage(), 'error');
    jsonResponse([
        'success' => false,
        'message' => 'An error occurred. Please try again later.'
    ], 500);
    
} catch (Exception $e) {
    logMessage('Error in newsletter: ' . $e->getMessage(), 'error');
    jsonResponse([
        'success' => false,
        'message' => $e->getMessage()
    ], 400);
}