"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Property, TYPES, inr, unit } from "@/lib/data";

export function Card({p,hi}:{p:Property;hi:boolean}){
  return <Link href={`/property/${p.id}`} className="rise block border border-gold/30 transition hover:border-gold">
    {p.images[0]?<img src={p.images[0]} alt={`${(hi && p.title_hi) || p.title} - Property in Jaipur`} loading="lazy" className="h-52 w-full object-cover"/>:<div className="h-52 bg-gradient-to-br from-neutral-800 to-gold/40"/>}
    <div className="p-4">{p.is_demo&&<span className="bg-gold px-2 text-xs font-bold text-ink">DEMO</span>}
      <h3 className="text-xl">{(hi&&p.title_hi)||p.title}</h3><p className="text-neutral-400">{p.location}</p>
      <p className="text-gold">{inr(p.price)} <span className="text-neutral-400">, {p.type==="township"?"Starting From ":""}{p.area} {unit(p.type)}</span></p></div>
  </Link>;
}

export default function List({items,hi,initial}:{items:Property[];hi:boolean;initial:{q?:string;type?:string}}){
  const [q,setQ]=useState(initial.q??"");
  const [type,setType]=useState(initial.type??"");
  const [min,setMin]=useState("");
  const [max,setMax]=useState("");
  const [minArea,setMinArea]=useState("");
  const [maxArea,setMaxArea]=useState("");
  const [sort,setSort]=useState("newest");
  const [selected,setSelected]=useState<string[]>([]);
  const [view,setView]=useState<"grid"|"map">("grid");
  const t=(e:string,h:string)=>hi?h:e;

  const out=useMemo(()=>{
    const filtered=items.filter(p=>
      (!type||p.type===type) &&
      `${p.title} ${p.title_hi??""} ${p.location}`.toLowerCase().includes(q.trim().toLowerCase()) &&
      (!min||p.price>=Number(min)) && (!max||p.price<=Number(max)) &&
      (!minArea||p.area>=Number(minArea)) && (!maxArea||p.area<=Number(maxArea))
    );
    if(sort==="low") filtered.sort((a,b)=>a.price-b.price);
    if(sort==="high") filtered.sort((a,b)=>b.price-a.price);
    return filtered;
  },[items,q,type,min,max,minArea,maxArea,sort]);

  const toggleCompare=(id:string)=>{
    setSelected(current=>current.includes(id)?current.filter(x=>x!==id):current.length<3?[...current,id]:current);
  };
  const compared=items.filter(p=>selected.includes(p.id));
  const clearFilters=()=>{setQ("");setType(initial.type??"");setMin("");setMax("");setMinArea("");setMaxArea("");setSort("newest");};
  const mapsUrl=(p:Property)=>p.map_url||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address||p.location)}`;

  return <div className="space-y-6">
    <section className="rounded-2xl border border-gold/30 bg-white/[.03] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-xs font-semibold uppercase tracking-[.22em] text-gold">{t("SMART PROPERTY SEARCH","स्मार्ट प्रॉपर्टी सर्च")}</p><h2 className="mt-1 text-xl font-semibold">{t("Find the right property","सही प्रॉपर्टी खोजें")}</h2></div>
        <div className="flex rounded-lg border border-white/15 p-1 text-xs">
          <button type="button" onClick={()=>setView("grid")} className={`rounded-md px-3 py-2 ${view==="grid"?"bg-gold text-ink":"text-neutral-300"}`}>{t("Grid view","ग्रिड")}</button>
          <button type="button" onClick={()=>setView("map")} className={`rounded-md px-3 py-2 ${view==="map"?"bg-gold text-ink":"text-neutral-300"}`}>{t("Map links","मैप")}</button>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="grid gap-1 text-xs text-neutral-400">{t("Location or keyword","लोकेशन या नाम")}<input className="input" value={q} onChange={e=>setQ(e.target.value)} placeholder={t("e.g. Tonk Road, Jaipur","जैसे टोंक रोड, जयपुर")}/></label>
        <label className="grid gap-1 text-xs text-neutral-400">{t("Property type","प्रॉपर्टी का प्रकार")}<select className="input" value={type} onChange={e=>setType(e.target.value)}><option value="">{t("All types","सभी प्रकार")}</option>{TYPES.map(x=><option key={x} value={x}>{x.charAt(0).toUpperCase()+x.slice(1)}</option>)}</select></label>
        <label className="grid gap-1 text-xs text-neutral-400">{t("Sort results","रिज़ल्ट क्रम")}<select className="input" value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">{t("Newest first","नवीनतम पहले")}</option><option value="low">{t("Price: low to high","कम कीमत पहले")}</option><option value="high">{t("Price: high to low","ज़्यादा कीमत पहले")}</option></select></label>
        <label className="grid gap-1 text-xs text-neutral-400">{t("Minimum budget (₹)","न्यूनतम बजट (₹)")}<input className="input" type="number" min="0" value={min} onChange={e=>setMin(e.target.value)} placeholder="₹ 0"/></label>
        <label className="grid gap-1 text-xs text-neutral-400">{t("Maximum budget (₹)","अधिकतम बजट (₹)")}<input className="input" type="number" min="0" value={max} onChange={e=>setMax(e.target.value)} placeholder={t("No limit","कोई सीमा नहीं")}/></label>
        <div className="grid grid-cols-2 gap-2">
          <label className="grid gap-1 text-xs text-neutral-400">{t("Min area","न्यूनतम क्षेत्रफल")}<input className="input" type="number" min="0" value={minArea} onChange={e=>setMinArea(e.target.value)} placeholder="0"/></label>
          <label className="grid gap-1 text-xs text-neutral-400">{t("Max area","अधिकतम क्षेत्रफल")}<input className="input" type="number" min="0" value={maxArea} onChange={e=>setMaxArea(e.target.value)} placeholder="—"/></label>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-neutral-400">{out.length} {t("properties found","प्रॉपर्टी मिलीं")}</p><button type="button" onClick={clearFilters} className="text-xs font-semibold text-gold underline underline-offset-4">{t("Clear all filters","सभी फ़िल्टर हटाएँ")}</button></div>
    </section>

    {selected.length>0&&<section className="rounded-xl border border-gold/40 bg-gold/5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-semibold text-gold">{t("Compare properties","प्रॉपर्टी की तुलना")} · {selected.length}/3</p><p className="text-xs text-neutral-400">{t("Choose up to three listings to compare side by side.","साथ-साथ तुलना के लिए अधिकतम तीन प्रॉपर्टी चुनें।")}</p></div><button type="button" onClick={()=>setSelected([])} className="text-xs text-neutral-300 underline">{t("Clear selection","चयन हटाएँ")}</button></div>
      {compared.length>0&&<div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] border-collapse text-left text-sm"><thead><tr><th className="p-2 text-neutral-400">{t("Details","विवरण")}</th>{compared.map(p=><th key={p.id} className="p-2 text-gold">{p.title}</th>)}</tr></thead><tbody>{[[t("Location","लोकेशन"),...compared.map(p=>p.location)],[t("Type","प्रकार"),...compared.map(p=>p.type)],[t("Price","कीमत"),...compared.map(p=>inr(p.price))],[t("Area","क्षेत्रफल"),...compared.map(p=>`${p.area} ${unit(p.type)}`)]].map((row,i)=><tr key={i} className="border-t border-white/10">{row.map((cell,j)=><td key={j} className="p-2 align-top">{cell}</td>)}</tr>)}</tbody></table></div>}
    </section>}

    {out.length===0?<p className="rounded-xl border border-white/10 p-8 text-center text-neutral-300">{t("No matches. Try widening your filters.","कोई परिणाम नहीं मिला। फ़िल्टर कम करके देखें।")}</p>:view==="grid"?
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{out.map(p=><article key={p.id} className="relative"><label className="absolute right-3 top-3 z-10 flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-ink/90 px-3 py-2 text-xs text-white shadow-lg"><input type="checkbox" checked={selected.includes(p.id)} disabled={!selected.includes(p.id)&&selected.length>=3} onChange={()=>toggleCompare(p.id)} className="accent-yellow-500"/>{t("Compare","तुलना")}</label><Card p={p} hi={hi}/></article>)}</div>:
      <><div className="overflow-hidden rounded-xl border border-gold/25"><iframe title={t("Property search map","प्रॉपर्टी सर्च मैप")} className="h-72 w-full border-0 sm:h-96" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={"https://www.google.com/maps?q="+encodeURIComponent(q.trim()||out[0]?.location||"Jaipur, Rajasthan")+"&output=embed"}/><p className="border-t border-white/10 px-4 py-2 text-xs text-neutral-400">{t("Map preview follows your location search. Open an individual listing map link for its exact pin.","मैप प्रीव्यू आपकी लोकेशन सर्च के अनुसार है। सटीक पिन के लिए संबंधित लिस्टिंग का मैप लिंक खोलें।")}</p></div>
      <div className="grid gap-3 md:grid-cols-2">{out.map(p=><article key={p.id} className="flex flex-col justify-between gap-4 rounded-xl border border-gold/25 bg-white/[.03] p-4 sm:flex-row sm:items-center"><div><p className="text-lg font-semibold">{(hi&&p.title_hi)||p.title}</p><p className="text-sm text-neutral-400">{p.location}</p><p className="mt-1 text-gold">{inr(p.price)} · {p.area} {unit(p.type)}</p></div><div className="flex flex-wrap gap-2"><Link href={`/property/${p.id}`} className="btn text-center">{t("View details","विवरण देखें")}</Link><a href={mapsUrl(p)} target="_blank" rel="noopener noreferrer" className="border border-gold/50 px-4 py-3 text-center text-sm font-semibold text-gold">{t("Open map","मैप खोलें")} ↗</a><label className="flex items-center gap-2 text-xs text-neutral-300"><input type="checkbox" checked={selected.includes(p.id)} disabled={!selected.includes(p.id)&&selected.length>=3} onChange={()=>toggleCompare(p.id)}/>{t("Compare","तुलना")}</label></div></article>)}</div></>
    }
  </div>;
}
