import type { Metadata } from "next";
import Link from "next/link";
import type { TeamMember } from "@/types";
import "@/styles/about.css";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal Literasi Bandung — platform peta ruang literasi untuk warga Kota Bandung.",
};

/** Team members displayed in the About page. */
const TEAM: TeamMember[] = [
  { name: "Tim Literasi",     role: "Inisiator & Kurator Data", initials: "TL" },
  { name: "Komunitas Baca",   role: "Kontributor Komunitas",    initials: "KB" },
  { name: "Developer",        role: "Pengembang Platform",      initials: "DV" },
];

/** Timeline milestones for the story section. */
const MILESTONES: { year: string; text: string }[] = [
  { year: "2023", text: "Ide awal lahir dari kebutuhan nyata warga Bandung yang kesulitan menemukan ruang baca di sekitar mereka." },
  { year: "2024", text: "Riset lapangan: tim mengunjungi dan mendokumentasikan puluhan ruang literasi di seluruh kecamatan Bandung." },
  { year: "2025", text: "Platform diluncurkan dengan 20+ titik literasi terpetakan dan fitur detail per tempat." },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      {/* =============================================
          HERO BANNER
          ============================================= */}
      <section className="about-hero">
        <div className="about-hero__bg" aria-hidden="true" />
        <div className="section-wrapper about-hero__content">
          <nav className="about-breadcrumb" aria-label="Breadcrumb">
            <Link href="/" className="about-breadcrumb__link">Beranda</Link>
            <span className="about-breadcrumb__sep" aria-hidden="true">›</span>
            <span className="about-breadcrumb__current">Tentang Kami</span>
          </nav>
          <h1 className="about-hero__title">Tentang Literasi Bandung</h1>
          <p className="about-hero__subtitle">
            Platform interaktif untuk menemukan ruang literasi di Kota Bandung
            — dibangun oleh komunitas, untuk komunitas.
          </p>
        </div>
      </section>

      {/* =============================================
          MISSION & VISION
          ============================================= */}
      <section className="about-section">
        <div className="section-wrapper">
          <div className="about-section__header">
            <span className="section-eyebrow">Misi & Visi</span>
            <h2 className="section-title">Mengapa Kami Ada</h2>
          </div>

          <div className="mv-grid">
            <article className="mv-card mv-card--mission">
              <div className="mv-card__icon" aria-hidden="true">🎯</div>
              <h3 className="mv-card__title">Misi</h3>
              <p className="mv-card__text">
                Memudahkan akses informasi mengenai ruang literasi di Kota
                Bandung — dari perpustakaan pemerintah hingga komunitas
                independen — sehingga setiap warga dapat menemukan tempat
                membaca yang nyaman dan sesuai kebutuhannya.
              </p>
            </article>

            <article className="mv-card mv-card--vision">
              <div className="mv-card__icon" aria-hidden="true">🔭</div>
              <h3 className="mv-card__title">Visi</h3>
              <p className="mv-card__text">
                Menjadi referensi utama peta literasi digital di Indonesia,
                mendorong tumbuhnya budaya membaca, dan menghubungkan
                komunitas literasi dengan masyarakat luas melalui teknologi.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* =============================================
          STORY / TIMELINE
          ============================================= */}
      <section className="about-section about-section--alt">
        <div className="section-wrapper">
          <div className="about-section__header">
            <span className="section-eyebrow">Perjalanan Kami</span>
            <h2 className="section-title">Cerita di Balik Platform</h2>
            <p className="section-subtitle">
              Literasi Bandung bermula dari sebuah pertanyaan sederhana:
              <em>&ldquo;Di mana bisa membaca buku di Bandung?&rdquo;</em>
            </p>
          </div>

          <div className="timeline">
            {MILESTONES.map((m, i) => (
              <div key={m.year} className={`timeline__item ${i % 2 === 0 ? "timeline__item--left" : "timeline__item--right"}`}>
                <div className="timeline__dot" aria-hidden="true">
                  <span>{m.year}</span>
                </div>
                <div className="timeline__card">
                  <p className="timeline__text">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          TEAM
          ============================================= */}
      <section className="about-section">
        <div className="section-wrapper">
          <div className="about-section__header">
            <span className="section-eyebrow">Tim Kami</span>
            <h2 className="section-title">Orang-Orang di Balik Peta</h2>
          </div>

          <div className="team-grid">
            {TEAM.map((member) => (
              <article key={member.name} className="team-card">
                <div className="team-card__avatar" aria-hidden="true">
                  {member.initials}
                </div>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =============================================
          CTA
          ============================================= */}
      <section className="about-cta">
        <div className="section-wrapper about-cta__inner">
          <h2 className="about-cta__title">Temukan Tempat Baca Favoritmu</h2>
          <p className="about-cta__text">
            Jelajahi peta interaktif kami dan temukan ruang literasi di sekitar kamu.
          </p>
          <Link href="/peta" className="btn btn-primary">
            Jelajahi Peta →
          </Link>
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
