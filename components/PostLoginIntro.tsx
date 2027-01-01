"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";

function getNextPath() {
  if (typeof window === "undefined") return "/dashboard";
  const value = new URLSearchParams(window.location.search).get("next");
  return value && value.startsWith("/") && !value.startsWith("//") && !value.includes("\\") ? value : "/dashboard";
}

export default function PostLoginIntro() {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function continueToDestination() {
    if (timer.current) clearTimeout(timer.current);
    router.replace(getNextPath());
    router.refresh();
  }

  return (
    <main className="min-h-screen grid place-items-center bg-[#0d1b2e] px-6 text-center text-[#f7efe0]">
      <Script
        src="/mesothing-intro.js"
        data-bg="/images/township.PNG"
        strategy="afterInteractive"
        onReady={() => {
          if (!timer.current) timer.current = setTimeout(continueToDestination, 3650);
        }}
      />
      <div>
        <p className="font-serif text-4xl">meSothing</p>
        <p className="mt-3 text-sm tracking-[.18em] text-[#e0cba8]">Your Wealth Creator Anudesh</p>
        <p className="mt-8 text-xs text-white/60">Preparing your personal space…</p>
        <button type="button" onClick={continueToDestination} className="mt-6 text-xs text-[#e0cba8] underline">Continue now</button>
      </div>
    </main>
  );
}
