"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";

// Load Leaflet only in the browser (prevents Next.js SSR error)
const SibuMap = dynamic(() => import("./SibuMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-neutral-200 text-xs text-neutral-600">
      Loading Sibu map...
    </div>
  ),
});

const LANDMARKS = [
  {
    id: "tua-pek-kong",
    name: "Tua Pek Kong Temple",
    distance: "120m away",
    xp: "+100 XP Reward",
    description:
      "Built in the 1850s, Sibu's oldest Taoist temple. Its iconic 7-story pagoda survived WWII and the Great Sibu Fire.",
    lat: 2.2889,
    lng: 111.8251,
  },
  {
    id: "sibu-swan-statue",
    name: "Sibu Swan Statue",
    distance: "350m away",
    xp: "+100 XP Reward",
    description:
      "Sibu is famously nicknamed 'Swan City' (Bandar Angsa). Visit the town square statue to uncover its legend.",
    lat: 2.2862,
    lng: 111.8257,
  },
  {
    id: "sibu-central-market",
    name: "Sibu Central Market",
    distance: "200m away",
    xp: "+100 XP Reward",
    description:
      "Malaysia's largest indoor market with over 1,000 stalls—famous for local delicacies, fresh produce, and iconic poultry wrapped in newspaper.",
    lat: 2.2896,
    lng: 111.8235,
  },
];

export default function MapPage() {
  const [selectedId, setSelectedId] = useState(LANDMARKS[0].id);
  const [completedCount, setCompletedCount] = useState(0);
  const [userAvatar, setUserAvatar] = useState("");
  const [userInitials, setUserInitials] = useState("AT");

  useEffect(() => {
    const saved: string[] = JSON.parse(
      localStorage.getItem("completedQuests") || "[]"
    );
    setCompletedCount(saved.length);

    const savedAvatar = localStorage.getItem("userAvatar");
    if (savedAvatar) setUserAvatar(savedAvatar);

    const savedName = localStorage.getItem("userName");
    if (savedName) {
      const initials = savedName
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
      if (initials) setUserInitials(initials);
    }
  }, []);

  const selected =
    LANDMARKS.find((lm) => lm.id === selectedId) ?? LANDMARKS[0];
  const totalXp = completedCount * 100;
  const maxXp = LANDMARKS.length * 100;
  const progressPercent = Math.round((completedCount / LANDMARKS.length) * 100);

  return (
    <main className="h-screen w-full flex flex-col bg-neutral-100 max-w-md mx-auto shadow-lg relative overflow-hidden">
      <div className="sarawak-border absolute top-0 left-0 right-0 z-20" />

      {/* Top XP & Profile Bar */}
      <header className="bg-white px-4 pt-6 pb-3 border-b border-neutral-200 flex items-center justify-between gap-3 z-10 shrink-0">
        <div className="flex-1">
          <p className="text-xs font-bold text-neutral-900 mb-1.5">
            Level {completedCount + 1}{" "}
            <span className="text-neutral-400">|</span> {totalXp} / {maxXp} XP
          </p>
          <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#B8433E] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        <Link
          href="/profile"
          className="w-9 h-9 rounded-full bg-neutral-300 border border-neutral-400 flex items-center justify-center text-xs font-bold text-neutral-700 hover:opacity-80 transition-opacity shrink-0 overflow-hidden"
          aria-label="Open Profile"
        >
          {userAvatar ? (
            <img
              src={userAvatar}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            userInitials
          )}
        </Link>
      </header>

      {/* Real Interactive Sibu Map — Fills entire remaining grey space */}
      <section className="flex-1 w-full relative">
        <div className="absolute inset-0">
          <SibuMap
            landmarks={LANDMARKS}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
      </section>

      {/* Bottom Landmark Card */}
      <section className="bg-white rounded-t-2xl border-t-4 border-t-[#B8433E] px-5 py-5 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] z-10 shrink-0">
        <div className="flex items-baseline gap-2 mb-1">
          <h2 className="text-base font-extrabold text-neutral-900">
            {selected.name}
          </h2>
          <span className="text-xs text-neutral-400">|</span>
          <span className="text-xs text-neutral-500">{selected.distance}</span>
        </div>

        <p className="text-xs font-bold text-[#B8433E] mb-2">{selected.xp}</p>
        <p className="text-xs text-neutral-600 leading-relaxed mb-4">
          {selected.description}
        </p>

        <Link
          href={`/scan?landmark=${selected.id}`}
          className="w-full rounded-xl bg-[#B8433E] hover:bg-[#9f3834] text-white font-semibold text-sm py-3 shadow-sm transition-colors flex items-center justify-center"
        >
          Scan QR at Landmark
        </Link>
      </section>
    </main>
  );
}