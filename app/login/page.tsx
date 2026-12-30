"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState<string>("");
  const [error, setError] = useState("");

  // Convert uploaded image to Base64 string so localStorage can save it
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
      setError("Please enter your name first.");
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

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-200 border-t-4 border-t-[#B8433E]">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-extrabold text-black">SarawakQuest</h1>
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
                setError("");
              }}
              className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#B8433E]"
            />
            {error && (
              <p className="text-xs font-semibold text-[#B8433E] mt-1.5">
                {error}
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
      </div>
    </main>
  );
}