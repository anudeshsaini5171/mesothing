"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/data";

type SavedSearch = { id: string; name: string; filters: Record<string, unknown>; created_at: string };
type Favourite = { id: string; property_id: string; created_at: string; properties?: { title?: string; location?: string; price?: number } | null };
type Recent = { id: string; property_id: string; viewed_at: string; properties?: { title?: string; location?: string; price?: number } | null };
type Visit = { id: string; property_id: string; preferred_date: string | null; preferred_time: string | null; status: string; created_at: string };

export default function BuyerWorkspace() {
  const [favourites, setFavourites] = useState<Favourite[]>([]);
  const [searches, setSearches] = useState<SavedSearch[]>([]);
  const [recent, setRecent] = useState<Recent[]>([]);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    if (!db) { setBusy(false); return; }
    const { data: { user } } = await db.auth.getUser();
    if (!user) { setBusy(false); return; }
    const [f, s, r, v] = await Promise.all([
      db.from("user_favourites").select("id,property_id,created_at,properties(title,location,price)").order("created_at", { ascending: false }).limit(8),
      db.from("user_saved_searches").select("id,name,filters,created_at").order("updated_at", { ascending: false }).limit(8),
      db.from("user_recently_viewed").select("id,property_id,viewed_at,properties(title,location,price)").order("viewed_at", { ascending: false }).limit(6),
      db.from("user_site_visits").select("id,property_id,preferred_date,preferred_time,status,created_at").order("created_at", { ascending: false }).limit(6),
    ]);
    setFavourites((f.data ?? []) as Favourite[]);
    setSearches((s.data ?? []) as SavedSearch[]);
    setRecent((r.data ?? []) as Recent[]);
    setVisits((v.data ?? []) as Visit[]);
    setBusy(false);
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function addSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!db || !name.trim()) return;
    setSaving(true); setMessage("");
    const { data: { user } } = await db.auth.getUser();
    if (!user) { setSaving(false); setMessage("Please sign in again."); return; }
    const { error } = await db.from("user_saved_searches").insert({ user_id: user.id, name: name.trim(), filters: {} });
    setSaving(false);
    if (error) { setMessage("Could not save this search. Please try again."); return; }
    setName(""); setMessage("Search saved."); await load();
  }

  async function removeSearch(id: string) {
    if (!db) return;
    const { error } = await db.from("user_saved_searches").delete().eq("id", id);
    if (error) { setMessage("Could not remove the saved search."); return; }
    setSearches(items => items.filter(item => item.id !== id));
  }

  if (busy) return <section className="buyer-workspace"><p className="text-sm text-neutral-400">Loading your property activity…</p></section>;

  return (
    <section className="buyer-workspace">
      <div className="buyer-workspace-heading">
        <div><p className="dashboard-eyebrow">YOUR PROPERTY ACTIVITY</p><h2>My property workspace.</h2><p>Keep your shortlisted properties and plans together.</p></div>
        <Link href="/properties" className="buyer-outline-link">Find properties ↗</Link>
      </div>

      <div className="buyer-stat-grid">
        <a href="#buyer-favourites"><strong>{favourites.length}</strong><span>Saved properties</span></a>
        <a href="#buyer-searches"><strong>{searches.length}</strong><span>Saved searches</span></a>
        <a href="#buyer-recent"><strong>{recent.length}</strong><span>Recently viewed</span></a>
        <a href="#buyer-visits"><strong>{visits.length}</strong><span>Site visits</span></a>
      </div>

      <div className="buyer-panel-grid">
        <section id="buyer-favourites" className="buyer-panel">
          <div className="buyer-panel-title"><div><span>01 / SHORTLIST</span><h3>My Favourites</h3></div><Link href="/properties">Explore ↗</Link></div>
          {favourites.length ? <div className="buyer-item-list">{favourites.map(item => <Link key={item.id} href={`/property/${item.property_id}`}><strong>{item.properties?.title ?? "Saved property"}</strong><small>{item.properties?.location ?? "Property details"}{item.properties?.price ? ` · ₹${Number(item.properties.price).toLocaleString("en-IN")}` : ""}</small></Link>)}</div> : <p className="buyer-empty">Properties you save will appear here.</p>}
        </section>

        <section id="buyer-searches" className="buyer-panel">
          <div className="buyer-panel-title"><div><span>02 / YOUR CRITERIA</span><h3>Saved Searches</h3></div></div>
          <form className="buyer-save-search" onSubmit={addSearch}><input className="input" value={name} onChange={e => setName(e.target.value)} maxLength={80} placeholder="Name this search" aria-label="Saved search name" required/><button className="btn" disabled={saving}>{saving ? "Saving…" : "Save search"}</button></form>
          {message && <p className="mt-2 text-xs text-gold" role="status">{message}</p>}
          {searches.length ? <div className="buyer-item-list">{searches.map(item => <div key={item.id}><Link href="/properties"><strong>{item.name}</strong><small>Open property search</small></Link><button type="button" onClick={() => removeSearch(item.id)} aria-label={`Remove ${item.name}`}>Remove</button></div>)}</div> : <p className="buyer-empty">Save a search name here to keep it in your workspace.</p>}
        </section>

        <section id="buyer-recent" className="buyer-panel">
          <div className="buyer-panel-title"><div><span>03 / HISTORY</span><h3>Recently Viewed</h3></div></div>
          {recent.length ? <div className="buyer-item-list">{recent.map(item => <Link key={item.id} href={`/property/${item.property_id}`}><strong>{item.properties?.title ?? "Viewed property"}</strong><small>{item.properties?.location ?? "Property details"}</small></Link>)}</div> : <p className="buyer-empty">The properties you open will appear here.</p>}
        </section>

        <section id="buyer-visits" className="buyer-panel">
          <div className="buyer-panel-title"><div><span>04 / IN PERSON</span><h3>My Site Visits</h3></div><Link href="/properties">Choose property ↗</Link></div>
          {visits.length ? <div className="buyer-item-list">{visits.map(item => <div key={item.id}><strong>Property visit · {item.property_id.slice(0, 8)}</strong><small>{item.preferred_date ?? "Date to be confirmed"} {item.preferred_time ?? ""} · {item.status}</small></div>)}</div> : <p className="buyer-empty">Your requested and confirmed site visits will appear here.</p>}
        </section>
      </div>
    </section>
  );
}
