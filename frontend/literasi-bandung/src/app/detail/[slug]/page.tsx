import type { Metadata } from "next";
import { literacyPlaces } from "@/components/map/data";
import type { LiteracyPlace } from "@/types";
import { notFound } from "next/navigation";
import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";
import "@/styles/detail.css";

type Props = {
  params: Promise<{ slug: string }>;
};

/** Generate static routes for all places at build time. */
export function generateStaticParams() {
  return literacyPlaces.map((place) => ({ slug: place.slug }));
}

/** Generate per-page SEO metadata. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const place     = literacyPlaces.find((p) => p.slug === slug);
  if (!place) return { title: "Tidak Ditemukan" };
  return {
    title:       place.name,
    description: place.description,
  };
}

/** Related place card component. */
function RelatedCard({ place }: { place: LiteracyPlace }) {
  return (
    <Link href={`/detail/${place.slug}`} className="related-card">
      <div className="related-card__image">
        <SafeImage src={place.image} alt={place.name} className="related-card__img" />
      </div>
      <div className="related-card__body">
        <span className="related-card__category">{place.category}</span>
        <h3 className="related-card__name">{place.name}</h3>
        {place.hours && (
          <p className="related-card__hours">⏰ {place.hours}</p>
        )}
        <span className="related-card__cta">Lihat Detail →</span>
      </div>
    </Link>
  );
}

/** Detail page for a single literacy place. */
export default async function DetailPage({ params }: Props) {
  const { slug } = await params;
  const place     = literacyPlaces.find((p) => p.slug === slug);

  if (!place) return notFound();

  const related: LiteracyPlace[] = literacyPlaces
    .filter((p) => p.slug !== place.slug && p.category === place.category)
    .slice(0, 4);

  return (
    <main className="detail-page">
      {/* =============================================
          HERO IMAGE
          ============================================= */}
      <div className="detail-hero">
        <SafeImage src={place.image} alt={place.name} className="detail-hero__img" />
        <div className="detail-hero__overlay" aria-hidden="true" />
        <div className="detail-hero__content section-wrapper">
          <nav className="about-breadcrumb" aria-label="Breadcrumb">
            <Link href="/" className="about-breadcrumb__link">Beranda</Link>
            <span className="about-breadcrumb__sep" aria-hidden="true">›</span>
            <Link href="/peta" className="about-breadcrumb__link">Peta</Link>
            <span className="about-breadcrumb__sep" aria-hidden="true">›</span>
            <span className="about-breadcrumb__current">{place.name}</span>
          </nav>
          <span className="detail-hero__category">{place.category}</span>
          <h1 className="detail-hero__title">{place.name}</h1>
        </div>
      </div>

      {/* =============================================
          CONTENT
          ============================================= */}
      <div className="section-wrapper detail-body">
        {/* Back + Map link */}
        <div className="detail-actions">
          <Link href="/peta" className="btn btn-outline detail-actions__back">
            ← Kembali ke Peta
          </Link>
          <Link href={`/peta?active=${place.slug}`} className="btn btn-primary detail-actions__map">
            📌 Lihat di Peta
          </Link>
        </div>

        {/* Info + Description grid */}
        <div className="detail-grid">
          {/* Info Card */}
          <aside className="detail-info-card">
            <h2 className="detail-info-card__title">Informasi Umum</h2>
            <dl className="detail-info-list">
              <div className="detail-info-item">
                <dt>Kategori</dt>
                <dd>
                  <span className="detail-badge">{place.category}</span>
                </dd>
              </div>
              <div className="detail-info-item">
                <dt>📍 Alamat</dt>
                <dd>{place.address}</dd>
              </div>
              {place.hours && (
                <div className="detail-info-item">
                  <dt>⏰ Jam Buka</dt>
                  <dd>{place.hours}</dd>
                </div>
              )}
              <div className="detail-info-item">
                <dt>🗺️ Koordinat</dt>
                <dd>
                  <code className="detail-coords">{place.lat}, {place.lng}</code>
                </dd>
              </div>
            </dl>
          </aside>

          {/* Description */}
          <article className="detail-description">
            <h2 className="detail-description__title">Tentang Tempat Ini</h2>
            <p className="detail-description__text">{place.description}</p>

            <div className="detail-description__cta">
              <Link href={`/peta?active=${place.slug}`} className="btn btn-primary">
                📌 Lihat di Peta →
              </Link>
              <Link href="/peta" className="btn btn-outline">
                Jelajahi Tempat Lain
              </Link>
            </div>
          </article>
        </div>

        {/* =============================================
            RELATED PLACES
            ============================================= */}
        {related.length > 0 && (
          <section className="detail-related">
            <h2 className="detail-related__title">Tempat Serupa</h2>
            <div className="detail-related__grid">
              {related.map((p) => (
                <RelatedCard key={p.id} place={p} />
              ))}
            </div>
          </section>
        )}
      </div>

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
