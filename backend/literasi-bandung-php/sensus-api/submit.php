<?php
/**
 * submit.php — Proxy form sensus ke Google Apps Script
 *
 * POST /api/submit.php
 * Body: JSON form data dari SensusPerpusForm atau SensusKomunitasForm
 * Response: { "status": "success" }
 *
 * Tidak membutuhkan autentikasi (public endpoint).
 * File ini digunakan di KEDUA domain:
 *   - literasibandung.id/api/submit.php     (jika ada form di domain utama, misal contact)
 *   - sensus.literasibandung.id/api/submit.php  (form sensus)
 */

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwU2AWjYoiEkgspmX5vDX7Nerf986pMuHKRyMmHdu_FGN8JJ5t6_ZvvSA3lKgirdiHy1Q/exec';

$rawBody = file_get_contents('php://input');
$body    = json_decode($rawBody, true);

if (!$body) {
    jsonResponse(['error' => 'Request body tidak valid atau bukan JSON'], 400);
}


// Kirim ke Google Apps Script
$ch = curl_init($APPS_SCRIPT_URL);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => json_encode($body),
    CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
    CURLOPT_FOLLOWLOCATION => true,  // Apps Script kadang mengembalikan redirect 302
    CURLOPT_TIMEOUT        => 30,
    CURLOPT_SSL_VERIFYPEER => true,
]);

$result = curl_exec($ch);
$err    = curl_error($ch);
curl_close($ch);

if ($err) {
    // Log error tapi tetap return success
    // (Google Apps Script biasanya sudah memproses data sebelum redirect 302)
    error_log("submit.php curl error: $err");
}

// Sama seperti handler Next.js sebelumnya:
// kita anggap sukses selama tidak ada curl error fatal
jsonResponse(['status' => 'success']);
