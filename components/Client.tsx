"use client";
import { useState, FormEvent } from "react";
import { db } from "@/lib/data";
export function Lang({hi}:{hi:boolean}){
  return <button className="text-gold" onClick={()=>{document.cookie=`lang=${hi?"en":"hi"};path=/;max-age=31536000`;location.reload()}}>{hi?"English":"हिंदी"}</button>;
}
export function Lead({hi,property="",propertyId=""}:{hi:boolean;property?:string;propertyId?:string}){
  const [msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
  const t=(e:string,h:string)=>hi?h:e;
  async function send(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); const form=e.currentTarget;
    if(!db) return setMsg(t("Form is not connected yet. Please contact us on WhatsApp.","फ़ॉर्म अभी जुड़ा नहीं है। कृपया व्हाट्सऐप पर संपर्क करें।"));
    setBusy(true);
    const fd=new FormData(form);
    const name=String(fd.get("name")||"");
    const phone=String(fd.get("phone")||"");
    const requirement=String(fd.get("requirement")||"");
    const budget=String(fd.get("budget")||"");
    const note=String(fd.get("message")||"");
    const message=[requirement&&`Requirement: ${requirement}`,budget&&`Budget: ${budget}`,note].filter(Boolean).join("\n");
    const {error}=await db.from("leads").insert({name,phone,message,property,property_id:propertyId||null});
    setBusy(false);
    if(error) return setMsg(t("Could not send. Please try again or contact us on WhatsApp.","भेजा नहीं जा सका। दोबारा कोशिश करें या व्हाट्सऐप पर संपर्क करें।"));
    form.reset(); setMsg(t("Thank you! Your enquiry has been received.","धन्यवाद! आपकी पूछताछ हमें मिल गई है।"));
  }
  return <div id="property-enquiry" className="border border-gold/30 bg-white/[.03] p-5 sm:p-7">
    <p className="mb-2 text-xs font-semibold uppercase tracking-[.24em] text-gold">{t("PROPERTY ENQUIRY","प्रॉपर्टी पूछताछ")}</p>
    <h2 className="mb-2 text-2xl font-semibold">{t("Tell us what you're looking for","बताइए, आप कैसी प्रॉपर्टी खोज रहे हैं")}</h2>
    <p className="mb-6 text-sm leading-6 text-neutral-400">{t("Share a few details and our team will get in touch with you.","कुछ जानकारी दें, हमारी टीम आपसे संपर्क करेगी।")}</p>
    <form onSubmit={send} className="grid gap-3">
      <label className="grid gap-1 text-sm text-neutral-300">{t("Your name","आपका नाम")}<input className="input" name="name" required maxLength={80} placeholder={t("Enter your name","अपना नाम लिखें")}/></label>
      <label className="grid gap-1 text-sm text-neutral-300">{t("Mobile number","मोबाइल नंबर")}<input className="input" name="phone" type="tel" required pattern="[0-9+ ]{10,15}" placeholder={t("Enter mobile number","मोबाइल नंबर लिखें")}/></label>
      <label className="grid gap-1 text-sm text-neutral-300">{t("Property requirement","प्रॉपर्टी की ज़रूरत")}<select className="input" name="requirement" defaultValue="" required><option value="" disabled>{t("Select property type","प्रॉपर्टी चुनें")}</option><option>Residential Plot</option><option>Commercial Property</option><option>Township</option><option>Flat / Apartment</option><option>Villa</option><option>Other</option></select></label>
      <label className="grid gap-1 text-sm text-neutral-300">{t("Approx. budget","अनुमानित बजट")}<select className="input" name="budget" defaultValue=""><option value="">{t("Select your budget","बजट चुनें")}</option><option>Below ₹25 Lakh</option><option>₹25–50 Lakh</option><option>₹50 Lakh–₹1 Crore</option><option>Above ₹1 Crore</option><option>Not decided yet</option></select></label>
      <label className="grid gap-1 text-sm text-neutral-300">{t("Additional details (optional)","अन्य जानकारी (ज़रूरी नहीं)")}<textarea className="input min-h-24" name="message" maxLength={700} placeholder={t("Preferred location or any question...","पसंदीदा लोकेशन या कोई सवाल...")}/></label>
      <button className="btn mt-1" disabled={busy}>{busy?t("Sending...","भेज रहे हैं..."):t("Submit enquiry","पूछताछ भेजें")}</button>
      <p role="status" aria-live="polite" className="text-sm text-gold">{msg}</p>
    </form>
  </div>;
}
