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
    <Link href="/dashboard" className="rounded-full border border-gold/50 px-4 py-2 text-gold hover:bg-gold hover:text-ink">My Account</Link>
    <Link href="/partner" className="rounded-full border border-gold/50 px-4 py-2 text-gold hover:bg-gold hover:text-ink">Partner</Link>
    <button type="button" onClick={signOut} disabled={busy} className="rounded-full border border-white/20 px-3 py-2 text-xs text-neutral-300 hover:border-gold hover:text-gold disabled:opacity-50">{busy ? "Signing out…" : "Sign Out"}</button>
  </div>;
}
