"use client";

import { useState } from "react";

const properties = [
  { name: "Premium Residential Plot", place: "Tonk Road, Jaipur", price: "₹29,950 / sq. yd.", tag: "JDA Approved", tone: "from-[#c9d8e8] to-[#8faac7]", icon: "⌂" },
  { name: "Modern Township Living", place: "Ajmer Road, Jaipur", price: "Price on request", tag: "RERA Registered", tone: "from-[#d8d5c9] to-[#a9b5a5]", icon: "⌂" },
  { name: "Commercial Opportunity", place: "Jagatpura, Jaipur", price: "Price on request", tag: "Prime Location", tone: "from-[#d8c7b7] to-[#a88d79]", icon: "▥" },
];

export default function UserThemePreview() {
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");
  const bg = dark ? "#071426" : "#f4f7fb";
  const panel = dark ? "rgba(15,35,58,.82)" : "rgba(255,255,255,.78)";
  const ink = dark ? "#f3f6fb" : "#10243d";
  const muted = dark ? "#a8b7ca" : "#64748b";
  const navy = "#102b4e";
  const gold = "#c6a66b";
  const filtered = properties.filter(p => (active === "All" || p.name.toLowerCase().includes(active.toLowerCase())) && (p.name + p.place).toLowerCase().includes(query.toLowerCase()));

  return <div style={{ background: bg, color: ink, minHeight: "100vh", transition: "background .35s,color .35s" }}>
    <div className="mx-auto max-w-7xl px-4 sm:px-7">
      <div className="flex items-center justify-between border-b py-4" style={{ borderColor: dark ? "#263b54" : "#dce5ef" }}>
        <a href="#top" className="flex items-center gap-3 no-underline">
          <div className="grid h-11 w-11 place-items-center rounded-full text-xl font-bold text-white shadow-lg" style={{ background: navy, border: "2px solid " + gold }}>m</div>
          <div><div className="font-serif text-2xl font-bold tracking-wide" style={{ color: dark ? "#e8c98f" : navy }}>meSothing</div><div className="text-[10px] uppercase tracking-[.2em]" style={{ color: muted }}>Your Wealth Creator Anudesh</div></div>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex" style={{ color: muted }}>
          <a href="#properties" className="hover:opacity-70">Properties</a><a href="#journey" className="hover:opacity-70">Why meSothing</a><a href="#tools" className="hover:opacity-70">Investment Tools</a><a href="#contact" className="hover:opacity-70">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setDark(!dark)} className="rounded-full border px-3 py-2 text-xs font-semibold" style={{ borderColor: dark ? "#40536b" : "#d2dce8", color: ink }}>{dark ? "☀ Light" : "☾ Dark"}</button>
          <a href="#contact" className="hidden rounded-full px-4 py-2 text-xs font-bold text-white sm:inline-flex" style={{ background: navy }}>Enquire Now</a>
        </div>
      </div>

      <section id="top" className="relative my-6 overflow-hidden rounded-[2rem] px-6 py-14 shadow-xl sm:px-12 sm:py-20" style={{ background: "radial-gradient(circle at 80% 10%,rgba(198,166,107,.3),transparent 30%),linear-gradient(120deg,#071a31,#12395f 58%,#1c4c70)" }}>
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border opacity-20" style={{ borderColor: gold, boxShadow: "0 0 0 30px rgba(255,255,255,.03),0 0 0 60px rgba(255,255,255,.02)" }} />
        <div className="relative max-w-2xl">
          <div className="mb-5 inline-flex rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[.22em] text-[#e8cf9f]" style={{ borderColor: "rgba(232,207,159,.4)", background: "rgba(255,255,255,.07)" }}>Discover Jaipur Real Estate</div>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-white sm:text-6xl">Find a place to grow your <span style={{ color: "#e5c58d" }}>future.</span></h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">Explore thoughtfully selected plots, townships and commercial opportunities across Jaipur with meSothing.</p>
          <div className="mt-8 flex max-w-xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl sm:flex-row">
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search location or property..." className="min-w-0 flex-1 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none" />
            <a href="#properties" className="rounded-xl px-7 py-3 text-center text-sm font-bold text-white" style={{ background: "#c3a36a" }}>Explore Properties →</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-xs text-blue-100"><span>✦ Curated opportunities</span><span>✦ Clear property information</span><span>✦ Personal guidance</span></div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        {[["01","Explore","Find properties that match your goals."],["02","Understand","Review details and estimate your investment."],["03","Connect","Speak directly with the meSothing team."]].map(([n,t,d])=><div key={n} className="rounded-2xl border p-5 shadow-sm backdrop-blur-xl" style={{ background: panel, borderColor: dark ? "#263b54" : "#e0e8f1" }}><div className="text-xs font-bold tracking-widest" style={{ color: gold }}>{n}</div><div className="mt-2 font-serif text-xl font-semibold">{t}</div><p className="mt-1 text-xs leading-5" style={{ color: muted }}>{d}</p></div>)}
      </section>

      <section id="properties" className="py-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[.25em]" style={{ color: gold }}>Handpicked for you</p><h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">Explore properties</h2><p className="mt-2 text-sm" style={{ color: muted }}>Discover opportunities across Jaipur.</p></div><div className="flex gap-2">{["All","Premium","Modern","Commercial"].map(x=><button key={x} onClick={()=>setActive(x)} className="rounded-full border px-3 py-2 text-xs" style={{ background: active===x ? navy : panel, color: active===x ? "white" : ink, borderColor: active===x ? navy : (dark?"#34485f":"#dce5ef") }}>{x}</button>)}</div></div>
        <div className="grid gap-5 md:grid-cols-3">{filtered.map(p=><article key={p.name} className="overflow-hidden rounded-3xl border shadow-lg transition duration-300 hover:-translate-y-1" style={{ background: panel, borderColor: dark ? "#263b54" : "#e0e8f1" }}><div className={"relative grid h-48 place-items-center bg-gradient-to-br " + p.tone}><div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(135deg,transparent 45%,#fff 46%,transparent 47%)", backgroundSize: "28px 28px" }} /><span className="relative text-6xl text-white drop-shadow">{p.icon}</span><span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-slate-800">{p.tag}</span></div><div className="p-5"><div className="text-xs" style={{ color: muted }}>⌖ {p.place}</div><h3 className="mt-2 font-serif text-xl font-semibold">{p.name}</h3><div className="mt-4 flex items-center justify-between"><span className="text-sm font-bold" style={{ color: gold }}>{p.price}</span><a href="#contact" className="text-xs font-bold" style={{ color: ink }}>View details →</a></div></div></article>)}</div>
        {filtered.length===0 && <p className="rounded-2xl p-8 text-center text-sm" style={{ background: panel, color: muted }}>No matching sample properties. Try another search.</p>}
      </section>

      <section id="journey" className="grid items-center gap-8 rounded-[2rem] p-7 sm:p-10 lg:grid-cols-2" style={{ background: dark ? "#102b49" : "#e8eef5" }}>
        <div><p className="text-[10px] font-bold uppercase tracking-[.25em]" style={{ color: gold }}>A clearer property journey</p><h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">Confidence at every step.</h2><p className="mt-4 text-sm leading-7" style={{ color: muted }}>A clean, easy-to-use experience that helps visitors discover properties, understand important details and connect with the team—without clutter.</p><a href="#contact" className="mt-6 inline-flex rounded-full px-6 py-3 text-sm font-bold text-white" style={{ background: navy }}>Talk to our team →</a></div>
        <div className="grid grid-cols-2 gap-3"><div className="rounded-2xl border p-5 shadow-sm" style={{ background: panel, borderColor: dark?"#34485f":"#fff" }}><div className="text-2xl">⌖</div><b className="mt-3 block text-sm">Location-first</b><p className="mt-1 text-xs" style={{ color: muted }}>Browse by area and property type.</p></div><div className="rounded-2xl border p-5 shadow-sm" style={{ background: panel, borderColor: dark?"#34485f":"#fff" }}><div className="text-2xl">▤</div><b className="mt-3 block text-sm">Useful details</b><p className="mt-1 text-xs" style={{ color: muted }}>Key information presented clearly.</p></div><div className="rounded-2xl border p-5 shadow-sm" style={{ background: panel, borderColor: dark?"#34485f":"#fff" }}><div className="text-2xl">₹</div><b className="mt-3 block text-sm">Smart planning</b><p className="mt-1 text-xs" style={{ color: muted }}>Tools to estimate your investment.</p></div><div className="rounded-2xl border p-5 shadow-sm" style={{ background: panel, borderColor: dark?"#34485f":"#fff" }}><div className="text-2xl">↗</div><b className="mt-3 block text-sm">Direct connection</b><p className="mt-1 text-xs" style={{ color: muted }}>Reach the team with ease.</p></div></div>
      </section>

      <section id="tools" className="grid gap-5 py-14 lg:grid-cols-[1.25fr_.75fr]">
        <div className="rounded-3xl p-7 sm:p-9" style={{ background: "linear-gradient(125deg,#0b2039,#173f65)", color: "white" }}><p className="text-[10px] font-bold uppercase tracking-[.25em]" style={{ color: "#e5c58d" }}>Smart Investment Suite</p><h2 className="mt-3 max-w-xl font-serif text-3xl font-semibold">Plan your next move with clarity.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-blue-100">Estimate purchase cost, booking amount, loan EMI and potential returns in one simple place.</p><a href="/investment-calculator" className="mt-6 inline-flex rounded-full px-5 py-3 text-sm font-bold text-[#102b4e]" style={{ background: "#e5c58d" }}>Open Investment Calculator →</a></div>
        <div className="grid grid-cols-2 gap-3">{[["₹","Total cost"],["⌂","Loan & EMI"],["↗","ROI estimate"],["▤","PDF report"]].map(([i,t])=><div key={t} className="rounded-2xl border p-5 shadow-sm" style={{ background: panel, borderColor: dark?"#263b54":"#e0e8f1" }}><div className="text-2xl" style={{ color: gold }}>{i}</div><div className="mt-2 text-sm font-semibold">{t}</div></div>)}</div>
      </section>

      <section id="contact" className="mb-10 rounded-[2rem] border p-7 text-center shadow-lg sm:p-10" style={{ background: panel, borderColor: dark?"#263b54":"#e0e8f1" }}><p className="text-[10px] font-bold uppercase tracking-[.25em]" style={{ color: gold }}>Let’s get started</p><h2 className="mt-3 font-serif text-3xl font-semibold">Your property journey starts here.</h2><p className="mx-auto mt-3 max-w-xl text-sm" style={{ color: muted }}>Share what you are looking for. The meSothing team will help you take the next step.</p><a href="https://wa.me/919950646443" className="mt-6 inline-flex rounded-full px-7 py-3 text-sm font-bold text-white" style={{ background: "#167a59" }}>WhatsApp meSothing ↗</a></section>
      <footer className="border-t py-7 text-center text-xs" style={{ borderColor: dark?"#263b54":"#dce5ef", color: muted }}>meSothing · Your Wealth Creator Anudesh · Jaipur, Rajasthan</footer>
    </div>
    <div className="fixed bottom-4 right-4 z-20"><a href="https://wa.me/919950646443" className="grid h-12 w-12 place-items-center rounded-full text-xl text-white shadow-xl" style={{ background: "#167a59" }} aria-label="WhatsApp">✆</a></div>
  </div>;
}
