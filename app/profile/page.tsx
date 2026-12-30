"use client";

import Link from "next/link";

const BADGES = [
  {
    id: "swan-city",
    name: "Swan City Explorer",
    icon: "🦢",
    color: "bg-amber-100 border-amber-400",
    unlocked: true,
  },
  {
    id: "heritage-seeker",
    name: "Heritage Seeker",
    icon: "🏅",
    color: "bg-orange-100 border-orange-400",
    unlocked: true,
  },
  {
    id: "pagoda-master",
    name: "Pagoda Master",
    icon: "🏯",
    color: "bg-red-100 border-[#B8433E]",
    unlocked: false,
  },
  {
    id: "market-explorer",
    name: "Market Explorer",
    icon: "🧺",
    color: "bg-yellow-100 border-yellow-500",
    unlocked: false,
  },
];

export default function ProfilePage() {
  return (
    <main className="min-h-screen w-full max-w-md mx-auto bg-sarawak px-6 py-9 flex flex-col relative shadow-lg">
      <div className="sarawak-border absolute top-0 left-0 right-0 z-20" />

      {/* Close Button back to Sibu Map */}
      <div className="flex justify-end mb-2">
        <Link
          href="/map"
          className="w-8 h-8 rounded-lg bg-white/70 hover:bg-white border border-neutral-300 flex items-center justify-center text-sm font-bold text-neutral-800 transition-colors"
          aria-label="Back to map"
        >
          ✕
        </Link>
      </div>

      {/* Avatar & Name */}
      <section className="flex flex-col items-center text-center mb-5">
        <div className="w-24 h-24 rounded-full bg-white border-4 border-white shadow-md flex items-center justify-center text-5xl mb-3">
          👩🏻
        </div>
        <h1 className="text-xl font-extrabold text-black">Alice Tan</h1>
        <p className="text-xs font-medium text-neutral-700">
          Level 2 <span className="text-neutral-400">|</span> Heritage Seeker
        </p>
      </section>

      {/* XP Progress Bar */}
      <section className="mb-5">
        <p className="text-center text-xs font-bold text-neutral-900 mb-1.5">
          350 / 500 XP
        </p>
        <div className="w-full h-2.5 bg-white/80 rounded-full overflow-hidden border border-neutral-300">
          <div className="h-full w-[70%] bg-[#B8433E] rounded-full" />
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-3 gap-3 mb-7">
        <div className="bg-white rounded-xl py-3 px-2 text-center shadow-sm border border-neutral-200 border-t-4 border-t-[#B8433E]">
          <p className="text-lg font-extrabold text-black leading-tight">350</p>
          <p className="text-[11px] font-medium text-neutral-500">XP</p>
        </div>
        <div className="bg-white rounded-xl py-3 px-2 text-center shadow-sm border border-neutral-200 border-t-4 border-t-[#B8433E]">
          <p className="text-lg font-extrabold text-black leading-tight">3</p>
          <p className="text-[11px] font-medium text-neutral-500">Quests</p>
        </div>
        <div className="bg-white rounded-xl py-3 px-2 text-center shadow-sm border border-neutral-200 border-t-4 border-t-[#B8433E]">
          <p className="text-lg font-extrabold text-black leading-tight">2</p>
          <p className="text-[11px] font-medium text-neutral-500">Badges</p>
        </div>
      </section>

      {/* Badges Grid */}
      <section>
        <h2 className="text-sm font-extrabold text-black mb-3">Badges</h2>
        <div className="grid grid-cols-2 gap-3.5">
          {BADGES.map((badge) => (
            <div
              key={badge.id}
              className={`bg-white rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-sm border border-neutral-200 ${
                badge.unlocked ? "" : "opacity-50 grayscale"
              }`}
            >
              <div
                className={`w-16 h-16 rounded-full border-4 flex items-center justify-center text-3xl mb-2.5 ${badge.color}`}
              >
                {badge.icon}
              </div>
              <p className="text-xs font-bold text-neutral-900 leading-snug">
                {badge.name}
              </p>
              <p className="text-[10px] text-neutral-500 mt-0.5">
                {badge.unlocked ? "Unlocked" : "Locked"}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}