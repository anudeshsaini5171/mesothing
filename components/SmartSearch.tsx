"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/data";

type Property = { id:string; title:string; type:string; location:string; price:number; area:number; description:string; images:string[]; listing_status:string };
type SearchIntent = { budget:number|null; type:string|null; locality:string; keywords:string[] };
const money=(value:number)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value);
const stopWords=/^(under|below|upto|up|to|budget|lakh|lac|lakhs|crore|cr|plot|plots|residential|commercial|flat|apartment|villa|township|jaipur|mein|me|tak|uptak|near|nearby|property|properties|chahiye|का|के|की|में|तक|कम|रुपये|रुपए|sqft|sqyd|gaj|गज|प्लॉट|फ्लैट|विला|दुकान|कमर्शियल)$/i;
function parseBudget(q:string){const lakh=q.match(/(?:under|below|upto|up\s*to|budget|तक|कम)?\s*₹?\s*(\d+(?:\.\d+)?)\s*(?:lakh|lac|lakhs|लाख)/i);if(lakh)return Number(lakh[1])*100000;const crore=q.match(/(?:under|below|upto|up\s*to|budget|तक|कम)?\s*₹?\s*(\d+(?:\.\d+)?)\s*(?:crore|cr|करोड़)/i);if(crore)return Number(crore[1])*10000000;const rupees=q.match(/₹\s*(\d{6,})/);return rupees?Number(rupees[1]):null;}
function typeFor(q:string){if(/commercial|दुकान|कमर्शियल/i.test(q))return "commercial";if(/plot|residential|प्लॉट/i.test(q))return "plot";if(/flat|apartment|फ्लैट/i.test(q))return "flat";if(/villa|विला/i.test(q))return "villa";if(/township|टाउनशिप/i.test(q))return "township";return null;}
export default function SmartSearch(){
 const [query,setQuery]=useState("Jaipur mein 30 lakh tak residential plot");
 const [items,setItems]=useState<Property[]>([]);
 const [loading,setLoading]=useState(false);
 const [searched,setSearched]=useState(false);
 const [error,setError]=useState("");
 const [understood,setUnderstood]=useState("");
 const filters=useMemo(()=>({budget:parseBudget(query),type:typeFor(query)}),[query]);
 async function search(){
  setLoading(true);setError("");setSearched(false);setUnderstood("");
  if(!db){setError("Search service is not configured.");setItems([]);setLoading(false);return;}
  try{
   const aiResponse=await fetch("/api/smart-search-interpret",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query})});
   const intentPayload=await aiResponse.json().catch(()=>({}));
   if(!aiResponse.ok)throw new Error(intentPayload.error||"AI search is temporarily unavailable.");
   const intent=intentPayload as SearchIntent;
   const {data,error:dbError}=await db.from("properties").select("id,title,type,location,price,area,description,images,listing_status").eq("listing_status","approved").eq("is_demo",false).order("created_at",{ascending:false}).limit(100);
   if(dbError)throw new Error(dbError.message);
   const terms=[...(Array.isArray(intent.keywords)?intent.keywords:[]),intent.locality||""].map(x=>x.trim().toLowerCase()).filter(Boolean);
   const filtered=((data??[]) as Property[]).filter(p=>{
    if(intent.budget&&Number(p.price)>intent.budget)return false;
    if(intent.type&&p.type!==intent.type)return false;
    if(terms.length){const hay=(p.title+" "+p.location+" "+p.description).toLowerCase();if(!terms.some(w=>hay.includes(w)))return false;}
    return true;
   });
   setItems(filtered);
   setUnderstood([intent.type||"Any property type",intent.budget?"Up to "+money(intent.budget):"Any budget",intent.locality||"Any locality"].join(" · "));
   setSearched(true);
  }catch(e){setItems([]);setError(e instanceof Error?e.message:"Could not complete AI search.");}
  finally{setLoading(false);}
 }
 return <div className="space-y-7">
  <div className="rounded-2xl border border-gold/35 bg-gradient-to-br from-white/[.06] to-transparent p-5 sm:p-8">
   <p className="text-xs font-semibold uppercase tracking-[.24em] text-gold">MESOTHING · AI SMART PROPERTY FINDER</p>
   <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Describe the property you want.</h2>
   <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-300">Hindi, Hinglish or English mein likhein: “30 lakh tak Jaipur plot”, “commercial near Tonk Road”, or “Jagatpura mein 2 bedroom flat”.</p>
   <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={e=>{e.preventDefault();void search();}}>
    <input className="input min-w-0 flex-1" value={query} onChange={e=>setQuery(e.target.value)} aria-label="Describe your property requirement"/>
    <button className="btn" disabled={loading||!query.trim()}>{loading?"Understanding…":"Find properties"}</button>
   </form>
   <p className="mt-3 text-xs text-neutral-400">Understood filters: {understood||filters.type||"Any type"}{!understood&&" · "+(filters.budget?"Up to "+money(filters.budget):"Any budget")}</p>
  </div>
  {error&&<p role="alert" className="border border-red-400/30 p-3 text-sm text-red-200">{error}</p>}
  {searched&&<section className="space-y-4">
   <div className="flex items-center justify-between"><h3 className="text-xl font-semibold">Matching properties</h3><span className="text-sm text-neutral-400">{items.length} found</span></div>
   {!items.length?<p className="rounded-xl border border-white/10 p-5 text-sm text-neutral-300">No approved listings match this search yet. Try a wider budget or another locality.</p>:
    <div className="grid gap-4 sm:grid-cols-2">{items.map(p=><Link key={p.id} href={"/property/"+p.id} className="rounded-xl border border-white/10 p-5 transition hover:border-gold/60"><p className="text-xs uppercase tracking-wider text-gold">{p.type} · {p.location}</p><h4 className="mt-2 text-lg font-semibold">{p.title}</h4><p className="mt-2 text-sm text-neutral-400">{p.area} sq ft / sq yd</p><p className="mt-3 text-xl font-bold text-gold">{money(Number(p.price))}</p><span className="mt-4 inline-block text-sm text-neutral-300">View details →</span></Link>)}</div>}
  </section>}
  <p className="text-xs leading-5 text-neutral-500">AI understands your Hindi/English requirement and converts it into filters. Results always come from approved, non-demo meSothing listings; AI does not invent properties or prices.</p>
 </div>;
}
