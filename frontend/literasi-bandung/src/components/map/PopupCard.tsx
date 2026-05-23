import { LiteracyPlace } from "./data";
import Link from "next/link";
import SafeImage from "@/components/ui/SafeImage";

interface PopupCardProps {
  place: LiteracyPlace;
}

/** Popup card rendered inside a Leaflet marker popup. */
export default function PopupCard({ place }: PopupCardProps) {
  return (
    <div className="popup-card">
      {/* Image */}
      <div className="popup-card__image">
        <SafeImage
          src={place.image}
          alt={place.name}
          className="popup-card__img"
        />
        <span className="popup-card__category">{place.category}</span>
      </div>

      {/* Body */}
      <div className="popup-card__body">
        <h3 className="popup-card__name">{place.name}</h3>
        <p className="popup-card__address">📍 {place.address}</p>
        {place.hours && (
          <p className="popup-card__hours">⏰ {place.hours}</p>
        )}
        <p className="popup-card__desc">{place.description}</p>
      </div>

      {/* Footer links */}
      <div className="popup-card__footer">
        <Link href={`/detail/${place.slug}`} className="popup-card__btn popup-card__btn--primary">
          Lihat Detail →
        </Link>
        <Link href={`/peta?active=${place.slug}`} className="popup-card__btn popup-card__btn--ghost">
          📌 Di Peta
        </Link>
      </div>
    </div>
  );
}
