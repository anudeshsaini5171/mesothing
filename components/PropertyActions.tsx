"use client";
import { useEffect, useState } from "react";
import { recordRecent, readMemberData, toggleFavourite } from "@/lib/member-data";

export default function PropertyActions({ id }: { id: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    recordRecent(id);
    setSaved(readMemberData().favourites.includes(id));
  }, [id]);
  return <button type="button" onClick={() => setSaved(toggleFavourite(id))} className="w-full rounded-xl border border-gold/40 px-4 py-3 text-sm font-semibold text-gold transition hover:bg-gold/10" aria-pressed={saved}>
    {saved ? "♥ Saved to Favourites" : "♡ Save to Favourites"}
  </button>;
}
