"use client";
import { useState, FormEvent } from "react";
import { db } from "@/lib/data";
export function Lang({hi}:{hi:boolean}){
  return <button className="text-gold" onClick={()=>{document.cookie=`lang=${hi?"en":"hi"};path=/;max-age=31536000`;location.reload()}}>{hi?"English":"हिंदी"}</button>;
}
export function Lead({hi,property=""}:{hi:boolean;property?:string}){
  const [msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
  const t=(e:string,h:string)=>hi?h:e;
  async function send(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); const form=e.currentTarget;
    if(!db) return setMsg(t("Form is not connected yet. Please use WhatsApp.","फ़ॉर्म अभी जुड़ा नहीं है। कृपया व्हाट्सऐप करें।"));
    setBusy(true);
    const data:Record<string,FormDataEntryValue>={};
    new FormData(form).forEach((value,key)=>{data[key]=value;});
    const {error}=await db.from("leads").insert({...data,property});
    setBusy(false);
    if(error) return setMsg(t("Could not send. Check your details and try again.","भेजा नहीं जा सका। विवरण जाँचकर दोबारा प्रयास करें।"));
    form.reset(); setMsg(t("Inquiry sent.","पूछताछ भेज दी गई।"));
  }
  return <form onSubmit={send} className="grid gap-3">
    <input className="input" name="name" required maxLength={80} placeholder={t("Name","नाम")}/>
    <input className="input" name="phone" type="tel" required pattern="[0-9+ ]{10,15}" placeholder={t("Phone","फ़ोन")}/>
    <textarea className="input" name="message" maxLength={1000} placeholder={t("What are you looking for?","आप क्या खोज रहे हैं?")}/>
    <button className="btn" disabled={busy}>{t("Send inquiry","पूछताछ भेजें")}</button>
    <p role="status">{msg}</p>
  </form>;
}
