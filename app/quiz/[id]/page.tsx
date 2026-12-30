"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useState } from "react";

interface QuizData {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  story: string[];
  question: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  badgeName: string;
  xpReward: number;
}

const QUIZZES: Record<string, QuizData> = {
  "tua-pek-kong": {
    id: "tua-pek-kong",
    title: "Tua Pek Kong Temple",
    subtitle: "Sibu Heritage Site #1",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoCEzLM4EmGe6PlaaE3BQ3b1m_tEcNn_2YmYf56YhS9A&s=10",
    story: [
      "1. Built in the 1850s, Sibu's oldest Taoist temple.",
      "2. Its iconic 7-story pagoda survived WWII and the Great Sibu Fire.",
    ],
    question:
      "Observation Challenge: Look at the pagoda - how many tiers does it have?",
    options: [
      { id: "A", label: "A) 5 Tiers" },
      { id: "B", label: "B) 7 Tiers" },
      { id: "C", label: "C) 9 Tiers" },
    ],
    correctOptionId: "B",
    badgeName: "Swan City Explorer",
    xpReward: 100,
  },
  "sibu-swan-statue": {
    id: "sibu-swan-statue",
    title: "Sibu Swan Statue",
    subtitle: "Sibu Heritage Site #2",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzCJZmhV5lYcuVh3mQeHGYpGpdXayTH9VGfLpIWc_rog&s=10",
    story: [
      "1. Sibu is famously nicknamed 'Swan City' (Bandar Angsa).",
      "2. One popular legend says the town's Foochow name (Si-u / Sibu) sounds like 'goose/swan' in their dialect, and a flock of swans once helped resolve a famine in the area.",
    ],
    question:
      "Observation Challenge: Look closely at the Swan Statue at the town square—what is the swan doing?",
    options: [
      { id: "A", label: "A) Spreading in the air" },
      { id: "B", label: "B) Swimming in water" },
      { id: "C", label: "C) Holding a fish" },
    ],
    correctOptionId: "A",
    badgeName: "Swan Legend Keeper",
    xpReward: 100,
  },
  "sibu-central-market": {
    id: "sibu-central-market",
    title: "Sibu Central Market",
    subtitle: "Sibu Heritage Site #3",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd_3iZxQ-hSWaRHUQLQKFtfWyYash-4QUGsiqWPcNLCQ&s=10",
    story: [
      "1. Sibu Central Market is Malaysia's largest indoor market with over 1,000 stalls.",
      "2. Local vendors famously sell live poultry neatly wrapped in old newspaper cylinders.",
    ],
    question:
      "Observation Challenge: What is traditionally used by vendors here to wrap live poultry?",
    options: [
      { id: "A", label: "A) Plastic baskets" },
      { id: "B", label: "B) Old newspapers" },
      { id: "C", label: "C) Banana leaves" },
    ],
    correctOptionId: "B",
    badgeName: "Market Explorer",
    xpReward: 100,
  },
};

const TOTAL_QUESTS = Object.keys(QUIZZES).length;

