# Panduan Deploy ke Hostinger Business Hosting

## Struktur Folder yang Dibuat

```
c:\backupnabiel\
├── literasi-bandung\           ← Next.js FE utama (sudah dimodifikasi)
│   └── out\                    ← Hasil build (upload ke public_html/)
│
├── literasi-bandung-sensus\    ← Next.js FE Sensus (proyek baru)
│   └── out\                    ← Hasil build (upload ke public_html/sensus/)
│
└── literasi-bandung-php\       ← PHP Backend
    ├── .htaccess               ← Upload ke public_html/.htaccess
    ├── api\                    ← Upload ke public_html/api/
    │   ├── config.php
    │   ├── auth.php
    │   ├── places.php
    │   ├── upload.php
    │   └── submit.php
    └── sensus-api\             ← Upload ke public_html/sensus/api/
        ├── config.php
        └── submit.php
```

---

## Langkah-langkah Deploy

### Step 1: Konfigurasi config.php

Edit `c:\backupnabiel\literasi-bandung-php\api\config.php`:
- Ganti `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS` dengan info dari Hostinger hPanel → MySQL
- Ganti `JWT_SECRET` dengan string acak panjang (minimal 32 karakter)

Lakukan hal yang sama untuk `sensus-api\config.php`.

---

### Step 2: Export Database dari Railway

Di Railway dashboard:
1. Buka project backend → Variables → catat DB credentials
2. Gunakan MySQL client (TablePlus, DBeaver, dll.) untuk connect ke Railway DB
3. Export semua tabel: `place`, `users`
4. Simpan sebagai `backup.sql`

---

### Step 3: Setup MySQL di Hostinger hPanel

1. Login hPanel → **MySQL Databases**
2. Buat database baru (catat nama)
3. Buat user baru → assign ke database
4. Buka **phpMyAdmin** → pilih database baru
5. Tab **Import** → upload `backup.sql`
6. Verifikasi: tabel `place` dan `users` ada beserta datanya

---

### Step 4: Update URL Gambar di Database

Jika gambar lama ada di Railway (URL seperti `https://xxxxx.railway.app/uploads/xxx.jpg`),
jalankan query ini di phpMyAdmin:

```sql
UPDATE place
SET image_url = REPLACE(image_url, 'https://xxxxx.railway.app', 'https://literasibandung.id')
WHERE image_url LIKE '%railway.app%';
```

---

### Step 5: Download Gambar dari Railway

Sebelum Railway dimatikan, download semua file dari folder `uploads/`:
- Gunakan Railway CLI: `railway run ls uploads/`
- Atau connect via SFTP jika tersedia
- Upload semua file ke File Manager Hostinger di `public_html/uploads/`

---

### Step 6: Build Frontend Utama

```bash
cd c:\backupnabiel\literasi-bandung
npm run build
```
Hasilnya ada di folder `out/`.

---

### Step 7: Build Frontend Sensus

```bash
cd c:\backupnabiel\literasi-bandung-sensus
npm install
npm run build
```
Hasilnya ada di folder `out/`.

---

### Step 8: Upload ke Hostinger via File Manager atau FTP

**Domain Utama (literasibandung.id):**
- Upload semua isi folder `literasi-bandung\out\` ke `public_html\`
- Upload folder `literasi-bandung-php\api\` ke `public_html\api\`
- Upload `literasi-bandung-php\.htaccess` ke `public_html\.htaccess`
- Buat folder `public_html\uploads\` (jika belum ada)

**Subdomain (sensus.literasibandung.id):**
- Di hPanel → Subdomains → buat `sensus` → root folder: `public_html/sensus`
- Upload isi `literasi-bandung-sensus\out\` ke `public_html\sensus\`
- Upload folder `literasi-bandung-php\sensus-api\` ke `public_html\sensus\api\`

---

### Step 9: Verifikasi

| URL | Yang Diharapkan |
|-----|----------------|
| `https://literasibandung.id` | Landing page tampil |
| `https://literasibandung.id/peta/` | Peta dengan data dari MySQL |
| `https://literasibandung.id/api/places.php` | JSON array tempat |
| `https://literasibandung.id/admin/login/` | Halaman login admin |
| `https://literasibandung.id/sensus/` | Redirect ke subdomain |
| `https://sensus.literasibandung.id` | Form sensus tampil |

---

### Step 10: Matikan Railway & Vercel

Setelah semua berjalan dengan baik di Hostinger:
1. Delete project di Railway
2. Hapus project di Vercel (atau biarkan jika masih ada trial)
