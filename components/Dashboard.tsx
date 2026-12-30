"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserAuthClient } from "@/lib/data";
export default function Dashboard() {
 const router=useRouter(); const [email,setEmail]=useState(""); const [loading,setLoading]=useState(true);
 useEffect(()=>{ let alive=true; const auth=getBrowserAuthClient(); if(!auth){router.replace("/login");return;}
  auth.auth.getUser().then(({data,error})=>{if(!alive)return;if(error||!data.user){router.replace("/login");return;}setEmail(data.user.email||"");setLoading(false);});
  const {data:{subscription}}=auth.auth.onAuthStateChange((_event,session)=>{if(!session){router.replace("/login");}else if(alive){setEmail(session.user.email||"");setLoading(false);}});
  return ()=>{alive=false;subscription.unsubscribe();};
 },[router]);
 async function signOut(){const auth=getBrowserAuthClient();if(auth) await auth.auth.signOut();router.replace("/");router.refresh();}
 if(loading)return <main className="min-h-screen grid place-items-center text-slate-300">Loading your personal space…</main>;
 return <main className="min-h-screen bg-[#080d1b] px-5 py-16 text-white"><div className="mx-auto max-w-5xl"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs tracking-[.3em] text-cyan-300">MESOTHING · PERSONAL SPACE</p><h1 className="mt-3 text-4xl font-semibold">Welcome back!</h1><p className="mt-2 text-slate-300">{email}</p></div><button onClick={signOut} className="rounded-full border border-white/20 px-5 py-3 hover:bg-white/10">Sign Out</button></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><Link href="/properties" className="dashboard-tile"><span>01</span><strong>Explore Properties</strong><small>Browse all public listings</small></Link><Link href="/investment-calculator" className="dashboard-tile"><span>02</span><strong>Investment Calculator</strong><small>Plan your property investment</small></Link><Link href="/contact" className="dashboard-tile"><span>03</span><strong>Contact meSothing</strong><small>Send a property enquiry</small></Link></div><p className="mt-8 text-sm text-slate-500">Your personal meSothing space. More account features can be added here.</p></div></main>;
}
