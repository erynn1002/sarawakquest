"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";

export interface Landmark {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

interface SibuMapProps {
  landmarks: Landmark[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function SibuMap({
  landmarks,
  selectedId,
  onSelect,
}: SibuMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Center the map on Sibu town center
    const map = L.map(containerRef.current, {
      center: [2.2875, 111.8255],
      zoom: 16,
      zoomControl: false,
    });

    // Load real OpenStreetMap street tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Add/update landmark pins whenever selection changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const markers: L.Marker[] = [];

    landmarks.forEach((lm) => {
      const isSelected = lm.id === selectedId;
      const label = lm.name.replace(" Temple", "").replace(" Statue", "");

      const icon = L.divIcon({
        className: "",
        iconSize: [0, 0], // Prevents Leaflet's tiny 12x12px default box
        iconAnchor: [0, 0],
        html: `<div style="
          display: inline-flex;
          align-items: center;
          gap: 4px;
          width: max-content;
          background: #B8433E;
          color: #ffffff;
          padding: 6px 12px;
          border-radius: 9999px;
          font-size: 12px;
          font-weight: 700;
          white-space: nowrap;
          box-shadow: 0 2px 8px rgba(0,0,0,0.25);
          border: 2px solid ${isSelected ? "#FDF3A7" : "#ffffff"};
          transform: translate(-50%, -50%) scale(${isSelected ? "1.08" : "1"});
          transition: transform 0.15s ease;
          cursor: pointer;
        ">📍 ${label}</div>`,
      });

      const marker = L.marker([lm.lat, lm.lng], { icon })
        .addTo(map)
        .on("click", () => onSelect(lm.id));

      markers.push(marker);
    });

    return () => {
      markers.forEach((m) => m.remove());
    };
  }, [landmarks, selectedId, onSelect]);

  return <div ref={containerRef} className="w-full h-full min-h-[380px] z-0" />;
}