"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomePage() {
  const router = useRouter();

  // Step 1: Welcome | Step 2: Login / Sign Up | Step 3: Profile Setup (Name + Photo)
  const [step, setStep] = useState<"welcome" | "auth" | "setup">("welcome");
  const [mode, setMode] = useState<"login" | "signup">("login");

  // Auth form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  // Profile setup state
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [setupError, setSetupError] = useState("");

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setAuthError("Please enter both your email and password.");
      return;
    }
    setAuthError("");
    setStep("setup");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setSetupError("Please enter your name first.");
      return;
    }

    localStorage.setItem("userName", name.trim());
    if (avatar) {
      localStorage.setItem("userAvatar", avatar);
    }
    router.push("/map");
  };

  return (
    <main className="min-h-screen w-full max-w-md mx-auto bg-sarawak px-6 py-10 flex flex-col justify-center relative shadow-lg">
      <div className="sarawak-border absolute top-0 left-0 right-0 z-20" />

      {step === "welcome" ? (
        /* STEP 1: Welcome Screen */
        <div className="flex flex-col items-center text-center py-6">
          <div className="w-24 h-24 mb-5 rounded-full bg-white border-4 border-[#F6C85F] shadow-md flex items-center justify-center text-5xl">
            🧭
          </div>

          <h1 className="text-3xl font-extrabold text-black tracking-tight">
            SarawakQuest
          </h1>
          <p className="text-sm font-medium text-neutral-700 mt-2 max-w-[260px] leading-relaxed">
            Discover Sibu&apos;s heritage landmarks, scan QR codes, solve
            quizzes, and collect badges.
          </p>

          <div className="w-full mt-10 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setStep("auth");
              }}
              className="w-full rounded-xl bg-[#B8433E] hover:bg-[#9f3834] text-white font-semibold text-sm py-3.5 shadow-sm transition-colors"
            >
              Get Started
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("login");
                setStep("auth");
              }}
              className="w-full rounded-xl bg-white/90 hover:bg-white border border-neutral-300 text-neutral-900 font-semibold text-sm py-3.5 transition-colors"
            >
              I already have an account
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-200 border-t-4 border-t-[#B8433E]">
          {step === "auth" ? (
            <>
              {/* STEP 2: Login / Sign Up Screen */}
              <div className="text-center mb-6 relative">
                <button
                  type="button"
                  onClick={() => setStep("welcome")}
                  className="absolute left-0 top-0 text-neutral-500 hover:text-neutral-900 font-bold text-sm"
                  aria-label="Back to welcome"
                >
                  ← Back
                </button>
                <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-amber-100 border-2 border-[#F6C85F] flex items-center justify-center text-2xl">
                  🧭
                </div>
                <h1 className="text-2xl font-extrabold text-black">
                  SarawakQuest
                </h1>
                <p className="text-xs text-neutral-600 mt-1">
                  Explore Sibu&apos;s heritage landmarks &amp; earn badges
                </p>
              </div>

              {/* Log In / Sign Up Switcher */}
              <div className="grid grid-cols-2 bg-neutral-100 p-1 rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setAuthError("");
                  }}
                  className={`py-2 text-xs font-bold rounded-lg transition-colors ${
                    mode === "login"
                      ? "bg-white text-neutral-900 shadow-sm"
                      : "text-neutral-500"
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setAuthError("");
                  }}
                  className={`py-2 text-xs font-bold rounded-lg transition-colors ${
                    mode === "signup"
                      ? "bg-white text-neutral-900 shadow-sm"
                      : "text-neutral-500"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="email-input"
                    className="block text-xs font-bold text-neutral-800 mb-1"
                  >
                    Email
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setAuthError("");
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#B8433E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password-input"
                    className="block text-xs font-bold text-neutral-800 mb-1"
                  >
                    Password
                  </label>
                  <input
                    id="password-input"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setAuthError("");
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#B8433E]"
                  />
                </div>

                {authError && (
                  <p className="text-xs font-semibold text-[#B8433E]">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#B8433E] hover:bg-[#9f3834] text-white font-semibold text-sm py-3.5 shadow-sm transition-colors"
                >
                  {mode === "login" ? "Log In" : "Create Account"}
                </button>
              </form>

              <button
                type="button"
                onClick={() => setStep("setup")}
                className="w-full mt-3 text-center text-xs font-semibold text-neutral-500 hover:text-[#B8433E] transition-colors"
              >
                Continue as Guest →
              </button>
            </>
          ) : (
            <>
              {/* STEP 3: Profile Setup (Name + Photo) */}
              <div className="text-center mb-6 relative">
                <button
                  type="button"
                  onClick={() => setStep("auth")}
                  className="absolute left-0 top-0 text-neutral-500 hover:text-neutral-900 font-bold text-sm"
                  aria-label="Back to login"
                >
                  ← Back
                </button>
                <h1 className="text-2xl font-extrabold text-black">
                  SarawakQuest
                </h1>
                <p className="text-xs text-neutral-600 mt-1">
                  Create your explorer profile to start
                </p>
              </div>

              <form onSubmit={handleStart} className="space-y-5">
                {/* Profile Picture Upload */}
                <div className="flex flex-col items-center gap-2">
                  <label
                    htmlFor="avatar-upload"
                    className="w-24 h-24 rounded-full bg-neutral-100 border-2 border-dashed border-[#B8433E] flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    {avatar ? (
                      <img
                        src={avatar}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-semibold text-neutral-500 text-center px-2">
                        + Add Photo
                      </span>
                    )}
                  </label>
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <p className="text-[11px] text-neutral-500">
                    Tap the circle to upload a picture (optional)
                  </p>
                </div>

                {/* Name Input */}
                <div>
                  <label
                    htmlFor="name-input"
                    className="block text-xs font-bold text-neutral-800 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    placeholder="e.g. Eryn"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSetupError("");
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#B8433E]"
                  />
                  {setupError && (
                    <p className="text-xs font-semibold text-[#B8433E] mt-1.5">
                      {setupError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#B8433E] hover:bg-[#9f3834] text-white font-semibold text-sm py-3.5 shadow-sm transition-colors"
                >
                  Start Exploring
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </main>
  );
}