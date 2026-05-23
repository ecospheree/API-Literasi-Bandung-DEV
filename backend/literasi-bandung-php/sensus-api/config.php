<?php
/**
 * config.php — Konfigurasi pusat untuk PHP backend Hostinger
 * Ganti nilai DB_* sesuai setting MySQL di Hostinger hPanel.
 */

// ── Database ──────────────────────────────────────────────────────────────────
define('DB_HOST', 'localhost');
define('DB_NAME', 'u526040701_u_literasibdg');   // Ganti dengan nama DB yang dibuat di hPanel
define('DB_USER', 'u526040701_u_literasibdg');   // Ganti dengan username DB di hPanel
define('DB_PASS', '@LiterasibAnduNg01###'); // Ganti dengan password DB di hPanel

// ── JWT ───────────────────────────────────────────────────────────────────────
// Harus minimal 32 karakter acak. Simpan dengan aman, jangan commit ke git.
define('JWT_SECRET', 'JWT_SECRET=f8a3c1d9b7e64a2f91c0e5b3d8a7f4c2e9b1d6a3c7f8e2d4b5a9c0e1f3d7b6a2');
define('JWT_EXPIRY', 86400 * 30); // Token berlaku 30 hari

// ── CORS ──────────────────────────────────────────────────────────────────────
$allowed_origins = [
    'https://literasibandung.id',
    'https://www.literasibandung.id',
    'https://sensus.literasibandung.id',
    'http://localhost:3000',   // development
    'http://localhost:3001',   // development sensus
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed_origins)) {
    header("Access-Control-Allow-Origin: $origin");
}
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');

// Pre-flight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

header('Content-Type: application/json; charset=utf-8');

// ── Database Connection ───────────────────────────────────────────────────────
function getDB(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        try {
            $pdo = new PDO(
                'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
                DB_USER,
                DB_PASS,
                [
                    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES   => false,
                ]
            );
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['error' => 'Database connection failed']);
            exit;
        }
    }
    return $pdo;
}

// ── JWT Helpers ───────────────────────────────────────────────────────────────
function base64url_encode(string $data): string {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function base64url_decode(string $data): string {
    return base64_decode(strtr($data, '-_', '+/') . str_repeat('=', 3 - (3 + strlen($data)) % 4));
}

function generateJWT(string $username): string {
    $header  = base64url_encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
    $payload = base64url_encode(json_encode([
        'sub' => $username,
        'iat' => time(),
        'exp' => time() + JWT_EXPIRY,
    ]));
    $signature = base64url_encode(hash_hmac('sha256', "$header.$payload", JWT_SECRET, true));
    return "$header.$payload.$signature";
}

function validateJWT(string $token): ?array {
    $parts = explode('.', $token);
    if (count($parts) !== 3) return null;
    [$header, $payload, $signature] = $parts;
    $expected = base64url_encode(hash_hmac('sha256', "$header.$payload", JWT_SECRET, true));
    if (!hash_equals($expected, $signature)) return null;
    $data = json_decode(base64url_decode($payload), true);
    if (!$data || $data['exp'] < time()) return null;
    return $data;
}

/**
 * Cek JWT dari Authorization header.
 * Jika tidak valid, kirim 401 dan stop.
 */
function requireAuth(): array {
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!str_starts_with($authHeader, 'Bearer ')) {
        http_response_code(401);
        echo json_encode(['error' => 'Unauthorized']);
        exit;
    }
    $token   = substr($authHeader, 7);
    $payload = validateJWT($token);
    if (!$payload) {
        http_response_code(401);
        echo json_encode(['error' => 'Token tidak valid atau sudah kadaluarsa']);
        exit;
    }
    return $payload;
}

/**
 * Helper: kirim JSON response dan stop.
 */
function jsonResponse(mixed $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/**
 * Helper: generate slug dari nama (sama logika dengan Spring Boot).
 */
function generateSlug(string $name): string {
    $slug = mb_strtolower($name, 'UTF-8');
    $slug = preg_replace('/[^a-z0-9]+/', '-', $slug);
    $slug = trim($slug, '-');
    return $slug ?: 'place-' . time();
}

/**
 * Format satu baris place dari DB ke array response.
 */
function formatPlace(array $row): array {
    return [
        'id'          => (int) $row['id'],
        'slug'        => $row['slug'],
        'name'        => $row['name'],
        'category'    => $row['category'],
        'hours'       => $row['hours'],
        'latitude'    => (float) $row['latitude'],
        'longitude'   => (float) $row['longitude'],
        'description' => $row['description'],
        'address'     => $row['address'],
        'imageUrl'    => $row['image_url'],
    ];
}
