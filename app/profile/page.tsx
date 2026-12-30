"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Badge {
  id: string;
  name: string;
  landmark: string;
  icon: string;
  xp: number;
}

const BADGES: Badge[] = [
  {
    id: "tua-pek-kong",
    name: "Swan City Explorer",
    landmark: "Tua Pek Kong Temple",
    icon: "🏯",
    xp: 100,
  },
  {
    id: "sibu-swan-statue",
    name: "Swan Legend Keeper",
    landmark: "Sibu Swan Statue",
    icon: "🦢",
    xp: 100,
  },
  {
    id: "sibu-central-market",
    name: "Market Explorer",
    landmark: "Sibu Central Market",
    icon: "🧺",
    xp: 100,
  },
];

export default function ProfilePage() {
  const [completedQuests, setCompletedQuests] = useState<string[]>([]);
  const [userName, setUserName] = useState("Explorer");
  const [userAvatar, setUserAvatar] = useState("");
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState("");

  useEffect(() => {
    const savedQuests: string[] = JSON.parse(
      localStorage.getItem("completedQuests") || "[]"
    );
    const savedName = localStorage.getItem("userName");
    const savedAvatar = localStorage.getItem("userAvatar");

    setCompletedQuests(savedQuests);
    if (savedName) setUserName(savedName);
    if (savedAvatar) setUserAvatar(savedAvatar);
  }, []);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setUserAvatar(reader.result);
        localStorage.setItem("userAvatar", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = tempName.trim();
    if (!cleaned) return;
    setUserName(cleaned);
    localStorage.setItem("userName", cleaned);
    setIsEditingName(false);
  };

  const totalXp = completedQuests.length * 100;
  const maxXp = BADGES.length * 100;
  const progressPercent = Math.round(
    (completedQuests.length / BADGES.length) * 100
  );

  const handleReset = () => {
    localStorage.removeItem("completedQuests");
    setCompletedQuests([]);
  };

  return (
    <main className="min-h-screen w-full max-w-md mx-auto bg-sarawak px-5 py-9 flex flex-col justify-between relative shadow-lg">
      <div className="sarawak-border absolute top-0 left-0 right-0 z-20" />

      <div>
        {/* Header */}
        <header className="text-center mb-6 relative">
          <Link
            href="/map"
            className="absolute left-0 top-0 text-neutral-900 font-bold text-lg hover:opacity-70"
            aria-label="Back to map"
          >
            ←
          </Link>
          <h1 className="text-lg font-extrabold text-black">Explorer Profile</h1>
          <p className="text-xs text-neutral-700">Your Sibu Heritage Journey</p>
        </header>

        {/* User Info & XP Card */}
        <section className="bg-white rounded-2xl p-5 shadow-sm border border-neutral-200 border-t-4 border-t-[#B8433E] mb-6 text-center">
          {/* Editable Profile Picture */}
          <label
            htmlFor="profile-avatar-change"
            className="relative inline-block cursor-pointer group mb-2"
            title="Tap to change photo"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 border-4 border-[#F6C85F] flex items-center justify-center overflow-hidden text-3xl">
              {userAvatar ? (
                <img
                  src={userAvatar}
                  alt={userName}
                  className="w-full h-full object-cover"
                />
              ) : (
                "🧭"
              )}
            </div>
            <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#B8433E] text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
              ✎
            </span>
          </label>
          <input
            id="profile-avatar-change"
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="hidden"
          />

          {/* Editable User Name */}
          {isEditingName ? (
            <form
              onSubmit={handleSaveName}
              className="flex items-center justify-center gap-1.5 mt-1 mb-1"
            >
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                autoFocus
                placeholder="Enter name"
                className="w-36 px-2.5 py-1 rounded-lg border border-neutral-300 text-xs font-bold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#B8433E]"
              />
              <button
                type="submit"
                className="px-2.5 py-1 rounded-lg bg-[#B8433E] text-white text-[11px] font-bold"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsEditingName(false)}
                className="px-2 py-1 rounded-lg bg-neutral-200 text-neutral-700 text-[11px] font-bold"
              >
                ✕
              </button>
            </form>
          ) : (
            <div className="flex items-center justify-center gap-1.5 mt-1">
              <h2 className="text-base font-extrabold text-neutral-900">
                {userName}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setTempName(userName);
                  setIsEditingName(true);
                }}
                aria-label="Edit name"
                className="text-neutral-400 hover:text-[#B8433E] text-xs font-bold transition-colors"
              >
                ✎
              </button>
            </div>
          )}

          <p className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wide mt-2">
            Total Experience
          </p>
          <p className="text-3xl font-extrabold text-[#B8433E] mt-0.5">
            {totalXp} XP
          </p>

          <div className="mt-4">
            <div className="w-full h-2.5 bg-neutral-200 rounded-full overflow-hidden mb-1.5">
              <div
                className="h-full bg-[#B8433E] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-[11px] font-semibold text-neutral-700">
              {completedQuests.length} / {BADGES.length} Sibu Landmarks Completed
              ({totalXp} / {maxXp} XP)
            </p>
          </div>
        </section>

        {/* Badges List */}
        <section>
          <h2 className="text-sm font-extrabold text-neutral-900 mb-3">
            Heritage Badges
          </h2>
          <div className="space-y-3">
            {BADGES.map((badge) => {
              const isUnlocked = completedQuests.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all ${
                    isUnlocked
                      ? "bg-white border-amber-400 shadow-sm"
                      : "bg-white/60 border-neutral-300 opacity-60 grayscale"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
                      isUnlocked ? "bg-amber-100" : "bg-neutral-200"
                    }`}
                  >
                    {badge.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xs font-extrabold text-neutral-900">
                      {badge.name}
                    </h3>
                    <p className="text-[11px] text-neutral-600">
                      {badge.landmark}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      isUnlocked
                        ? "bg-green-100 text-green-700"
                        : "bg-neutral-200 text-neutral-600"
                    }`}
                  >
                    {isUnlocked ? `+${badge.xp} XP` : "Locked"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col gap-2.5 mt-8">
        <Link
          href="/map"
          className="w-full text-center rounded-xl bg-[#B8433E] hover:bg-[#9f3834] text-white font-semibold text-sm py-3.5 shadow-sm transition-colors"
        >
          Back to Sibu Map
        </Link>
        {completedQuests.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="w-full rounded-xl bg-white/80 hover:bg-white border border-neutral-300 text-neutral-600 font-semibold text-xs py-2.5 transition-colors"
          >
            Reset Progress
          </button>
        )}
      </div>
    </main>
  );
}