"use client";

import dynamic from "next/dynamic";
import { useState, useEffect, useCallback, ChangeEvent, Suspense } from "react";
import type { LiteracyPlace } from "@/types";
import { fetchAllPlaces } from "@/lib/fetcher";
import { literacyPlaces as fallbackPlaces } from "@/components/map/data";
import { useRouter, useSearchParams } from "next/navigation";
import "@/styles/map.css";
import "leaflet/dist/leaflet.css";

const MapView = dynamic(() => import("@/components/map/MapView"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});

/** Loading skeleton shown while the map JS bundle loads. */
function MapSkeleton() {
  return (
    <div className="map-skeleton">
      <div className="map-skeleton__inner skeleton" />
    </div>
  );
}

/** Inner component that uses useSearchParams — must be inside Suspense. */
function PetaInner() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const activeSlug   = searchParams.get("active") ?? "";

  const [open,     setOpen]     = useState(true);
  const [query,    setQuery]    = useState("");
  const [category, setCategory] = useState("Semua");

  // ── API state ──────────────────────────────────────────────────────────────
  const [places,  setPlaces]  = useState<LiteracyPlace[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchAllPlaces()
      .then((data) => {
        if (!cancelled) {
          // If backend returns empty, fall back to static data
          setPlaces(data.length > 0 ? data : fallbackPlaces);
        }
      })
      .catch(() => {
        if (!cancelled) {
          // Backend not available — fall back to static data silently
          setPlaces(fallbackPlaces);
          setError("Menggunakan data lokal (server tidak tersedia).");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, []);

  // ── Derived category list ──────────────────────────────────────────────────
  const CATEGORIES: string[] = [
    "Semua",
    ...Array.from(new Set(places.map((p) => p.category))).sort(),
  ];

  // On mobile, default sidebar closed
  useEffect(() => {
    if (window.innerWidth < 768) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpen(false);
    }
  }, []);

  const handleSearch = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  }, []);

  const filtered: LiteracyPlace[] = places.filter((p) => {
    const matchQuery    = p.name.toLowerCase().includes(query.toLowerCase()) ||
                          p.address.toLowerCase().includes(query.toLowerCase());
    const matchCategory = category === "Semua" || p.category === category;
    return matchQuery && matchCategory;
  });

  const handleItemClick = useCallback((slug: string) => {
    router.push(`/peta?active=${slug}`);
    if (window.innerWidth < 768) setOpen(false);
  }, [router]);

  return (
    <div className={`peta-page ${open ? "sidebar-open" : "sidebar-closed"}`}>
      {/* ---- SIDEBAR ---- */}
      <aside className={`peta-sidebar ${open ? "open" : ""}`}>
        <div className="peta-sidebar__header">
          <h2 className="peta-sidebar__title">Ruang Literasi</h2>
          <span className="peta-sidebar__count">
            {loading ? "..." : `${filtered.length} tempat`}
          </span>
        </div>

        {/* Offline / error notice */}
        {error && (
          <div style={{
            background: "#fef9c3",
            color: "#854d0e",
            fontSize: "0.75rem",
            padding: "6px 12px",
            borderBottom: "1px solid #fde047",
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Search */}
        <div className="peta-sidebar__search-wrap">
          <span className="peta-sidebar__search-icon" aria-hidden="true">🔍</span>
          <input
            id="sidebar-search"
            type="search"
            placeholder="Cari nama atau alamat..."
            value={query}
            onChange={handleSearch}
            className="peta-sidebar__search"
            aria-label="Cari ruang literasi"
          />
        </div>

        {/* Category filter */}
        <div className="peta-sidebar__categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`peta-sidebar__cat-btn ${category === cat ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* List */}
        <ul className="peta-sidebar__list" role="list">
          {loading ? (
            <li className="peta-sidebar__empty">Memuat data...</li>
          ) : filtered.length === 0 ? (
            <li className="peta-sidebar__empty">
              Tidak ada tempat yang cocok.
            </li>
          ) : (
            filtered.map((p) => (
              <li
                key={p.id}
                className={`peta-sidebar__item ${activeSlug === p.slug ? "active" : ""}`}
                onClick={() => handleItemClick(p.slug)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && handleItemClick(p.slug)}
                aria-label={`Lihat ${p.name} di peta`}
              >
                <div className="peta-sidebar__item-marker" aria-hidden="true" />
                <div className="peta-sidebar__item-body">
                  <span className="peta-sidebar__item-name">{p.name}</span>
                  <span className="peta-sidebar__item-cat">{p.category}</span>
                  {p.hours && (
                    <span className="peta-sidebar__item-hours">⏰ {p.hours}</span>
                  )}
                </div>
              </li>
            ))
          )}
        </ul>
      </aside>

      {/* ---- MAP WRAPPER ---- */}
      <div className="peta-map-wrapper">
        {/* Toggle button */}
        <button
          className={`peta-toggle ${open ? "peta-toggle--open" : ""}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Sembunyikan sidebar" : "Tampilkan sidebar"}
          title={open ? "Sembunyikan sidebar" : "Tampilkan sidebar"}
        >
          {open ? "◀" : "☰"}
        </button>

        <MapView places={loading ? [] : filtered} />
      </div>
    </div>
  );
}

/** Map page at /peta — wraps inner component in Suspense for static export. */
export default function PetaPage() {
  return (
    <Suspense fallback={<MapSkeleton />}>
      <PetaInner />
    </Suspense>
  );
}
