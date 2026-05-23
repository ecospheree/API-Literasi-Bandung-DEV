"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { literacyPlaces } from "@/components/map/data";
import type { FeatureCard, StatItem } from "@/types";
import "@/styles/landing.css";

/** Feature highlights for the features section. */
const FEATURES: FeatureCard[] = [
  {
    icon: "🗺️",
    title: "Peta Interaktif",
    description:
      "Temukan lokasi perpustakaan langsung di peta. Klik marker untuk melihat detail, jam buka, dan rute.",
  },
  {
    icon: "🔍",
    title: "Cari & Filter",
    description:
      "Filter berdasarkan kategori: perpustakaan umum, book cafe, taman bacaan masyarakat, dan lainnya.",
  },
  {
    icon: "📖",
    title: "Profil Lengkap",
    description:
      "Setiap tempat memiliki halaman detail dengan deskripsi, alamat, jam operasional, dan tempat serupa.",
  },
  {
    icon: "📱",
    title: "Mobile Friendly",
    description:
      "Akses dari mana saja. Desain responsif yang nyaman di ponsel, tablet, maupun desktop.",
  },
];

/** Stats for the stat strip. */
const STATS: StatItem[] = [
  { value: `${literacyPlaces.length}+`, label: "Ruang Literasi" },
  { value: "7+", label: "Kategori Tempat" },
  { value: "100%", label: "Gratis & Terbuka" },
];

/**
 * Attaches an IntersectionObserver to all `.reveal` elements.
 * Adds the `visible` class when they enter the viewport.
 */
function useScrollReveal() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);
}

