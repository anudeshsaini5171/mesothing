"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const slides = [
  {
    eyebrow: "01 · DISCOVER",
    title: "Welcome to meSothing",
    text: "Discover a better way to explore properties, townships and new possibilities.",
    image: "https://ekkvzbijfglctowpbtun.supabase.co/storage/v1/object/public/properties/61296c04-8fee-4358-bba6-2d822a521643.jpg",
    project: "NAVSAAR VALLEY",
  },
  {
    eyebrow: "02 · EXPLORE",
    title: "Find a place to call your own",
    text: "Explore real township photographs, property details and useful investment tools.",
    image: "https://ekkvzbijfglctowpbtun.supabase.co/storage/v1/object/public/properties/bb1c59e7-e131-488c-b653-af8aa7988faa.png",
    project: "VISTARAK AVENUE",
  },
  {
    eyebrow: "03 · GET STARTED",
    title: "Your journey starts here",
    text: "Sign in securely to unlock your personal meSothing experience and dashboard.",
    image: "https://ekkvzbijfglctowpbtun.supabase.co/storage/v1/object/public/properties/92273a6f-5efd-48f6-ac39-24c4fdfb27ab.jpg",
    project: "JANAKPURI",
  },
];


export default function WelcomeIntro() {
  const pathname = usePathname();
  const router = useRouter();
  const initialPath = useRef<string | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const currentPath = (pathname || "/").replace(/\/$/, "") || "/";
    if (currentPath === "/admin" || currentPath.startsWith("/admin/") || currentPath === "/reset-password") {
      setVisible(false);
      setReady(true);
      return;
    }

    // Show once on the initial document launch. A pathname change is in-app navigation.
    // Comparing paths also keeps React Strict Mode's repeated effect from hiding the intro.
    if (initialPath.current === null) {
      initialPath.current = currentPath;
      setVisible(true);
    } else if (initialPath.current !== currentPath) {
      setVisible(false);
    }
    setReady(true);
  }, [pathname]);

  function finish() {
    const next = new URLSearchParams(window.location.search).get("next");
    const safeNext = next && next.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/dashboard";
    router.push("/login?next=" + encodeURIComponent(safeNext));
  }

  if (!ready || !visible) return null;
  const slide = slides[step];

  return (
    <div className="welcome-overlay" role="dialog" aria-modal="true" aria-label="Welcome to meSothing">
      <div className="welcome-backdrop" />
      <div className="welcome-panel">
        <header className="welcome-topbar">
          <span className="welcome-wordmark">meSothing<span>.</span></span>
          <button type="button" className="welcome-skip" onClick={finish}>SKIP INTRO ↗</button>
        </header>
        <div className="welcome-main">
          <div className="welcome-photo-wrap">
            {slides.map((item, index) => (
              <img key={item.project} src={item.image} alt={item.project + " township"} className={`welcome-photo ${index === step ? "is-active" : ""}`} loading={index === 0 ? "eager" : "lazy"} />
            ))}
            <div className="welcome-photo-shade" />
            <div className="welcome-photo-caption"><span>FEATURED TOWNSHIP</span><strong>{slide.project}</strong></div>
            <div className="welcome-photo-count">{String(step + 1).padStart(2, "0")} <i>/ 03</i></div>
          </div>
          <div className="welcome-copy">
            <p className="welcome-eyebrow">{slide.eyebrow}</p>
            <h1 key={slide.title}>{slide.title}</h1>
            <p className="welcome-description">{slide.text}</p>
            <div className="welcome-progress" aria-label={`Step ${step + 1} of 3`}>
              {slides.map((item, index) => (
                <button key={item.project} type="button" aria-label={`Go to step ${index + 1}`} aria-current={index === step ? "step" : undefined} className={index === step ? "active" : ""} onClick={() => setStep(index)} />
              ))}
            </div>
            <div className="welcome-actions">
              {step > 0 && <button type="button" className="welcome-back-button" onClick={() => setStep(step - 1)}>← BACK</button>}
              <button type="button" className="welcome-next" onClick={() => step === 2 ? finish() : setStep(step + 1)}>{step === 2 ? "GET STARTED" : "NEXT STEP"} <span>→</span></button>
            </div>
            <p className="welcome-footnote">YOUR SPACE · YOUR EXPERIENCE · YOUR WORLD</p>
          </div>
        </div>
      </div>
    </div>
  );
}
