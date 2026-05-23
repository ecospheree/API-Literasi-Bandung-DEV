<?php
/**
 * places.php — CRUD Tempat Literasi
 *
 * GET    /api/places.php               → semua places
 * GET    /api/places.php?page=0&size=10 → paged
 * GET    /api/places.php?slug=xxx       → 1 place by slug
 * POST   /api/places.php               → buat place baru (butuh JWT)
 * PUT    /api/places.php?id=1           → update place (butuh JWT)
 * DELETE /api/places.php?id=1           → hapus place (butuh JWT)
 */

require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'];
$db     = getDB();

// ── GET ───────────────────────────────────────────────────────────────────────
if ($method === 'GET') {
    // By slug
    if (!empty($_GET['slug'])) {
        $stmt = $db->prepare('SELECT * FROM place WHERE slug = ? LIMIT 1');
        $stmt->execute([$_GET['slug']]);
        $row = $stmt->fetch();
        if (!$row) {
            jsonResponse(['error' => 'Tempat tidak ditemukan'], 404);
        }
        jsonResponse(formatPlace($row));
    }

    // Paged
    if (isset($_GET['page']) || isset($_GET['size'])) {
        $page = max(0, (int) ($_GET['page'] ?? 0));
        $size = max(1, min(100, (int) ($_GET['size'] ?? 10)));
        $offset = $page * $size;

        $total = (int) $db->query('SELECT COUNT(*) FROM place')->fetchColumn();
        $stmt  = $db->prepare('SELECT * FROM place ORDER BY id DESC LIMIT :limit OFFSET :offset');
        $stmt->bindValue(':limit',  $size,   PDO::PARAM_INT);
        $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
        $stmt->execute();
        $rows = $stmt->fetchAll();

        jsonResponse([
            'content'       => array_map('formatPlace', $rows),
            'totalElements' => $total,
            'totalPages'    => (int) ceil($total / $size),
            'number'        => $page,
        ]);
    }

    // Semua places (untuk peta)
    $stmt = $db->query('SELECT * FROM place ORDER BY name ASC');
    $rows = $stmt->fetchAll();
    jsonResponse(array_map('formatPlace', $rows));
}

// ── POST (Create) ─────────────────────────────────────────────────────────────
if ($method === 'POST') {
    requireAuth();

    $body = json_decode(file_get_contents('php://input'), true);
    if (!$body) {
        jsonResponse(['error' => 'Request body tidak valid'], 400);
    }

    $name     = trim($body['name']     ?? '');
    $category = trim($body['category'] ?? '');
    $address  = trim($body['address']  ?? '');

    if (!$name || !$category || !$address) {
        jsonResponse(['error' => 'name, category, dan address wajib diisi'], 422);
    }

    $slug = generateSlug($name);
    // Pastikan slug unik
    $check = $db->prepare('SELECT COUNT(*) FROM place WHERE slug = ?');
    $check->execute([$slug]);
    if ((int) $check->fetchColumn() > 0) {
        $slug .= '-' . time();
    }

    $stmt = $db->prepare(
        'INSERT INTO place (name, slug, category, hours, latitude, longitude, description, address, image_url)
         VALUES (:name, :slug, :category, :hours, :lat, :lng, :desc, :addr, :img)'
    );
    $stmt->execute([
        ':name'     => $name,
        ':slug'     => $slug,
        ':category' => $category,
        ':hours'    => $body['hours']       ?? null,
        ':lat'      => (float) ($body['latitude']  ?? 0),
        ':lng'      => (float) ($body['longitude'] ?? 0),
        ':desc'     => $body['description'] ?? null,
        ':addr'     => $address,
        ':img'      => $body['imageUrl']    ?? null,
    ]);
    $id = (int) $db->lastInsertId();

    $row = $db->prepare('SELECT * FROM place WHERE id = ?');
    $row->execute([$id]);
    jsonResponse(formatPlace($row->fetch()), 201);
}

// ── PUT (Update) ──────────────────────────────────────────────────────────────
if ($method === 'PUT') {
    requireAuth();

    $id = (int) ($_GET['id'] ?? 0);
    if (!$id) {
        jsonResponse(['error' => 'id wajib disertakan di query string'], 400);
    }

    $body = json_decode(file_get_contents('php://input'), true);
    if (!$body) {
        jsonResponse(['error' => 'Request body tidak valid'], 400);
    }

    // Cek apakah place ada
    $existing = $db->prepare('SELECT * FROM place WHERE id = ?');
    $existing->execute([$id]);
    $old = $existing->fetch();
    if (!$old) {
        jsonResponse(['error' => 'Tempat tidak ditemukan'], 404);
    }

    // Hapus gambar lama jika berubah
    $newImageUrl = $body['imageUrl'] ?? $old['image_url'];
    if ($old['image_url'] && $old['image_url'] !== $newImageUrl) {
        $oldFile = __DIR__ . '/../' . ltrim($old['image_url'], '/');
        if (file_exists($oldFile)) {
            @unlink($oldFile);
        }
    }

    $stmt = $db->prepare(
        'UPDATE place SET name=:name, category=:category, hours=:hours,
         latitude=:lat, longitude=:lng, description=:desc, address=:addr, image_url=:img
         WHERE id=:id'
    );
    $stmt->execute([
        ':name'     => trim($body['name']        ?? $old['name']),
        ':category' => trim($body['category']    ?? $old['category']),
        ':hours'    => $body['hours']            ?? $old['hours'],
        ':lat'      => (float) ($body['latitude']  ?? $old['latitude']),
        ':lng'      => (float) ($body['longitude'] ?? $old['longitude']),
        ':desc'     => $body['description']      ?? $old['description'],
        ':addr'     => trim($body['address']     ?? $old['address']),
        ':img'      => $newImageUrl,
        ':id'       => $id,
    ]);

    $row = $db->prepare('SELECT * FROM place WHERE id = ?');
    $row->execute([$id]);
    jsonResponse(formatPlace($row->fetch()));
}

// ── DELETE ────────────────────────────────────────────────────────────────────
if ($method === 'DELETE') {
    requireAuth();

    $id = (int) ($_GET['id'] ?? 0);
    if (!$id) {
        jsonResponse(['error' => 'id wajib disertakan di query string'], 400);
    }

    $existing = $db->prepare('SELECT * FROM place WHERE id = ?');
    $existing->execute([$id]);
    $place = $existing->fetch();
    if (!$place) {
        jsonResponse(['error' => 'Tempat tidak ditemukan'], 404);
    }

    // Hapus file gambar jika ada
    if ($place['image_url']) {
        $file = __DIR__ . '/../' . ltrim($place['image_url'], '/');
        if (file_exists($file)) {
            @unlink($file);
        }
    }

    $db->prepare('DELETE FROM place WHERE id = ?')->execute([$id]);
    jsonResponse(null, 204);
}

jsonResponse(['error' => 'Method not allowed'], 405);
