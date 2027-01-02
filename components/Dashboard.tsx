"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserAuthClient } from "@/lib/data";
import ThemeSelector from "@/components/ThemeSelector";
import BuyerWorkspace from "@/components/BuyerWorkspace";

export default function Dashboard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    const auth = getBrowserAuthClient();
    if (!auth) { router.replace("/login"); return; }
    auth.auth.getUser().then(({ data, error }) => {
      if (!alive) return;
      if (error || !data.user) { router.replace("/login"); return; }
      setEmail(data.user.email || "");
      setLoading(false);
    });
    const { data: { subscription } } = auth.auth.onAuthStateChange((_event, session) => {
      if (!session) router.replace("/login");
      else if (alive) { setEmail(session.user.email || ""); setLoading(false); }
    });
    return () => { alive = false; subscription.unsubscribe(); };
  }, [router]);

  async function signOut() {
    const auth = getBrowserAuthClient();
    if (auth) await auth.auth.signOut();
    router.replace("/");
    router.refresh();
  }

  const displayName = email ? email.split("@")[0].replace(/[._-]+/g, " ").replace(/\\b\\w/g, c => c.toUpperCase()).trim() : "Member";
  if (loading) return <main className="dashboard-loading">Opening your personal space…</main>;

  return (
    <main className="dashboard-shell">
      <div className="dashboard-glow dashboard-glow-a" />
      <div className="dashboard-glow dashboard-glow-b" />
      <div className="dashboard-wrap">
        <header className="dashboard-nav">
          <Link href="/" className="dashboard-brand">meSothing<span>.</span></Link>
          <div className="dashboard-nav-actions">
            <span className="dashboard-secure"><i /> SECURE PERSONAL SPACE</span>
            <ThemeSelector compact />
            <div className="dashboard-profile-wrap">
              <button className="dashboard-avatar" onClick={() => setMenuOpen(v => !v)} aria-label="Open account menu" aria-haspopup="menu" aria-expanded={menuOpen}>{displayName.slice(0,1).toUpperCase()}</button>
              {menuOpen && <div className="dashboard-menu" role="menu"><span>{email}</span><Link role="menuitem" href="/account">Profile &amp; Settings</Link></div>}
            </div>
          </div>
        </header>

        <section className="dashboard-hero">
          <div>
            <p className="dashboard-eyebrow">YOUR MESOTHING SPACE</p>
            <h1>Welcome back, <em>{displayName.split(" ")[0]}.</em></h1>
            <p className="dashboard-email">{email}</p>
            <p className="dashboard-intro">Your property journey, plans and helpful tools—all in one place.</p>
          </div>
          <button className="dashboard-signout" onClick={signOut}>Sign Out <span>↗</span></button>
        </section>

        <BuyerWorkspace />

        <section className="dashboard-section-head">
          <div><p className="dashboard-eyebrow">YOUR QUICK ACCESS</p><h2>Make your next move.</h2></div>
          <span className="dashboard-section-note">PERSONAL • SIMPLE • SECURE</span>
        </section>

        <section className="dashboard-grid">
          <Link href="/properties" className="dashboard-card dashboard-card-featured">
            <span className="dashboard-card-icon">⌂</span><span className="dashboard-card-index">01 / DISCOVER</span>
            <strong>Explore Properties</strong><p>Discover available properties and find a place that fits your plans.</p><b>Explore listings <i>↗</i></b>
          </Link>
          <Link href="/investment-calculator" className="dashboard-card">
            <span className="dashboard-card-icon">◈</span><span className="dashboard-card-index">02 / PLAN</span>
            <strong>Investment Calculator</strong><p>Estimate costs and explore your property investment numbers.</p><b>Open calculator <i>↗</i></b>
          </Link>
          <Link href="/contact" className="dashboard-card">
            <span className="dashboard-card-icon">✳</span><span className="dashboard-card-index">03 / CONNECT</span>
            <strong>Contact meSothing</strong><p>Have a question or want help with a property? Get in touch.</p><b>Contact us <i>↗</i></b>
          </Link>
          <Link href="/" className="dashboard-card">
            <span className="dashboard-card-icon">⌘</span><span className="dashboard-card-index">04 / EXPLORE</span>
            <strong>Discover meSothing</strong><p>Return to the main experience and explore more useful resources.</p><b>Visit homepage <i>↗</i></b>
          </Link>
        </section>

        <footer className="dashboard-footer"><span>meSothing<span className="dashboard-dot">.</span></span><p>Secure • Simple • Personal</p><Link href="/">Back to website</Link></footer>
      </div>
    </main>
  );
}
