"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "../styles/contact.css";
import "../styles/sensus.css";

// Lazy-load the heavy survey forms
const SensusPerpusForm    = dynamic(() => import("../components/SensusPerpusForm"),    { ssr: false });
const SensusKomunitasForm = dynamic(() => import("../components/SensusKomunitasForm"), { ssr: false });

type SensusTab = "perpus" | "komunitas";

export default function SensusPage() {
  const [sensusTab, setSensusTab] = useState<SensusTab>("perpus");
  const [sensusMsg, setSensusMsg] = useState<string | null>(null);

  const handleSensusSuccess = (msg: string) => setSensusMsg(msg);
  const closeSensusSuccess  = () => setSensusMsg(null);

  return (
    <main className="contact-page">
      {/* ── Hero ── */}
      <section className="contact-hero" style={{ paddingBottom: "2rem" }}>
        <div className="contact-hero__bg" aria-hidden="true" />
        <div className="section-wrapper contact-hero__content">
          <nav className="about-breadcrumb" aria-label="Breadcrumb">
            <a href="https://literasibandung.id" className="about-breadcrumb__link">Beranda</a>
            <span className="about-breadcrumb__sep" aria-hidden="true">›</span>
            <span className="about-breadcrumb__current">Sensus Literasi</span>
          </nav>
          <h1 className="contact-hero__title">Sensus <em>Jejaring</em><br/>Literasi Bandung</h1>
          <p className="contact-hero__subtitle">
            Bantu kami memetakan kekuatan, kebutuhan, dan visi ekosistem literasi di Bandung.
          </p>
        </div>
      </section>

      {/* ── Sensus tab ── */}
      <section className="contact-section" style={{ paddingTop: "2rem" }}>
        <div className="section-wrapper">
          <div className="sensus-root">
            {/* Header banner */}
            <div className="sensus-intro-banner">
              <h2 className="sensus-header-title">Sensus <em>Jejaring</em> Literasi Bandung 2026</h2>
              <p className="sensus-header-intro">
                Formulir ini merupakan bagian dari upaya pendataan tahunan Aliansi Perpustakaan Independen untuk memetakan
                agenda, kebutuhan, dan aspirasi seluruh anggota dan mitra jejaring literasi Bandung.
              </p>
              <div className="sensus-header-meta">
                <div className="sensus-meta-item"><div className="sensus-meta-dot" /><strong>Perpustakaan &amp; Komunitas Literasi</strong></div>
                <div className="sensus-meta-item"><div className="sensus-meta-dot" />Estimasi 10–15 menit</div>
                <div className="sensus-meta-item"><div className="sensus-meta-dot" />Satu respons per institusi</div>
              </div>
              <div style={{paddingBottom:"1.25rem", paddingTop:".75rem"}}>
                <div className="sensus-header-contact">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  Info lebih lanjut: <strong>Adit — 085741852615</strong>
                </div>
              </div>
              {/* Switcher */}
              <div className="sensus-switcher">
                <div className="sensus-switcher-label">Saya mengisi sebagai</div>
                <div className="sensus-switcher-tabs">
                  <button className={`sensus-tab-btn${sensusTab === "perpus" ? " active" : ""}`} onClick={() => setSensusTab("perpus")}>
                    <div className="sensus-tab-icon">📚</div>
                    <div>Perpustakaan Independen<span className="sensus-tab-sub">Anggota asosiasi</span></div>
                  </button>
                  <button className={`sensus-tab-btn${sensusTab === "komunitas" ? " active" : ""}`} onClick={() => setSensusTab("komunitas")}>
                    <div className="sensus-tab-icon">👥</div>
                    <div>Komunitas Literasi<span className="sensus-tab-sub">Mitra &amp; jejaring</span></div>
                  </button>
                </div>
              </div>
              {/* Progress bar (decorative) */}
              <div className="sensus-progress-bar-wrap">
                <div className={`sensus-progress-bar ${sensusTab}`} style={{width:"0%"}} />
              </div>
            </div>

            {/* Form panels */}
            <div className="sensus-main">
              <div className={`sensus-form-panel${sensusTab === "perpus" ? " active" : ""}`}>
                <SensusPerpusForm onSuccess={handleSensusSuccess} />
              </div>
              <div className={`sensus-form-panel komunitas-panel${sensusTab === "komunitas" ? " active" : ""}`}>
                <SensusKomunitasForm onSuccess={handleSensusSuccess} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Success Overlay ── */}
      {sensusMsg && (
        <div className="s-success-overlay show" role="dialog" aria-modal="true">
          <div className="s-success-card">
            <div className="s-success-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{color:"#2A6B5E"}}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="s-success-title">Terima kasih!</div>
            <p className="s-success-body">{sensusMsg}</p>
            <button className="s-btn-close" onClick={closeSensusSuccess}>Tutup</button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="landing-footer">
        <div className="section-wrapper landing-footer__inner">
          <span>© 2025 Literasi Bandung</span>
          <span>
            <a href="https://literasibandung.id" style={{ color: "inherit", opacity: 0.7, textDecoration: "underline" }}>
              ← Kembali ke literasibandung.id
            </a>
          </span>
        </div>
      </footer>
    </main>
  );
}