function QuizContent() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "tua-pek-kong";
  const quiz = QUIZZES[id] ?? QUIZZES["tua-pek-kong"];

  const [selected, setSelected] = useState<string>("");
  const [error, setError] = useState("");
  const [resultModal, setResultModal] = useState<"correct" | "wrong" | null>(
    null
  );
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) {
      setError("Please select an answer first.");
      return;
    }
    setError("");

    if (selected === quiz.correctOptionId) {
      const saved: string[] = JSON.parse(
        localStorage.getItem("completedQuests") || "[]"
      );
      if (!saved.includes(quiz.id)) {
        saved.push(quiz.id);
        localStorage.setItem("completedQuests", JSON.stringify(saved));
      }
      setCompletedCount(saved.length);
      setResultModal("correct");
    } else {
      setResultModal("wrong");
    }
  };

  const progressPercent = Math.round((completedCount / TOTAL_QUESTS) * 100);

  return (
    <main className="min-h-screen w-full max-w-md mx-auto bg-sarawak px-5 py-9 flex flex-col justify-between relative shadow-lg">
      <div className="sarawak-border absolute top-0 left-0 right-0 z-20" />

      <div>
        {/* Header */}
        <header className="text-center mb-5 relative">
          <Link
            href="/map"
            className="absolute left-0 top-0 text-neutral-900 font-bold text-lg hover:opacity-70"
            aria-label="Back to map"
          >
            ←
          </Link>
          <h1 className="text-lg font-extrabold text-black">{quiz.title}</h1>
          <p className="text-xs text-neutral-700">{quiz.subtitle}</p>
        </header>

        {/* Story Card */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-neutral-200 border-t-4 border-t-[#B8433E] mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-24 h-20 rounded-xl overflow-hidden border border-neutral-300 shrink-0 shadow-sm bg-neutral-100">
              <img
                src={quiz.image}
                alt={quiz.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-neutral-900">
                {quiz.title}
              </h2>
              <p className="text-[11px] text-neutral-500">Bite-sized Story</p>
            </div>
          </div>

          <div className="space-y-2 text-xs text-neutral-700 leading-relaxed">
            {quiz.story.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </section>

        {/* Observation Challenge */}
        <form onSubmit={handleSubmit} id="quiz-form" className="space-y-3">
          <p className="text-xs font-bold text-neutral-900 leading-relaxed">
            {quiz.question}
          </p>

          <div className="space-y-2.5">
            {quiz.options.map((opt) => {
              const isChecked = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSelected(opt.id);
                    setError("");
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left text-xs font-semibold transition-colors ${
                    isChecked
                      ? "bg-[#FDF3A7] border-neutral-900 ring-1 ring-neutral-900 text-black"
                      : "bg-white/90 border-neutral-400 text-neutral-800 hover:bg-white"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      isChecked
                        ? "bg-green-600 border-green-600 text-white"
                        : "bg-white border-neutral-400"
                    }`}
                  >
                    {isChecked ? "✓" : ""}
                  </span>
                  {opt.label}
                </button>
              );
            })}
          </div>

          {error && (
            <p className="text-xs font-semibold text-[#B8433E] pt-1">{error}</p>
          )}
        </form>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        form="quiz-form"
        className="w-full rounded-xl bg-[#B8433E] hover:bg-[#9f3834] text-white font-semibold text-sm py-3.5 shadow-sm transition-colors mt-8"
      >
        Submit Answer
      </button>

      {/* Correct Answer Pop-out */}
      {resultModal === "correct" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-6 z-50">
          <div className="w-full max-w-xs bg-white rounded-2xl p-6 text-center shadow-2xl border-t-4 border-t-green-500">
            <div className="w-16 h-16 mx-auto rounded-full bg-green-100 border-4 border-green-500 flex items-center justify-center text-3xl mb-3">
              ✅
            </div>
            <h2 className="text-lg font-extrabold text-neutral-900 mb-1">
              Correct!
            </h2>
            <p className="text-xs text-neutral-600 mb-5">
              Awesome observation! You got the right answer.
            </p>
            <button
              type="button"
              onClick={() => {
                setResultModal(null);
                setShowBadgeModal(true);
              }}
              className="w-full rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-xs py-3 transition-colors"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {/* Wrong Answer Pop-out */}
      {resultModal === "wrong" && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-6 z-50">
          <div className="w-full max-w-xs bg-white rounded-2xl p-6 text-center shadow-2xl border-t-4 border-t-[#B8433E]">
            <div className="w-16 h-16 mx-auto rounded-full bg-red-100 border-4 border-[#B8433E] flex items-center justify-center text-3xl mb-3">
              ❌
            </div>
            <h2 className="text-lg font-extrabold text-neutral-900 mb-1">
              Wrong Answer
            </h2>
            <p className="text-xs text-neutral-600 mb-5">
              Not quite right—take another look at the landmark and try again!
            </p>
            <button
              type="button"
              onClick={() => {
                setResultModal(null);
                setSelected("");
              }}
              className="w-full rounded-xl bg-[#B8433E] hover:bg-[#9f3834] text-white font-semibold text-xs py-3 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Badge Unlock Overlay Modal */}
      {showBadgeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-6 z-50">
          <div className="w-full max-w-xs bg-white rounded-2xl p-6 text-center shadow-2xl border-t-4 border-t-[#F6C85F]">
            <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 border-4 border-amber-400 flex items-center justify-center text-4xl mb-4">
              🏅
            </div>

            <h2 className="text-lg font-extrabold text-neutral-900">
              Quest Completed!
            </h2>
            <p className="text-xs font-bold text-[#B8433E] mb-2">
              +{quiz.xpReward} XP Earned
            </p>
            <p className="text-xs text-neutral-600 mb-4">
              Unlocked: <span className="font-bold">{quiz.badgeName}</span>
            </p>

            {/* Real Progress */}
            <div className="mb-5">
              <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden mb-1.5">
                <div
                  className="h-full bg-[#B8433E] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-[11px] font-semibold text-neutral-700">
                {completedCount} / {TOTAL_QUESTS} Sibu Landmarks Completed
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <Link
                href="/map"
                className="w-full rounded-xl bg-[#B8433E] hover:bg-[#9f3834] text-white font-semibold text-xs py-3 transition-colors"
              >
                Back to Sibu Map
              </Link>
              <Link
                href="/profile"
                className="w-full rounded-xl bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-900 font-semibold text-xs py-3 transition-colors"
              >
                Check Profile
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full max-w-md mx-auto bg-sarawak flex items-center justify-center text-xs font-semibold text-neutral-700">
          Loading quest...
        </div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}