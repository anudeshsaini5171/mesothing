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
  const bg = dark ? "#10131b" : "#f5f6f8";
  const panel = dark ? "#1b2230" : "#ffffff";
  const text = dark ? "#f4f1e9" : "#20242c";
  const muted = dark ? "#aab2c0" : "#687080";
  const accent = dark ? "#c9a35b" : "#17365d";
  const border = dark ? "rgba(214,174,94,.28)" : "#d9e1ec";

  return (
    <main style={{ minHeight: "100vh", background: bg, color: text, padding: "24px 16px 56px", transition: "background .25s,color .25s" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <a href="/" style={{ color: accent, textDecoration: "none", fontSize: 13 }}>← Back to meSothing</a>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, margin: "24px 0 30px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src="/new-logo.PNG" alt="meSothing logo" style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }} />
            <span style={{ color: "#c9a35b", fontFamily: "Georgia,serif", fontSize: 27, fontWeight: 700 }}>meSothing</span>
          </div>
          <span style={{ color: muted, fontSize: 12, border: "1px solid " + border, borderRadius: 30, padding: "7px 10px" }}>THEME PREVIEW</span>
        </header>

        <section style={{ border: "1px solid " + border, background: panel, borderRadius: 20, padding: 22, boxShadow: dark ? "0 18px 50px #0005" : "0 18px 50px #1d27300d" }}>
          <p style={{ color: "#c9a35b", letterSpacing: 2, fontSize: 11, fontWeight: 700 }}>DISPLAY APPEARANCE</p>
          <h1 style={{ fontSize: 28, lineHeight: 1.2, margin: "9px 0" }}>Choose your theme</h1>
          <p style={{ color: muted, margin: "0 0 20px", fontSize: 14 }}>System mode follows your mobile phone setting automatically.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 9 }}>
            {(["system", "light", "dark"] as ThemeChoice[]).map((item) => {
              const active = choice === item;
              return <button key={item} onClick={() => setChoice(item)} style={{ border: active ? "2px solid " + accent : "1px solid " + border, borderRadius: 13, padding: "13px 6px", background: active ? (dark ? "#303044" : "#eaf0f8") : bg, color: text, cursor: "pointer", fontWeight: 650 }}>
                <span style={{ display: "block", fontSize: 20, marginBottom: 5 }}>{item === "system" ? "◐" : item === "light" ? "☀" : "☾"}</span>
                <span style={{ fontSize: 12, textTransform: "capitalize" }}>{item}</span>
              </button>;
            })}
          </div>
          <p style={{ color: muted, fontSize: 12, margin: "13px 0 0" }}>Phone setting: {systemDark ? "Dark mode" : "Light mode"} · Preview shown: {dark ? "Dark" : "Light"}</p>
        </section>

        <section style={{ marginTop: 18, border: "1px solid " + border, background: panel, borderRadius: 20, padding: 22 }}>
          <p style={{ color: "#c9a35b", fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>YOUR PROPERTY SPACE</p>
          <h2 style={{ fontSize: 25, margin: "8px 0 4px" }}>Welcome back!</h2>
          <p style={{ color: muted, fontSize: 14, marginTop: 0 }}>Your meSothing dashboard preview</p>
          <div style={{ marginTop: 18, padding: 18, borderRadius: 15, background: dark ? "linear-gradient(130deg,#303344,#1c2632)" : "linear-gradient(130deg,#eaf0f8,#f1f3f6)", border: "1px solid " + border }}>
            <p style={{ color: muted, fontSize: 12, margin: 0 }}>PROPERTY PORTFOLIO</p>
            <div style={{ fontSize: 27, fontWeight: 750, marginTop: 5 }}>₹25,00,000</div>
            <p style={{ color: muted, fontSize: 12, margin: "5px 0 0" }}>A sample value for theme preview</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 12, marginTop: 13 }}>
            {[["⌂","My Properties"],["♙","My Clients"],["▤","Documents"],["↗","Investment"]].map(([symbol,label]) => <div key={label} style={{ padding: 16, borderRadius: 14, background: bg, border: "1px solid " + border }}><div style={{ color: "#c9a35b", fontSize: 22 }}>{symbol}</div><div style={{ marginTop: 7, fontSize: 13, fontWeight: 650 }}>{label}</div></div>)}
          </div>
        </section>
        <p style={{ color: muted, fontSize: 11, textAlign: "center", marginTop: 20 }}>Separate preview only. Your live website and app have not been changed.</p>
      </div>
    </main>
  );
}
