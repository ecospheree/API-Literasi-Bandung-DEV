/**
 * Base URL untuk backend PHP di Hostinger.
 * Di production (Hostinger): sama domain, jadi "" (kosong) → relative path.
 * Di development lokal: set NEXT_PUBLIC_API_BASE_URL ke http://localhost:8080 jika ingin
 * menjalankan Spring Boot, atau biarkan kosong untuk pakai data fallback statis.
 */
export const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/$/, "");

/** PHP API proxy untuk form contact → Google Sheets */
export const SHEET_URL_CONTACT   = `${API_BASE_URL}/api/submit.php`;