/** Landing page — hero, features, stats, and map preview. */
export default function LandingPage() {
  useScrollReveal();

  return (
    <main className="landing">
      {/* =============================================
          HERO SECTION
          ============================================= */}
      <section className="hero" id="hero">
        {/* Decorative blobs */}
        <div className="hero__blob hero__blob--1" aria-hidden="true" />
        <div className="hero__blob hero__blob--2" aria-hidden="true" />

        <div className="section-wrapper hero__content">
          <div className="hero__badge reveal">Ruang Literasi Bandung</div>

          <h1 className="hero__title reveal">
            Temukan{" "}
            <span className="hero__title-accent">Perpustakaan</span>
            <br />
            di Sekitar Anda
          </h1>

          <p className="hero__subtitle reveal">
            Peta interaktif untuk menemukan perpustakaan, book cafe, taman
            bacaan, dan ruang literasi di seluruh Kota Bandung — semua dalam
            satu tempat.
          </p>

          <div className="hero__actions reveal">
            <Link href="/peta" className="btn btn-primary hero__cta-primary">
              Jelajahi Peta →
            </Link>
            <Link href="#info" className="btn btn-secondary hero__cta-secondary">
              Pelajari lebih lanjut
            </Link>
          </div>

          {/* Stat strip */}
          <div className="hero__stats reveal reveal-stagger">
            {STATS.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <span className="hero__stat-value">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero__scroll-hint" aria-hidden="true">
          <div className="hero__scroll-dot" />
        </div>
      </section>

      {/* =============================================
          INFO SECTION
          ============================================= */}
      <section className="info-section" id="info">
        <div className="section-wrapper">
          <div className="info-section__grid">
            <div className="info-section__text">
              <span className="section-eyebrow reveal">Tentang Platform</span>
              <h2 className="section-title reveal">
                Satu Platform untuk Semua Tempat Literasi
              </h2>
              <p className="section-subtitle reveal">
                Literasi Bandung hadir untuk memudahkan warga dan pelajar
                menemukan ruang baca di kota Bandung. Dari perpustakaan
                pemerintah, komunitas independen, hingga book cafe — semuanya
                terpetakan.
              </p>
              <div className="info-section__bullets reveal">
                {[
                  "Data diverifikasi dan diperbarui secara berkala",
                  "Cocok untuk pelajar, mahasiswa, dan pecinta buku",
                  "Informasi jam buka dan alamat lengkap",
                ].map((text) => (
                  <div key={text} className="info-bullet">
                    <span className="info-bullet__icon">✓</span>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
              <Link href="/peta" className="btn btn-outline reveal" style={{ marginTop: "var(--space-3)", display: "inline-flex" }}>
                Mulai Jelajahi →
              </Link>
            </div>

            <div className="info-section__visual reveal">
              <div className="info-card">
                <div className="info-card__map-preview">
                  <div className="info-card__map-bg" aria-hidden="true">
                    {/* SVG map lines illustration */}
                    <svg viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <rect width="300" height="200" fill="#EEF1F8" />
                      {/* Grid lines */}
                      {[40, 80, 120, 160].map((y) => (
                        <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="#D4D9E8" strokeWidth="1" />
                      ))}
                      {[60, 120, 180, 240].map((x) => (
                        <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="#D4D9E8" strokeWidth="1" />
                      ))}
                      {/* Roads */}
                      <path d="M0 100 Q100 80 200 110 T300 95" stroke="#C8CDD8" strokeWidth="6" fill="none" />
                      <path d="M120 0 Q140 80 150 200" stroke="#C8CDD8" strokeWidth="8" fill="none" />
                      {/* Markers */}
                      <circle cx="150" cy="100" r="10" fill="#1B2A4A" />
                      <circle cx="150" cy="100" r="5" fill="#F0A500" />
                      <circle cx="90" cy="60" r="8" fill="#1B2A4A" />
                      <circle cx="90" cy="60" r="4" fill="#F0A500" />
                      <circle cx="220" cy="130" r="8" fill="#1B2A4A" />
                      <circle cx="220" cy="130" r="4" fill="#F0A500" />
                      <circle cx="60" cy="140" r="6" fill="#1B2A4A" />
                      <circle cx="60" cy="140" r="3" fill="#F0A500" />
                    </svg>
                  </div>
                  <div className="info-card__pins" aria-hidden="true">
                    <div className="pin pin--lg">📚</div>
                    <div className="pin pin--sm">📖</div>
                    <div className="pin pin--sm pin--alt">☕</div>
                  </div>
                </div>
                <div className="info-card__footer">
                  <span className="info-card__count">{literacyPlaces.length} tempat terdaftar</span>
                  <Link href="/peta" className="info-card__link">Buka Peta →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          FEATURES SECTION
          ============================================= */}
      <section className="features-section" id="fitur">
        <div className="section-wrapper">
          <div className="features-section__header">
            <span className="section-eyebrow reveal">Fitur Unggulan</span>
            <h2 className="section-title reveal">Dirancang untuk Kemudahan</h2>
            <p className="section-subtitle reveal">
              Semua yang Anda butuhkan untuk menemukan tempat baca yang tepat.
            </p>
          </div>

          <div className="features-grid reveal-stagger">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="feature-card reveal">
                <div className="feature-card__icon" aria-hidden="true">
                  {feature.icon}
                </div>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__desc">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          PREVIEW / CTA SECTION
          ============================================= */}
      <section className="preview-section" id="preview">
        <div className="section-wrapper">
          <div className="preview-card reveal">
            <div className="preview-card__content">
              <span className="section-eyebrow preview-card__eyebrow">
                Mulai Sekarang
              </span>
              <h2 className="preview-card__title">
                Siap Menemukan Tempat Baca Favorit Anda?
              </h2>
              <p className="preview-card__desc">
                Lebih dari {literacyPlaces.length} ruang literasi tersebar di
                Kota Bandung menunggu untuk dijelajahi. Gratis, tanpa login.
              </p>
              <div className="preview-card__actions">
                <Link href="/peta" className="btn btn-primary">
                  Jelajahi Peta →
                </Link>
                <Link href="/about" className="btn btn-secondary">
                  Tentang Kami
                </Link>
              </div>
            </div>

            {/* Decorative side */}
            <div className="preview-card__visual" aria-hidden="true">
              <div className="preview-card__orb preview-card__orb--1" />
              <div className="preview-card__orb preview-card__orb--2" />
              <div className="preview-card__tiles">
                {literacyPlaces.slice(0, 6).map((p) => (
                  <div key={p.id} className="preview-tile">
                    <span className="preview-tile__emoji">📍</span>
                    <span className="preview-tile__name">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="section-wrapper landing-footer__inner">
          <span>© 2025 Literasi Bandung</span>
          <span>Dibuat dengan ❤️ untuk Warga Bandung</span>
        </div>
      </footer>
    </main>
  );
}
