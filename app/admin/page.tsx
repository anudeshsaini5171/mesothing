"use client";
import { useEffect, useState, FormEvent } from "react";
import { db, Property, TYPES } from "@/lib/data";
import { isMapsUrl } from "@/lib/maps";
import ThemeSelector from "@/components/ThemeSelector";
async function optimizePropertyImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || typeof createImageBitmap === "undefined") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) { bitmap.close(); return file; }
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.82));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\\.[^.]+$/, "") + ".webp", { type: "image/webp", lastModified: Date.now() });
  } catch { return file; }
}

export default function Admin(){
  const [ok,setOk]=useState(false),[rows,setRows]=useState<Property[]>([]),[leads,setLeads]=useState<any[]>([]),[profiles,setProfiles]=useState<any[]>([]),[documents,setDocuments]=useState<any[]>([]),[edit,setEdit]=useState<Partial<Property>>({}),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
  async function load(){
    if(!db) return;
    const {data:{user}}=await db.auth.getUser(); if(!user) return setOk(false);
    const {data:admin}=await db.rpc("is_admin"); if(!admin) return setMsg("This account is not an admin.");
    setOk(true);
    setRows((await db.from("properties").select("*").order("created_at",{ascending:false})).data??[]);
    setLeads((await db.from("leads").select("*").order("created_at",{ascending:false})).data??[]);
    setProfiles((await db.from("member_profiles").select("*").order("created_at",{ascending:false})).data??[]);
    setDocuments((await db.from("property_documents").select("*").order("created_at",{ascending:false})).data??[]);
  }
  useEffect(()=>{load()},[]);
  if(!db) return <p className="wrap py-12">Add the Supabase variables to use the dashboard (see README).</p>;
  async function login(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); const f=new FormData(e.currentTarget);
    const {error}=await db!.auth.signInWithPassword({email:String(f.get("email")),password:String(f.get("password"))});
    setMsg(error?.message??""); load();
  }
  async function save(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); const form=e.currentTarget, f=new FormData(form); setBusy(true); setMsg("");
    try{
      const images=String(f.get("images")).split("\n").map(s=>s.trim()).filter(Boolean);
      for(const file of f.getAll("files") as File[]){
        if(!file.size) continue;
        const optimized = await optimizePropertyImage(file);
        const extension = optimized.name.split(".").pop() || "webp";
        const path = crypto.randomUUID() + "." + extension;
        const {error}=await db!.storage.from("properties").upload(path,optimized,{contentType:optimized.type || file.type,cacheControl:"31536000",upsert:false}); if(error) throw error;
        images.push(db!.storage.from("properties").getPublicUrl(path).data.publicUrl);
      }
      const s=(k:string)=>String(f.get(k)??"").trim();
      if(s("map_url")&&!isMapsUrl(s("map_url"))) throw new Error("Enter a valid Google Maps link starting with https://");
      const row={title:s("title"),title_hi:s("title_hi"),type:s("type"),location:s("location"),price:+s("price"),area:+s("area"),description:s("description"),description_hi:s("description_hi"),video_url:s("video_url"),rera:s("rera"),address:s("address"),map_url:s("map_url"),is_demo:f.has("is_demo"),images};
      const {error}=edit.id?await db!.from("properties").update(row).eq("id",edit.id):await db!.from("properties").insert(row);
      if(error) throw error;
      setEdit({}); form.reset(); setMsg("Saved."); await load();
    }catch(x){setMsg(`Not saved: ${(x as Error).message}`)}
    setBusy(false);
  }
  async function moderateProfile(user_id:string,role_status:"approved"|"rejected"){const {error}=await db!.from("member_profiles").update({role_status}).eq("user_id",user_id);setMsg(error?.message??"Partner application updated.");await load();}
  async function moderateListing(id:string,listing_status:"approved"|"rejected"){const {error}=await db!.from("properties").update({listing_status}).eq("id",id);setMsg(error?.message??"Listing review updated.");await load();}
  async function moderateDocument(id:string,verification_status:"approved"|"rejected",admin_note=""){const {error}=await db!.from("property_documents").update({verification_status,admin_note}).eq("id",id);setMsg(error?.message??"Document review updated.");await load();}
  async function remove(id:string){
    if(!confirm("Delete this property?")) return;
    const {error}=await db!.from("properties").delete().eq("id",id); setMsg(error?.message??"Deleted."); load();
  }
  if(!ok) return <form onSubmit={login} className="wrap grid max-w-sm gap-3 py-12"><h1 className="text-3xl">Admin sign in</h1><input className="input" name="email" type="email" required placeholder="Email"/><input className="input" name="password" type="password" required placeholder="Password"/><button className="btn">Sign in</button><p>{msg}</p></form>;
  return <div className="wrap admin-workspace py-10"><div className="mb-8 flex flex-wrap items-center justify-between gap-5"><ThemeSelector /><button className="text-gold" onClick={async()=>{await db!.auth.signOut();setOk(false)}}>Sign out</button></div>
    <h1 className="text-3xl">{edit.id?"Edit property":"Add property"}</h1><p role="status" className="text-gold">{msg}</p>
    <form key={edit.id??"new"} onSubmit={save} className="my-4 grid gap-3 sm:grid-cols-2">
      {(["title","title_hi","location","price","area","video_url","rera","address","map_url"] as const).map(k=><input key={k} name={k} className="input" placeholder={k==="rera"?"RERA no. (verified only, else blank)":k==="address"?"Complete property address":k==="map_url"?"Google Maps URL (https://...)":k} defaultValue={edit[k]??""} required={["title","location","price","area"].includes(k)} type={k==="price"||k==="area"?"number":"text"} min={0}/>)}
      <select name="type" className="input" defaultValue={edit.type}>{TYPES.map(x=><option key={x}>{x}</option>)}</select>
      <textarea name="description" className="input" placeholder="description" required defaultValue={edit.description}/><textarea name="description_hi" className="input" placeholder="description (Hindi)" defaultValue={edit.description_hi}/>
      <textarea name="images" className="input" placeholder="Image URLs, one per line (delete a line to remove)" defaultValue={edit.images?.join("\n")}/>
      <input name="files" type="file" accept="image/jpeg,image/png,image/webp" multiple/>
      <label><input name="is_demo" type="checkbox" defaultChecked={edit.is_demo}/> Demo listing</label>
      <button className="btn" disabled={busy}>Save property</button><button type="button" onClick={()=>setEdit({})}>Clear</button>
    </form>
    <section className="my-10"><h2 className="mb-4 text-2xl">Partner applications</h2>{profiles.map(p=><div key={p.user_id} className="flex flex-wrap items-center gap-3 border-b border-gold/30 py-3"><span className="mr-auto">{p.full_name} · {p.role} · {p.phone} · {p.role_status}</span>{p.role_status!=="approved"&&<button onClick={()=>moderateProfile(p.user_id,"approved")}>Approve</button>}<button onClick={()=>moderateProfile(p.user_id,"rejected")}>Reject</button></div>)}{!profiles.length&&<p>No partner applications.</p>}</section>
    <section className="my-10"><h2 className="mb-4 text-2xl">Listing verification</h2>{rows.filter(p=>(p as any).listing_status==="pending"||(p as any).listing_status==="rejected").map(p=><div key={p.id} className="flex flex-wrap items-center gap-3 border-b border-gold/30 py-3"><span className="mr-auto">{p.title} · {p.location} · {(p as any).listing_status}</span><button onClick={()=>moderateListing(p.id,"approved")}>Approve</button><button onClick={()=>moderateListing(p.id,"rejected")}>Reject</button></div>)}{!rows.some(p=>(p as any).listing_status==="pending")&&<p>No pending listings.</p>}</section>
    <section className="my-10"><h2 className="mb-4 text-2xl">Document verification</h2>{documents.map(d=><div key={d.id} className="flex flex-wrap items-center gap-3 border-b border-gold/30 py-3"><span className="mr-auto">{d.file_name} · {d.document_type} · {d.verification_status}</span><button onClick={async()=>{const {data}=await db!.storage.from("listing-documents").createSignedUrl(d.file_path,60);if(data?.signedUrl)window.open(data.signedUrl,"_blank","noopener,noreferrer")}}>View file</button><button onClick={()=>moderateDocument(d.id,"approved")}>Approve</button><button onClick={()=>moderateDocument(d.id,"rejected")}>Reject</button></div>)}{!documents.length&&<p>No documents submitted.</p>}</section>
    {rows.map(p=><div key={p.id} className="flex gap-4 border-b border-gold/30 py-2"><span className="mr-auto">{p.title}{p.is_demo&&" (demo)"}</span><button onClick={()=>{setEdit(p);scrollTo(0,0)}}>Edit</button><button className="text-red-400" onClick={()=>remove(p.id)}>Delete</button></div>)}
    <h2 className="mt-10 text-2xl">Leads</h2>{leads.map(l=><div key={l.id} className="flex flex-wrap items-center gap-3 border-b border-gold/30 py-3"><span className="mr-auto">{l.name}, <a href={`tel:${l.phone}`}>{l.phone}</a> · {l.property||"General enquiry"} · {l.message}</span><select aria-label={"Assign lead "+l.name} className="input max-w-xs" value={l.assigned_to??""} onChange={async e=>{const {error}=await db!.from("leads").update({assigned_to:e.target.value||null}).eq("id",l.id);setMsg(error?.message??"Lead assignment saved.");await load();}}><option value="">Unassigned</option>{profiles.filter(p=>p.role_status==="approved").map(p=><option key={p.user_id} value={p.user_id}>{p.full_name} · {p.role}</option>)}</select><span className="text-xs text-gold">{l.lead_status??"new"}</span></div>)}
  </div>;
}
