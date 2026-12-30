"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

const VALID_QUIZZES = [
  "tua-pek-kong",
  "sibu-swan-statue",
  "sibu-central-market",
];

export default function ScanPage() {
  const router = useRouter();
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("Point your camera at a landmark QR code");

  useEffect(() => {
    const html5QrCode = new Html5Qrcode("qr-reader");
    scannerRef.current = html5QrCode;

    html5QrCode
      .start(
        { facingMode: "environment" }, // Uses the back camera on phones
        {
          fps: 10,
          qrbox: { width: 220, height: 220 },
        },
        (decodedText) => {
          // Accept either a full URL or just the landmark ID
          const matchedId = VALID_QUIZZES.find((id) =>
            decodedText.includes(id)
          );

          if (matchedId) {
            setStatus("QR Code detected! Opening quest...");
            html5QrCode
              .stop()
              .then(() => {
                router.push(`/quiz/${matchedId}`);
              })
              .catch(() => {
                router.push(`/quiz/${matchedId}`);
              });
          } else {
            setError("Invalid QR code. Please scan an official SarawakQuest QR.");
          }
        },
        () => {
          // Ignore frame-by-frame scan misses
        }
      )
      .catch(() => {
        setError(
          "Camera access blocked or unavailable. Make sure you allowed camera permission (and are using https:// on Vercel)."
        );
      });

    return () => {
      if (html5QrCode.isScanning) {
        html5QrCode.stop().catch(() => {});
      }
    };
  }, [router]);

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
          <h1 className="text-lg font-extrabold text-black">Scan QR Code</h1>
          <p className="text-xs text-neutral-700">{status}</p>
        </header>

        {/* Real Camera Viewfinder */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-neutral-200 border-t-4 border-t-[#B8433E]">
          <div
            id="qr-reader"
            className="w-full overflow-hidden rounded-xl bg-black"
          />

          {error && (
            <p className="text-xs font-semibold text-[#B8433E] text-center mt-3">
              {error}
            </p>
          )}
        </div>
      </div>

      {/* Back Button */}
      <Link
        href="/map"
        className="w-full text-center rounded-xl bg-white hover:bg-neutral-50 border border-neutral-300 text-neutral-900 font-semibold text-sm py-3.5 shadow-sm transition-colors mt-6"
      >
        Back to Sibu Map
      </Link>
    </main>
  );
}