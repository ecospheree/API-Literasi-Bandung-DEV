import { API_BASE_URL } from "./constants";
import type { LiteracyPlace } from "@/types";

/**
 * Maps a raw API response object (dari PHP backend)
 * ke frontend LiteracyPlace shape.
 */
function mapApiPlace(raw: Record<string, unknown>): LiteracyPlace {
  return {
    id:          raw.id as number,
    slug:        raw.slug as string,
    name:        raw.name as string,
    category:    (raw.category as string) ?? "Umum",
    image:       (raw.imageUrl as string) ?? "",
    address:     (raw.address as string) ?? "",
    hours:       raw.hours as string | undefined,
    lat:         raw.latitude as number,
    lng:         raw.longitude as number,
    description: (raw.description as string) ?? "",
  };
}

/** Fetches all literacy places dari PHP backend. */
export async function fetchAllPlaces(): Promise<LiteracyPlace[]> {
  const res = await fetch(`${API_BASE_URL}/api/places.php`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to fetch places: ${res.status}`);
  const data: Record<string, unknown>[] = await res.json();
  return data.map(mapApiPlace);
}

/** Fetches a paginated list of literacy places dari PHP backend. */
export async function fetchPlacesPaged(page = 0, size = 10) {
  const res = await fetch(
    `${API_BASE_URL}/api/places.php?page=${page}&size=${size}`,
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error(`Failed to fetch paged places: ${res.status}`);
  const data = await res.json();
  return {
    content:       (data.content as Record<string, unknown>[]).map(mapApiPlace),
    totalPages:    data.totalPages    as number,
    totalElements: data.totalElements as number,
    number:        data.number        as number,
  };
}

/** Fetches a single literacy place by slug dari PHP backend. */
export async function fetchPlaceBySlug(slug: string): Promise<LiteracyPlace | null> {
  const res = await fetch(`${API_BASE_URL}/api/places.php?slug=${encodeURIComponent(slug)}`, {
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Failed to fetch place "${slug}": ${res.status}`);
  const data: Record<string, unknown> = await res.json();
  return mapApiPlace(data);
}

// ===============================
// ADMIN & AUTH FETCHERS
// ===============================

/** Helper untuk attach JWT token ke fetch headers */
export async function authFetch(endpoint: string, options: RequestInit = {}) {
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
}

export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await authFetch(`/api/upload.php`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to upload image");
  const data = await res.json();
  // PHP mengembalikan relative path (/uploads/file.jpg) — same-domain di Hostinger
  return data.url as string;
}

export async function createPlace(place: Omit<LiteracyPlace, "id" | "slug">): Promise<LiteracyPlace> {
  const payload = {
    name:        place.name,
    category:    place.category,
    imageUrl:    place.image,
    address:     place.address,
    hours:       place.hours,
    latitude:    place.lat,
    longitude:   place.lng,
    description: place.description,
  };
  const res = await authFetch(`/api/places.php`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to create place");
  return mapApiPlace(await res.json());
}

export async function updatePlace(id: number, place: Omit<LiteracyPlace, "id" | "slug">): Promise<LiteracyPlace> {
  const payload = {
    name:        place.name,
    category:    place.category,
    imageUrl:    place.image,
    address:     place.address,
    hours:       place.hours,
    latitude:    place.lat,
    longitude:   place.lng,
    description: place.description,
  };
  const res = await authFetch(`/api/places.php?id=${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update place");
  return mapApiPlace(await res.json());
}

export async function deletePlace(id: number): Promise<void> {
  const res = await authFetch(`/api/places.php?id=${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete place");
}
