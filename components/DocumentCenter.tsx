"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/data";
import { BUCKET, CATEGORIES, Doc, Township } from "@/lib/documents";
type Row = Doc & { view:string; download:string };
export default function DocumentCenter({townships,hi}:{townships:Township[];hi:boolean}){
  const [id,setId]=useState(""),[rows,setRows]=useState<Row[]>([]),[state,setState]=useState("");
  const t=(e:string,h:string)=>hi?h:e;
  useEffect(()=>{
    let live=true; setRows([]); setState("");
    if(!id||!db) return;
    const client=db;
    (async()=>{
      setState("loading");
      const {data,error}=await client.from("township_documents").select("*").eq("township_id",id).eq("published",true).order("created_at");
      if(error){ if(live) setState("error"); return; }
      const files=client.storage.from(BUCKET);
      const list=await Promise.all((data as Doc[]).map(async d=>{
        const [a,b]=await Promise.all([files.createSignedUrl(d.file_path,3600),files.createSignedUrl(d.file_path,3600,{download:`${d.title}.pdf`})]);
        return {...d,view:a.data?.signedUrl??"",download:b.data?.signedUrl??""};
      }));
      if(live){ setRows(list.filter(d=>d.view&&d.download)); setState("done"); }
    })();
    return ()=>{live=false};
  },[id]);
  return <div className="mt-8">
    <select className="input max-w-md" aria-label={t("Select Township","टाउनशिप चुनें")} value={id} onChange={e=>setId(e.target.value)}>
      <option value="">{t("Select Township","टाउनशिप चुनें")}</option>{townships.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select>
    <p role="status" className="mt-4 text-neutral-400">
      {!townships.length?t("No townships are listed yet.","अभी कोई टाउनशिप सूचीबद्ध नहीं है।"):state==="loading"?t("Loading…","लोड हो रहा है…"):state==="error"?t("Could not load documents. Please try again.","दस्तावेज़ लोड नहीं हो सके। कृपया दोबारा प्रयास करें।"):state==="done"&&!rows.length?t("No documents published for this township yet.","इस टाउनशिप के लिए अभी कोई दस्तावेज़ प्रकाशित नहीं है।"):""}</p>
    <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{rows.map(d=>{
      const c=CATEGORIES.find(x=>x[0]===d.category);
      return <div key={d.id} className="rise flex flex-col border border-gold/30 p-5 transition hover:border-gold">
        <svg aria-hidden="true" viewBox="0 0 40 48" className="h-12 w-10 text-gold"><path d="M4 2h22l10 10v34H4z M26 2v10h10" fill="none" stroke="currentColor" strokeWidth="2"/><text x="20" y="34" textAnchor="middle" fontSize="11" fill="currentColor">PDF</text></svg>
        <p className="mt-4 text-sm text-gold">{c?(hi?c[2]:c[1]):""}</p><h3 className="mb-4 text-xl break-words">{d.title}</h3>
        <div className="mt-auto flex flex-wrap gap-2"><a className="border border-gold px-5 py-3 text-gold" href={d.view} target="_blank" rel="noopener noreferrer">{t("Preview PDF","PDF देखें")}</a><a className="btn" href={d.download}>{t("Download PDF","PDF डाउनलोड करें")}</a></div>
      </div>;})}</div>
  </div>;
}
