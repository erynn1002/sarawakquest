"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

function ScannerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const landmarkId = searchParams.get("landmark") || "tua-pek-kong";

  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [showManual, setShowManual] = useState(false);
  const [manualCode, setManualCode] = useState("");

  useEffect(() => {
    let stream: MediaStream | null = null;

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setCameraActive(true);
        }
      } catch {
        setCameraError(
          "Camera preview unavailable. Use 'Enter Code Manually' to continue."
        );
      }
    }

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleProceed = () => {
    router.push(`/quiz/${landmarkId}`);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCode.trim()) return;
    handleProceed();
  };

  return (
    <main className="min-h-screen w-full max-w-md mx-auto bg-sarawak-dark text-white flex flex-col justify-between relative overflow-hidden shadow-lg">
      <div className="sarawak-border absolute top-0 left-0 right-0 z-20" />

      {/* Top Header */}
      <header className="px-5 pt-7 pb-4 flex items-center justify-between bg-[#1B2430]/90 z-10">
        <Link
          href="/map"
          className="text-xl font-bold text-white hover:opacity-75"
          aria-label="Back to map"
        >
          &lt;
        </Link>
        <h1 className="text-sm font-semibold tracking-wide">
          Scan Landmark Plaque
        </h1>
        <Link
          href="/map"
          className="text-lg font-bold text-white hover:opacity-75"
          aria-label="Close scanner"
        >
          ✕
        </Link>
      </header>

      {/* Camera / Scanner Area */}
      <section className="flex-1 flex flex-col items-center justify-center relative px-6 py-8">
        {/* Live Camera Feed (behind the frame) */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`absolute inset-0 w-full h-full object-cover ${
            cameraActive ? "opacity-45" : "opacity-0"
          }`}
        />

        {/* Yellow Corner QR Frame */}
        <button
          type="button"
          onClick={handleProceed}
          className="relative w-52 h-52 flex items-center justify-center z-10 group cursor-pointer"
          title="Tap to simulate a successful QR scan"
        >
          <span className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-[#F6C85F] rounded-tl-xl" />
          <span className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-[#F6C85F] rounded-tr-xl" />
          <span className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-[#F6C85F] rounded-bl-xl" />
          <span className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-[#F6C85F] rounded-br-xl" />

          <div className="w-24 h-24 rounded-lg border-2 border-dashed border-white/40 flex items-center justify-center text-xs text-white/70 group-hover:scale-105 transition-transform">
            Tap to Scan
          </div>
        </button>

        <p className="text-xs text-neutral-300 text-center mt-6 z-10 max-w-[200px] leading-relaxed">
          Align SarawakQuest QR Code inside the frame
        </p>

        {cameraError && (
          <p className="text-[11px] text-[#F6C85F] text-center mt-3 z-10 max-w-[240px]">
            {cameraError}
          </p>
        )}
      </section>

      {/* Bottom Controls */}
      <footer className="px-6 pb-10 pt-4 flex flex-col items-center gap-4 z-10">
        <button
          type="button"
          onClick={() => alert("Flashlight is only supported on mobile devices.")}
          className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-lg transition-colors"
          aria-label="Toggle flashlight"
        >
          🔦
        </button>

        {!showManual ? (
          <button
            type="button"
            onClick={() => setShowManual(true)}
            className="px-6 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/30 text-xs font-semibold text-white transition-colors"
          >
            Enter Code Manually
          </button>
        ) : (
          <form
            onSubmit={handleManualSubmit}
            className="w-full flex items-center gap-2"
          >
            <input
              type="text"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder="e.g. TPK-001"
              autoFocus
              className="flex-1 rounded-lg bg-white text-neutral-900 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#F6C85F]"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#B8433E] hover:bg-[#9f3834] text-white text-xs font-semibold px-4 py-2 transition-colors"
            >
              Go
            </button>
          </form>
        )}
      </footer>
    </main>
  );
}

export default function ScanPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full max-w-md mx-auto bg-sarawak-dark text-white flex items-center justify-center text-xs">
          Loading scanner...
        </div>
      }
    >
      <ScannerContent />
    </Suspense>
  );
}