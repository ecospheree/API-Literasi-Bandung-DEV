<?php
/**
 * auth.php — Admin login endpoint
 *
 * POST /api/auth.php
 * Body: { "username": "...", "password": "..." }
 * Response: { "token": "..." }
 *
 * Password di database di-hash dengan BCrypt (dari Spring Boot).
 * PHP password_verify() kompatibel dengan BCrypt, tidak perlu reset password.
 */

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$body = json_decode(file_get_contents('php://input'), true);
$username = trim($body['username'] ?? '');
$password = $body['password'] ?? '';

if (!$username || !$password) {
    jsonResponse(['error' => 'Username dan password wajib diisi'], 400);
}

$db   = getDB();
$stmt = $db->prepare('SELECT id, username, password FROM users WHERE username = ? LIMIT 1');
$stmt->execute([$username]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password'])) {
    // Delay kecil untuk cegah timing attack
    usleep(300_000);
    jsonResponse(['error' => 'Username atau password salah'], 401);
}

$token = generateJWT($user['username']);
jsonResponse(['token' => $token]);
