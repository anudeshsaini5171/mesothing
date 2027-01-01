"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { db } from "@/lib/data";

export default function AuthNav() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!db) { setReady(true); return; }
    let active = true;
    const { data: { subscription } } = db.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setEmail(session?.user.email ?? null);
      setReady(true);
    });
    db.auth.getSession().then(({ data }) => {
      if (!active) return;
      setEmail(data.session?.user.email ?? null);
      setReady(true);
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);

  async function signOut() {
    if (!db || busy) return;
    setBusy(true);
    const { error } = await db.auth.signOut();
    setBusy(false);
    if (error) return;
    setEmail(null);
    router.refresh();
  }

  if (!ready) return <span className="rounded-full border border-gold/30 px-4 py-2 text-gold">Account…</span>;
  if (!email) return <Link href="/login" className="rounded-full border border-gold/50 px-4 py-2 text-gold hover:bg-gold hover:text-ink">Sign In</Link>;
  return <div className="flex items-center gap-2">
    <Link href="/dashboard" aria-label="My Account" title="My Account" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold transition-colors hover:bg-gold hover:text-ink">
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.7-3.5 3.1-5.5 7-5.5s6.3 2 7 5.5" />
      </svg>
    </Link>
    <button type="button" onClick={signOut} disabled={busy} className="rounded-full border border-white/20 px-3 py-2 text-xs text-neutral-300 hover:border-gold hover:text-gold disabled:opacity-50">{busy ? "Signing out…" : "Sign Out"}</button>
  </div>;
}
