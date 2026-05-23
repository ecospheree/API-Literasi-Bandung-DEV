"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import type { LiteracyPlace } from "@/types";
import PopupCard from "./PopupCard";

// ===============================
// CUSTOM MARKER ICON
// ===============================
const markerIcon = L.divIcon({
  className: "literacy-marker",
  html: `<div class="literacy-marker__dot"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
  popupAnchor: [0, -14],
});

const activeMarkerIcon = L.divIcon({
  className: "literacy-marker literacy-marker--active",
  html: `<div class="literacy-marker__dot"></div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -16],
});

// ===============================
// FIX MAP SIZE ON MOUNT
// ===============================
function FixMap() {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => map.invalidateSize(), 300);
    return () => clearTimeout(timer);
  }, [map]);

  return null;
}

// ===============================
// FLY TO ACTIVE PLACE
// ===============================
function FlyTo({ place }: { place: LiteracyPlace | null }) {
  const map = useMap();

  useEffect(() => {
    if (place) {
      map.flyTo([place.lat, place.lng], 16, { duration: 1.2, easeLinearity: 0.25 });
    }
  }, [place, map]);

  return null;
}

// ===============================
// MAP VIEW
// ===============================
interface MapViewProps {
  places: LiteracyPlace[];
}

/** Interactive Leaflet map displaying literacy places passed as props. */
export default function MapView({ places }: MapViewProps) {
  const searchParams = useSearchParams();
  const activeSlug   = searchParams.get("active");

  const active: LiteracyPlace | null = activeSlug
    ? (places.find((p) => p.slug === activeSlug) ?? null)
    : null;

  return (
    <MapContainer
      key="literasi-map"
      center={[-6.905977, 107.613144]}
      zoom={13}
      className="leaflet-map"
      style={{ height: "100%", width: "100%" }}
      zoomControl={false}
    >
      <FixMap />
      <FlyTo place={active} />

      {/* CartoDB Positron — clean, professional tile layer */}
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        subdomains="abcd"
      />

      {places.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng] as L.LatLngTuple}
          icon={active?.slug === p.slug ? activeMarkerIcon : markerIcon}
        >
          <Popup
            maxWidth={300}
            minWidth={260}
            className="literasi-popup"
          >
            <PopupCard place={p} />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
