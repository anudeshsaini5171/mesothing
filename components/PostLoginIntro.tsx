"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";

export default function PostLoginIntro() {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function continueToDashboard() {
    if (timer.current) clearTimeout(timer.current);
    router.replace("/dashboard");
    router.refresh();
  }

  return (
    <main className="min-h-screen grid place-items-center bg-[#0d1b2e] px-6 text-center text-[#f7efe0]">
      <Script
        src="/mesothing-intro.js"
        strategy="afterInteractive"
        onReady={() => {
          if (!timer.current) timer.current = setTimeout(continueToDashboard, 3650);
        }}
      />
      <div>
        <p className="font-serif text-4xl">meSothing</p>
        <p className="mt-3 text-sm tracking-[.18em] text-[#e0cba8]">Your Wealth Creator Anudesh</p>
        <p className="mt-8 text-xs text-white/60">Preparing your personal space…</p>
      </div>
    </main>
  );
}
