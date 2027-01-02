"use client";
import { useState } from "react";

export default function PropertyGallery({images,title,hi}:{images:string[];title:string;hi:boolean}){
  const [active,setActive]=useState(0);
  const [lightbox,setLightbox]=useState(false);
  const photos=images.filter(Boolean);
  const t=(en:string,h:string)=>hi?h:en;
  if(!photos.length) return <div className="relative flex min-h-[280px] items-end overflow-hidden rounded-2xl border border-gold/25 bg-[radial-gradient(ellipse_at_75%_20%,rgba(212,175,55,.24),transparent_38%),linear-gradient(135deg,#242424,#101010_65%)] p-6 sm:min-h-[430px]"><div><p className="text-xs font-semibold uppercase tracking-[.25em] text-gold">meSothing · Jaipur</p><h2 className="mt-2 font-serif text-3xl text-white sm:text-4xl">{t("Property photographs coming soon","प्रॉपर्टी की तस्वीरें जल्द उपलब्ध होंगी")}</h2><p className="mt-2 max-w-md text-sm text-neutral-300">{t("Contact us to request the latest site photographs and a guided visit.","नई साइट तस्वीरों और गाइडेड विज़िट के लिए संपर्क करें।")}</p></div></div>;
  const change=(step:number)=>setActive((current)=>(current+step+photos.length)%photos.length);
  return <>
    <div className="grid gap-3 md:grid-cols-[1.6fr_.8fr]">
      <button type="button" onClick={()=>setLightbox(true)} className="group relative min-h-[260px] overflow-hidden rounded-2xl border border-gold/25 bg-neutral-900 text-left sm:min-h-[420px]" aria-label={t("Open photo gallery","फोटो गैलरी खोलें")}>
        <img src={photos[active]} alt={title} loading="eager" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"/>
        <span className="absolute bottom-4 right-4 rounded-full border border-white/30 bg-black/70 px-3 py-2 text-xs font-semibold text-white">{t("View photos","तस्वीरें देखें")} · {active+1}/{photos.length}</span>
      </button>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
        {photos.slice(1,3).map((src,i)=><button type="button" key={src} onClick={()=>{setActive(i+1);setLightbox(true);}} className="relative min-h-[125px] overflow-hidden rounded-xl border border-gold/20 bg-neutral-900 sm:min-h-[150px]"><img src={src} alt={`${title} ${i+2}`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover"/>{i===1&&photos.length>3&&<span className="absolute inset-0 flex items-center justify-center bg-black/55 text-sm font-semibold text-white">+{photos.length-3} {t("more","और")}</span>}</button>)}
        {photos.length===1&&<div className="flex items-center justify-center rounded-xl border border-dashed border-gold/25 p-5 text-center text-sm text-neutral-400">{t("More property photos can be requested from our team.","और तस्वीरें हमारी टीम से माँग सकते हैं।")}</div>}
      </div>
    </div>
    {photos.length>1&&<div className="mt-3 flex gap-2 overflow-x-auto pb-1">{photos.map((src,i)=><button type="button" key={src} onClick={()=>setActive(i)} aria-label={`${t("Show photo","तस्वीर दिखाएँ")} ${i+1}`} aria-pressed={active===i} className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${active===i?"border-gold":"border-white/10 opacity-70"}`}><img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover"/></button>)}</div>}
    {lightbox&&<div role="dialog" aria-modal="true" aria-label={t("Property photo gallery","प्रॉपर्टी फोटो गैलरी")} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-8" onKeyDown={e=>{if(e.key==="Escape")setLightbox(false);if(e.key==="ArrowRight")change(1);if(e.key==="ArrowLeft")change(-1);}}>
      <button type="button" onClick={()=>setLightbox(false)} className="absolute right-4 top-4 z-10 rounded-full border border-white/30 px-4 py-2 text-white">{t("Close","बंद करें")} ✕</button>
      <button type="button" onClick={()=>change(-1)} aria-label={t("Previous photo","पिछली तस्वीर")} className="absolute left-3 z-10 rounded-full border border-white/30 bg-black/60 px-4 py-3 text-2xl text-white">‹</button>
      <img src={photos[active]} alt={title} loading="eager" decoding="async" className="max-h-[82vh] max-w-[86vw] object-contain"/>
      <button type="button" onClick={()=>change(1)} aria-label={t("Next photo","अगली तस्वीर")} className="absolute right-3 z-10 rounded-full border border-white/30 bg-black/60 px-4 py-3 text-2xl text-white">›</button>
      <p className="absolute bottom-4 text-sm text-white">{active+1} / {photos.length}</p>
    </div>}
  </>;
}
