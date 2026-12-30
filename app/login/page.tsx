"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/map");
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-sarawak px-6 py-10 relative">
      <div className="sarawak-border absolute top-0 left-0 right-0 z-20" />

      <div className="w-full max-w-sm flex flex-col">
        {/* Back Arrow */}
        <Link
          href="/"
          className="text-neutral-900 text-xl font-bold mb-6 w-fit hover:opacity-70"
          aria-label="Back to landing screen"
        >
          ←
        </Link>

        {/* Brand & Heading */}
        <div className="text-center mb-8">
          <p className="text-lg font-extrabold text-black tracking-tight mb-2">
            SarawakQuest
          </p>
          <h1 className="text-2xl font-extrabold text-black leading-tight mb-2">
            Welcome Back,
            <br />
            Explorer!
          </h1>
          <p className="text-xs text-neutral-700 leading-relaxed">
            Sign in to save your XP, badges, and Sibu
            <br />
            Quest progress.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-neutral-800 mb-1"
            >
              Email or Username
            </label>
            <input
              id="email"
              type="text"
              placeholder="explorer@sarawakquest.com"
              required
              className="w-full rounded-lg bg-white border border-neutral-400 px-3 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#B8433E]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-neutral-800 mb-1"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                required
                className="w-full rounded-lg bg-white border border-neutral-400 px-3 py-2.5 pr-10 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#B8433E]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-500 hover:text-neutral-800"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <div className="text-right mt-1">
              <button
                type="button"
                className="text-xs font-medium text-[#B8433E] hover:underline"
              >
                Forgot password?
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#B8433E] hover:bg-[#9f3834] text-white font-semibold text-sm py-3 shadow-sm transition-colors mt-1"
          >
            Log In
          </button>
        </form>

        {/* Divider */}
        <div className="text-center text-xs text-neutral-600 my-3">or</div>

        {/* Google Button */}
        <button
          type="button"
          onClick={() => router.push("/map")}
          className="w-full rounded-lg bg-white hover:bg-neutral-50 text-neutral-900 font-semibold text-sm py-2.5 border border-neutral-400 shadow-sm transition-colors flex items-center justify-center gap-2"
        >
          <span className="font-bold text-base">G</span>
          Continue with Google
        </button>

        {/* Footer */}
        <p className="text-center text-xs text-neutral-700 mt-6">
          Don&apos;t have an account?{" "}
          <span className="font-semibold text-[#B8433E] cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>
      </div>
    </main>
  );
}