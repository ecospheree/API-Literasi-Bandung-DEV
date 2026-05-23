<?php
/**
 * upload.php — Upload gambar tempat literasi
 *
 * POST /api/upload.php  (multipart/form-data, field: "file")
 * Response: { "url": "/uploads/filename.jpg" }
 * Membutuhkan JWT Bearer token.
 */

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

requireAuth();

if (empty($_FILES['file'])) {
    jsonResponse(['error' => 'File tidak ditemukan di request'], 400);
}

$file = $_FILES['file'];

// Validasi error upload
if ($file['error'] !== UPLOAD_ERR_OK) {
    jsonResponse(['error' => 'Gagal upload: error code ' . $file['error']], 400);
}

// Validasi ukuran (maks 5 MB)
$maxSize = 5 * 1024 * 1024;
if ($file['size'] > $maxSize) {
    jsonResponse(['error' => 'Ukuran file melebihi batas 5MB'], 413);
}

// Validasi tipe file
$allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
$finfo        = new finfo(FILEINFO_MIME_TYPE);
$mimeType     = $finfo->file($file['tmp_name']);

if (!in_array($mimeType, $allowedMimes)) {
    jsonResponse(['error' => 'Tipe file tidak diizinkan. Gunakan JPG, PNG, WebP, atau GIF.'], 415);
}

// Tentukan ekstensi dari mime type
$extMap    = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif'];
$extension = $extMap[$mimeType] ?? 'jpg';

// Buat nama file unik
$filename  = bin2hex(random_bytes(16)) . '.' . $extension;

// Direktori upload — satu level di atas folder api/
$uploadDir = __DIR__ . '/../uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

$destination = $uploadDir . $filename;
if (!move_uploaded_file($file['tmp_name'], $destination)) {
    jsonResponse(['error' => 'Gagal memindahkan file ke server'], 500);
}

jsonResponse(['url' => '/uploads/' . $filename]);
