"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserAuthClient, getProperties, Property, inr, unit } from "@/lib/data";
import { MemberData, readMemberData, saveMemberSearch, writeMemberData } from "@/lib/member-data";
import ThemeSelector from "@/components/ThemeSelector";

export default function Dashboard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [properties, setProperties] = useState<Property[]>([]);
  const [member, setMember] = useState<MemberData>({ favourites: [], recent: [], searches: [] });
  const [searchLabel, setSearchLabel] = useState("");
  const [searchHref, setSearchHref] = useState("/properties");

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
    getProperties().then(items => { if (alive) setProperties(items); }).catch(() => {});
    const refresh = () => setMember(readMemberData());
    refresh();
    window.addEventListener("mesothing-member-data", refresh);
    window.addEventListener("storage", refresh);
    return () => { alive = false; subscription.unsubscribe(); window.removeEventListener("mesothing-member-data", refresh); window.removeEventListener("storage", refresh); };
  }, [router]);

  async function signOut() {
    const auth = getBrowserAuthClient();
    if (auth) await auth.auth.signOut();
    router.replace("/");
    router.refresh();
  }

  const byId = useMemo(() => new Map(properties.map(p => [p.id, p])), [properties]);
  const favourites = member.favourites.map(id => byId.get(id)).filter((p): p is Property => Boolean(p));
  const recent = member.recent.map(id => byId.get(id)).filter((p): p is Property => Boolean(p));
  const displayName = email ? email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase()).trim() : "Member";

  function saveSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!searchLabel.trim()) return;
    saveMemberSearch(searchLabel.trim(), searchHref);
    setMember(readMemberData());
    setSearchLabel("");
  }

  if (loading) return <main className="dashboard-loading">Opening your personal space…</main>;

  const PropertyRows = ({ items, empty }: { items: Property[]; empty: string }) => items.length ? <div className="dashboard-property-list">{items.map(p => <Link href={`/property/${p.id}`} className="dashboard-property-row" key={p.id}><span className="dashboard-property-thumb">{p.images[0] ? <img src={p.images[0]} alt="" /> : "⌂"}</span><span className="dashboard-property-info"><strong>{p.title}</strong><small>{p.location}</small><small>{inr(p.price)} · {p.area} {unit(p.type)}</small></span><span className="dashboard-row-arrow">↗</span></Link>)}</div> : <p className="dashboard-empty">{empty}</p>;

  return (
    <main className="dashboard-shell">
      <div className="dashboard-glow dashboard-glow-a" /><div className="dashboard-glow dashboard-glow-b" />
      <div className="dashboard-wrap">
        <header className="dashboard-nav">
          <Link href="/" className="dashboard-brand">meSothing<span>.</span></Link>
          <div className="dashboard-nav-actions"><span className="dashboard-secure"><i /> SECURE PERSONAL SPACE</span><ThemeSelector compact />
            <div className="dashboard-profile-wrap"><button className="dashboard-avatar" onClick={() => setMenuOpen(v => !v)} aria-label="Open account menu" aria-haspopup="menu" aria-expanded={menuOpen}>{displayName.slice(0,1).toUpperCase()}</button>
              {menuOpen && <div className="dashboard-menu" role="menu"><span>{email}</span><Link role="menuitem" href="/account">Profile &amp; Settings</Link></div>}
            </div>
          </div>
        </header>
        <section className="dashboard-hero"><div><p className="dashboard-eyebrow">YOUR MESOTHING SPACE</p><h1>Welcome back, <em>{displayName.split(" ")[0]}.</em></h1><p className="dashboard-email">{email}</p><p className="dashboard-intro">Your property journey, plans and helpful tools—all in one place.</p></div><button className="dashboard-signout" onClick={signOut}>Sign Out <span>↗</span></button></section>

        <section className="dashboard-section-head"><div><p className="dashboard-eyebrow">YOUR QUICK ACCESS</p><h2>Make your next move.</h2></div><span className="dashboard-section-note">PERSONAL • SIMPLE • SECURE</span></section>
        <section className="dashboard-grid">
          <Link href="/properties" className="dashboard-card dashboard-card-featured"><span className="dashboard-card-icon">⌂</span><span className="dashboard-card-index">01 / DISCOVER</span><strong>Explore Properties</strong><p>Discover available properties and find a place that fits your plans.</p><b>Explore listings <i>↗</i></b></Link>
          <Link href="/investment-calculator" className="dashboard-card"><span className="dashboard-card-icon">◈</span><span className="dashboard-card-index">02 / PLAN</span><strong>Investment Calculator</strong><p>Estimate costs and explore your property investment numbers.</p><b>Open calculator <i>↗</i></b></Link>
          <Link href="/contact" className="dashboard-card"><span className="dashboard-card-icon">✳</span><span className="dashboard-card-index">03 / CONNECT</span><strong>Contact meSothing</strong><p>Have a question or want help with a property? Get in touch.</p><b>Contact us <i>↗</i></b></Link>
          <Link href="/account" className="dashboard-card"><span className="dashboard-card-icon">◎</span><span className="dashboard-card-index">04 / ACCOUNT</span><strong>Profile &amp; Settings</strong><p>Update your contact details, password and appearance.</p><b>Manage profile <i>↗</i></b></Link>
        </section>

        <section className="dashboard-member-section">
          <div className="dashboard-section-head"><div><p className="dashboard-eyebrow">YOUR PROPERTY ACTIVITY</p><h2>Your personal property shelf.</h2></div></div>
          <div className="dashboard-member-grid">
            <article className="dashboard-panel"><div className="dashboard-panel-heading"><div><span>♥</span><h3>My Favourites</h3></div><small>{favourites.length} saved</small></div><PropertyRows items={favourites} empty="No favourites yet. Open a property and tap Save to shortlist it." /></article>
            <article className="dashboard-panel"><div className="dashboard-panel-heading"><div><span>◷</span><h3>Recently Viewed</h3></div><small>{recent.length} properties</small></div><PropertyRows items={recent} empty="Properties you open will appear here for quick access." /></article>
            <article className="dashboard-panel"><div className="dashboard-panel-heading"><div><span>⌕</span><h3>Saved Searches</h3></div><small>{member.searches.length} searches</small></div>
              {member.searches.length ? <div className="dashboard-search-list">{member.searches.map((s,i)=><Link href={s.href} key={s.href+i}><span>{s.label}</span><b>↗</b></Link>)}</div> : <p className="dashboard-empty">Save a search shortcut below to return to your preferred property listings.</p>}
              <form className="dashboard-save-search" onSubmit={saveSearch}><input aria-label="Search name" placeholder="e.g. Jaipur residential plots" value={searchLabel} onChange={e=>setSearchLabel(e.target.value)} maxLength={60} required /><select aria-label="Search destination" value={searchHref} onChange={e=>setSearchHref(e.target.value)}><option value="/properties">All properties</option><option value="/residential-plots">Residential plots</option><option value="/commercial-properties">Commercial properties</option><option value="/townships">Townships</option></select><button type="submit">Save search</button></form>
            </article>
            <article className="dashboard-panel"><div className="dashboard-panel-heading"><div><span>▤</span><h3>My Enquiries</h3></div></div><p className="dashboard-empty">Your property enquiries are sent to our team. For an update on an existing enquiry, contact us directly.</p><Link className="dashboard-panel-link" href="/contact">View contact options ↗</Link></article>
            <article className="dashboard-panel"><div className="dashboard-panel-heading"><div><span>⌖</span><h3>My Site Visits</h3></div></div><p className="dashboard-empty">Plan a visit to see a property in person. Our team will coordinate the date and location with you.</p><a className="dashboard-panel-link" href="https://wa.me/919950646443?text=I%20would%20like%20to%20schedule%20a%20property%20site%20visit." target="_blank" rel="noreferrer">Schedule a site visit ↗</a></article>
          </div>
        </section>
        <footer className="dashboard-footer"><span>meSothing<span className="dashboard-dot">.</span></span><p>Secure • Simple • Personal</p><Link href="/">Back to website</Link></footer>
      </div>
    </main>
  );
}
