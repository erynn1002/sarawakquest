import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-sarawak px-6 py-10 relative">
      <div className="sarawak-border absolute top-0 left-0 right-0 z-20" />

      <div className="w-full max-w-sm flex flex-col items-center text-center">
        <p className="text-lg font-extrabold text-black tracking-tight mb-2">
          SarawakQuest
        </p>

        <h1 className="text-3xl font-extrabold text-black leading-tight mb-3">
          Discover Sibu&apos;s
          <br />
          Hidden Heritage
        </h1>

        <p className="text-xs text-neutral-700 leading-relaxed mb-8 max-w-[260px]">
          Explore landmarks, scan plaques, solve observation challenges, and
          unlock Sarawak heritage badges.
        </p>

        <div className="w-full flex flex-col gap-3">
          <Link
            href="/map"
            className="w-full rounded-xl bg-[#B8433E] hover:bg-[#9f3834] text-white font-semibold text-sm py-3.5 shadow-sm transition-colors flex items-center justify-center"
          >
            Start Exploring as Guest →
          </Link>

          <Link
            href="/login"
            className="w-full rounded-xl bg-white hover:bg-neutral-50 text-neutral-900 font-semibold text-sm py-3.5 border border-neutral-400 shadow-sm transition-colors flex items-center justify-center"
          >
            Sign In
          </Link>
        </div>
      </div>
    </main>
  );
}