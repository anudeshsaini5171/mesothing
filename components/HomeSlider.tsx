"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { Property } from "@/lib/data";
import { inr, unit } from "@/lib/data";

export default function HomeSlider({items,hi,description}:{items:Property[];hi:boolean;description:string}){
  const [active,setActive]=useState(0);
  useEffect(()=>{
    if(items.length<2) return;
    const timer=window.setInterval(()=>setActive(v=>(v+1)%items.length),5500);
    return ()=>window.clearInterval(timer);
  },[items.length]);
  if(!items.length) return <section className="home-property-slider relative overflow-hidden border-b border-gold/30 bg-ink py-24 sm:py-32"><div className="wrap"><p className="home-slider-eyebrow mb-3 text-sm uppercase tracking-[.3em] text-gold">meSothing · Jaipur Real Estate</p><h1 className="home-slider-heading max-w-3xl text-4xl leading-tight sm:text-6xl">meSothing – Your Wealth Creator Anudesh</h1><p className="home-slider-description mt-4 max-w-xl text-neutral-300">{description}</p></div></section>;
  const p=items[active];
  return <section className="home-property-slider relative isolate min-h-[520px] overflow-hidden border-b border-gold/30 bg-ink sm:min-h-[600px]" onTouchStart={(e)=>{(e.currentTarget as HTMLElement).dataset.touchX=String(e.touches[0].clientX)}} onTouchEnd={(e)=>{const start=Number((e.currentTarget as HTMLElement).dataset.touchX??0),delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>55)setActive(v=>(v+(delta<0?1:items.length-1))%items.length)}}>
    <style>{`
      body[data-theme="light"] .home-property-slider .home-slider-eyebrow { color:#ffe0a3!important; opacity:1!important; text-shadow:0 2px 7px #000!important; }
      body[data-theme="light"] .home-property-slider p.home-slider-description { color:#fff!important; opacity:1!important; text-shadow:0 2px 8px rgba(0,0,0,.98),0 1px 2px #000!important; }
      body[data-theme="light"] .home-property-slider .home-slider-heading,
      body[data-theme="light"] .home-property-slider .home-slider-description,
      body[data-theme="light"] .home-property-slider .home-slider-property-name,
      body[data-theme="light"] .home-property-slider .home-slider-location { color:#fff!important; opacity:1!important; text-shadow:0 2px 8px rgba(0,0,0,.98),0 1px 2px #000!important; }
      body[data-theme="light"] .home-property-slider .home-slider-heading-accent,
      body[data-theme="light"] .home-property-slider .home-slider-price { color:#ffe0a3!important; }
      body[data-theme="light"] .home-property-slider .home-slider-price span { color:#fff!important; }
      body[data-theme="light"] .home-property-slider .home-slider-cta { color:#fff!important; background:#173b68!important; border-color:#f0cf8a!important; text-shadow:none!important; }
      body[data-theme="light"] .home-property-slider .bg-gradient-to-r { background-image:linear-gradient(90deg,rgba(0,0,0,.96),rgba(0,0,0,.82) 62%,rgba(0,0,0,.52))!important; }
      body[data-theme="light"] .home-property-slider .bg-gradient-to-t { background-image:linear-gradient(0deg,rgba(0,0,0,.88),transparent 62%,rgba(0,0,0,.3))!important; }
    `}</style>
    {items.map((item,i)=><div key={item.id} aria-hidden={i!==active} className={`absolute inset-0 transition-opacity duration-1000 ${i===active?"opacity-100":"pointer-events-none opacity-0"}`}>{item.images?.[0]?<img src={item.images[0]} alt="" className="h-full w-full object-cover" fetchPriority={i===active?"high":"auto"} loading={i===active?"eager":"lazy"} decoding="async"/>:<div className="h-full w-full bg-[radial-gradient(ellipse_at_75%_35%,rgba(190,148,76,.35),transparent_45%),linear-gradient(120deg,#171717,#29231a)]"/>}</div>)}
    <div className="absolute inset-0 -z-0 bg-gradient-to-r from-black/90 via-black/65 to-black/25"/>
    <div className="absolute inset-0 -z-0 bg-gradient-to-t from-black/75 via-transparent to-black/10"/>
    <div className="wrap relative z-10 flex min-h-[520px] flex-col justify-center py-16 sm:min-h-[600px]">
      <p className="home-slider-eyebrow mb-4 text-xs font-semibold uppercase tracking-[.32em] text-gold sm:text-sm">meSothing · Your Wealth Creator Anudesh</p>
      <h1 className="home-slider-heading max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-6xl">Find a place to call <span className="home-slider-heading-accent text-gold">your own.</span></h1>
      <p className="home-slider-description mt-4 max-w-xl text-sm text-neutral-200 sm:text-base">{description}</p>
      <div className="mt-9 max-w-xl border-l-2 border-gold pl-5">
        <p className="home-slider-eyebrow text-xs uppercase tracking-[.25em] text-gold">{hi?"उपलब्ध प्रॉपर्टी":"Featured available property"} · {active+1}/{items.length}</p>
        <Link href={`/property/${p.id}`} className="home-slider-property-name mt-2 inline-block text-2xl font-semibold text-white transition hover:text-gold sm:text-3xl">{(hi&&p.title_hi)||p.title}</Link>
        <p className="home-slider-location mt-1 text-neutral-200">{p.location}</p>
        <p className="home-slider-price mt-2 text-lg font-semibold text-gold">{inr(p.price)} <span className="text-sm font-normal text-neutral-200"> · {p.type==="township"?"Starting From ":""}{p.area} {unit(p.type)}</span></p>
        <Link href={`/property/${p.id}`} className="home-slider-cta mt-4 inline-flex items-center border border-gold px-5 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">{hi?"प्रॉपर्टी देखें":"Explore property"} <span className="ml-3" aria-hidden="true">→</span></Link>
      </div>
      {items.length>1&&<div className="mt-8 flex items-center gap-3"><button type="button" aria-label="Previous property" onClick={()=>setActive(v=>(v+items.length-1)%items.length)} className="grid h-10 w-10 place-items-center rounded-full border border-white/50 text-white hover:border-gold hover:text-gold">←</button><div className="flex items-center gap-2">{items.map((x,i)=><button key={x.id} type="button" aria-label={`Show property ${i+1}`} aria-current={i===active?"true":undefined} onClick={()=>setActive(i)} className={`h-1.5 rounded-full transition-all ${i===active?"w-9 bg-gold":"w-3 bg-white/60"}`}/>)}</div><button type="button" aria-label="Next property" onClick={()=>setActive(v=>(v+1)%items.length)} className="grid h-10 w-10 place-items-center rounded-full border border-white/50 text-white hover:border-gold hover:text-gold">→</button></div>}
    </div>
  </section>;
}