/**
 * Constants untuk proyek Sensus Literasi Bandung
 */

/** Base URL untuk API Sensus (di Hostinger: kosong = relative path) */
export const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/$/, "");

/**
 * Endpoint PHP proxy untuk semua form sensus.
 * Di Hostinger, lokasi ini sebelumnya berfungsi dengan baik.
 */
export const SHEET_URL_PERPUS    = `${API_BASE_URL}/api/sensus-api/submit.php`;
export const SHEET_URL_KOMUNITAS = `${API_BASE_URL}/api/sensus-api/submit.php`;
