"use client";

import { useEffect, useState } from "react";

type ThemeChoice = "system" | "light" | "dark";

export default function ThemePreview() {
  const [choice, setChoice] = useState<ThemeChoice>("system");
  const [systemDark, setSystemDark] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  const dark = choice === "dark" || (choice === "system" && systemDark);
  const bg = dark ? "#0D1420" : "#F4F7FB";
  const panel = dark ? "rgba(25,36,53,.88)" : "rgba(255,255,255,.88)";
  const text = dark ? "#F4F6FA" : "#17263B";
  const muted = dark ? "#A9B5C5" : "#718096";
  const accent = dark ? "#D2AD68" : "#142B4A";
  const soft = dark ? "rgba(210,173,104,.12)" : "#E5EDF7";
  const border = dark ? "rgba(210,173,104,.22)" : "#DCE5F0";
  const shadow = dark ? "0 16px 42px rgba(0,0,0,.24)" : "0 16px 42px rgba(20,43,74,.07)";
  const card = { background: panel, border: "1px solid " + border, borderRadius: 20, boxShadow: shadow, backdropFilter: "blur(14px)" };

  return (
    <main style={{ minHeight: "100vh", background: bg, color: text, padding: "18px 14px 52px", transition: "all .3s ease", fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <a href="/" style={{ color: accent, textDecoration: "none", fontSize: 12, fontWeight: 650 }}>← Back to meSothing</a>
        <header style={{ ...card, marginTop: 16, padding: "15px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <img src="/new-logo.PNG" alt="meSothing logo" style={{ width: 43, height: 43, borderRadius: 13, objectFit: "cover" }} />
            <div><div style={{ color: accent, fontSize: 23, fontWeight: 800, letterSpacing: "-.8px" }}>meSothing</div><div style={{ color: muted, fontSize: 10, letterSpacing: 1.7 }}>PROPERTY, SIMPLIFIED</div></div>
          </div>
          <span style={{ color: accent, background: soft, borderRadius: 30, padding: "8px 11px", fontSize: 10, fontWeight: 800, letterSpacing: 1 }}>LIVE PREVIEW</span>
        </header>

        <section style={{ ...card, marginTop: 16, padding: 19 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
            <div><div style={{ color: accent, fontSize: 10, fontWeight: 800, letterSpacing: 2 }}>APPEARANCE SETTINGS</div><h1 style={{ fontSize: 23, letterSpacing: "-.7px", margin: "7px 0 4px" }}>Make it yours</h1><p style={{ color: muted, fontSize: 12, margin: 0 }}>Choose how meSothing looks on your device.</p></div>
            <div style={{ background: soft, color: accent, padding: "7px 10px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>● {dark ? "Dark appearance" : "Light appearance"}</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 9, marginTop: 17 }}>
            {(["system", "light", "dark"] as ThemeChoice[]).map((item) => {
              const active = choice === item;
              return <button key={item} onClick={() => setChoice(item)} style={{ border: active ? "2px solid " + accent : "1px solid " + border, borderRadius: 13, padding: "12px 5px", background: active ? soft : "transparent", color: text, cursor: "pointer", fontWeight: 750, transition: "all .2s ease" }}>
                <span style={{ display: "block", fontSize: 19, marginBottom: 4 }}>{item === "system" ? "◐" : item === "light" ? "☀" : "☾"}</span><span style={{ fontSize: 11, textTransform: "capitalize" }}>{item}</span>
              </button>;
            })}
          </div>
          <p style={{ color: muted, fontSize: 10, margin: "11px 0 0" }}>Device: {systemDark ? "Dark" : "Light"} · Showing: {dark ? "Dark" : "Light"}</p>
        </section>

        <section style={{ marginTop: 23 }}>
          <div style={{ color: accent, fontSize: 10, fontWeight: 800, letterSpacing: 2 }}>YOUR WORKSPACE</div>
          <h2 style={{ fontSize: 27, letterSpacing: "-1px", margin: "6px 0 3px" }}>Good morning, Anudesh</h2>
          <p style={{ color: muted, fontSize: 12, margin: 0 }}>Here’s your property overview at a glance.</p>
          <div style={{ ...card, marginTop: 16, padding: 20, background: dark ? "linear-gradient(130deg,#1D2B40,#172131)" : "linear-gradient(130deg,#142B4A,#24476D)", color: "#FFFFFF", border: "none", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", width: 170, height: 170, borderRadius: "50%", border: "1px solid rgba(255,255,255,.12)", right: -55, top: -75 }} />
            <div style={{ color: "#D7E3F1", fontSize: 10, letterSpacing: 1.8, fontWeight: 700 }}>TOTAL PROPERTY PORTFOLIO</div>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-1px", marginTop: 8 }}>₹25,00,000</div>
            <div style={{ color: "#C5D2E1", fontSize: 11, marginTop: 5 }}>Sample portfolio value · Preview data</div>
            <div style={{ display: "flex", gap: 7, marginTop: 17, flexWrap: "wrap" }}><span style={{ background: "rgba(255,255,255,.12)", borderRadius: 9, padding: "7px 10px", fontSize: 10 }}>Portfolio overview</span><span style={{ background: "rgba(255,255,255,.12)", borderRadius: 9, padding: "7px 10px", fontSize: 10 }}>View details ↗</span></div>
          </div>
        </section>

        <section style={{ marginTop: 23 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}><div><div style={{ color: accent, fontSize: 10, fontWeight: 800, letterSpacing: 2 }}>QUICK ACCESS</div><h2 style={{ fontSize: 19, margin: "5px 0 0", letterSpacing: "-.4px" }}>Manage your space</h2></div><span style={{ color: muted, fontSize: 10 }}>4 modules</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 11, marginTop: 13 }}>
            {[["⌂","My Properties","Manage your listings"],["♙","My Clients","Your client directory"],["▤","Documents","Files and agreements"],["↗","Investment","Track your portfolio"]].map(([symbol,label,desc]) => <div key={label} style={{ ...card, padding: 15, transition: "transform .2s ease" }}><div style={{ width: 38, height: 38, display: "grid", placeItems: "center", borderRadius: 12, background: soft, color: accent, fontSize: 21, fontWeight: 700 }}>{symbol}</div><div style={{ marginTop: 12, fontSize: 13, fontWeight: 800 }}>{label}</div><div style={{ color: muted, fontSize: 10, marginTop: 4 }}>{desc}</div></div>)}
          </div>
        </section>
        <p style={{ color: muted, fontSize: 10, textAlign: "center", marginTop: 24 }}>Concept preview only · Your live website and app have not been changed.</p>
      </div>
    </main>
  );
}
