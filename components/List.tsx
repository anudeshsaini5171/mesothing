"use client";
import { useState } from "react";
import Link from "next/link";
import { Property, TYPES, inr, unit } from "@/lib/data";
export function Card({p,hi}:{p:Property;hi:boolean}){
  return <Link href={`/property/${p.id}`} className="rise block border border-gold/30 transition hover:border-gold">
    {p.images[0]?<img
  src={p.images[0]}
  alt={`${(hi && p.title_hi) || p.title} - Property in Jaipur`}
  loading="lazy"
  className="h-52 w-full object-cover"
/>:<div className="h-52 bg-gradient-to-br from-neutral-800 to-gold/40"/>}
    <div className="p-4">{p.is_demo&&<span className="bg-gold px-2 text-xs font-bold text-ink">DEMO</span>}
      <h3 className="text-xl">{(hi&&p.title_hi)||p.title}</h3><p className="text-neutral-400">{p.location}</p>
      <p className="text-gold">{inr(p.price)} <span className="text-neutral-400">, {p.type==="township"?"Starting From ":""}{p.area} {unit(p.type)}</span></p></div></Link>;
}
export default function List({items,hi,initial}:{items:Property[];hi:boolean;initial:{q?:string;type?:string}}){
  const [q,setQ]=useState(initial.q??""),[type,setType]=useState(initial.type??""),[min,setMin]=useState(""),[max,setMax]=useState(""),[area,setArea]=useState(""),[sort,setSort]=useState("");
  const t=(e:string,h:string)=>hi?h:e;
  const out=items.filter(p=>(!type||p.type===type)&&`${p.title} ${p.title_hi??""} ${p.location}`.toLowerCase().includes(q.toLowerCase())&&(!min||p.price>=+min)&&(!max||p.price<=+max)&&(!area||p.area>=+area))
    .sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:0);
  return <>
    <div className="my-6 grid gap-3 sm:grid-cols-3">
      <input className="input" aria-label="Search" placeholder={t("Search name or location","नाम या स्थान खोजें")} value={q} onChange={e=>setQ(e.target.value)}/>
      <select className="input" aria-label="Type" value={type} onChange={e=>setType(e.target.value)}><option value="">{t("All types","सभी प्रकार")}</option>{TYPES.map(x=><option key={x}>{x}</option>)}</select>
      <select className="input" aria-label="Sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="">{t("Newest","नवीनतम")}</option><option value="low">{t("Price: low to high","कीमत: कम से ज़्यादा")}</option><option value="high">{t("Price: high to low","कीमत: ज़्यादा से कम")}</option></select>
      <input className="input" type="number" placeholder={t("Min price ₹","न्यूनतम कीमत ₹")} value={min} onChange={e=>setMin(e.target.value)}/>
      <input className="input" type="number" placeholder={t("Max price ₹","अधिकतम कीमत ₹")} value={max} onChange={e=>setMax(e.target.value)}/>
      <input className="input" type="number" placeholder={t("Min area","न्यूनतम क्षेत्रफल")} value={area} onChange={e=>setArea(e.target.value)}/>
    </div>
    {out.length?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{out.map(p=><Card key={p.id} p={p} hi={hi}/>)}</div>:<p>{t("No matches. Try widening your filters.","कोई परिणाम नहीं। फ़िल्टर बदलकर देखें।")}</p>}
  </>;
}
