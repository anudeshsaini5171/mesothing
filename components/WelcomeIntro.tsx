"use client";

import { useEffect, useState } from "react";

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
    text: "Browse freely. Create an account whenever you want a more personal experience.",
    image: "https://ekkvzbijfglctowpbtun.supabase.co/storage/v1/object/public/properties/92273a6f-5efd-48f6-ac39-24c4fdfb27ab.jpg",
    project: "JANAKPURI",
  },
];

const STORAGE_KEY = "mesothing-welcome-seen-this-session-v1";

export default function WelcomeIntro() {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Wait for the original cinematic intro to finish before showing onboarding.
    const path = window.location.pathname.replace(/\/$/, "") || "/";
    const isAuthRoute = ["/auth/confirm", "/reset-password", "/login", "/signup", "/forgot-password"].includes(path);
    if (isAuthRoute) {
      setVisible(false);
      setReady(true);
      return;
    }
    let finished = false;
    const showWelcome = () => {
      if (finished) return;
      finished = true;
      window.removeEventListener("meso:intro:done", showWelcome);
      try {
        setVisible(window.sessionStorage.getItem(STORAGE_KEY) !== "yes");
      } catch {
        setVisible(false);
      }
      setReady(true);
    };
    window.addEventListener("meso:intro:done", showWelcome);
    // Fallback in case the cinematic script is unavailable or blocked.
    const fallback = window.setTimeout(showWelcome, 4200);
    return () => {
      window.removeEventListener("meso:intro:done", showWelcome);
      window.clearTimeout(fallback);
    };
  }, []);

  function finish() {
    try { window.sessionStorage.setItem(STORAGE_KEY, "yes"); } catch {}
    window.location.assign("/login");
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
              <img
                key={item.project}
                src={item.image}
                alt={item.project + " township"}
                className={`welcome-photo ${index === step ? "is-active" : ""}`}
                loading={index === 0 ? "eager" : "lazy"}
              />
            ))}
            <div className="welcome-photo-shade" />
            <div className="welcome-photo-caption">
              <span>FEATURED TOWNSHIP</span>
              <strong>{slide.project}</strong>
            </div>
            <div className="welcome-photo-count">{String(step + 1).padStart(2, "0")} <i>/ 03</i></div>
          </div>

          <div className="welcome-copy">
            <p className="welcome-eyebrow">{slide.eyebrow}</p>
            <h1 key={slide.title}>{slide.title}</h1>
            <p className="welcome-description">{slide.text}</p>
            <div className="welcome-progress" aria-label={`Step ${step + 1} of 3`}>
              {slides.map((item, index) => (
                <button
                  key={item.project}
                  type="button"
                  aria-label={`Go to step ${index + 1}`}
                  aria-current={index === step ? "step" : undefined}
                  className={index === step ? "active" : ""}
                  onClick={() => setStep(index)}
                />
              ))}
            </div>
            <div className="welcome-actions">
              {step > 0 && <button type="button" className="welcome-back-button" onClick={() => setStep(step - 1)}>← BACK</button>}
              <button type="button" className="welcome-next" onClick={() => step === 2 ? finish() : setStep(step + 1)}>
                {step === 2 ? "GET STARTED" : "NEXT STEP"} <span>→</span>
              </button>
            </div>
            <p className="welcome-footnote">YOUR SPACE · YOUR EXPERIENCE · YOUR WORLD</p>
          </div>
        </div>
      </div>
    </div>
  );
}
