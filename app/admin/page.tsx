"use client";
import { useEffect, useState, FormEvent } from "react";
import { db, Property, TYPES } from "@/lib/data";
import { isMapsUrl } from "@/lib/maps";
export default function Admin(){
  const [ok,setOk]=useState(false),[rows,setRows]=useState<Property[]>([]),[leads,setLeads]=useState<any[]>([]),[edit,setEdit]=useState<Partial<Property>>({}),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
  async function load(){
    if(!db) return;
    const {data:{user}}=await db.auth.getUser(); if(!user) return setOk(false);
    const {data:admin}=await db.rpc("is_admin"); if(!admin) return setMsg("This account is not an admin.");
    setOk(true);
    setRows((await db.from("properties").select("*").order("created_at",{ascending:false})).data??[]);
    setLeads((await db.from("leads").select("*").order("created_at",{ascending:false})).data??[]);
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
        const path=`${crypto.randomUUID()}.${file.name.split(".").pop()}`;
        const {error}=await db!.storage.from("properties").upload(path,file); if(error) throw error;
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
  async function remove(id:string){
    if(!confirm("Delete this property?")) return;
    const {error}=await db!.from("properties").delete().eq("id",id); setMsg(error?.message??"Deleted."); load();
  }
  if(!ok) return <form onSubmit={login} className="wrap grid max-w-sm gap-3 py-12"><h1 className="text-3xl">Admin sign in</h1><input className="input" name="email" type="email" required placeholder="Email"/><input className="input" name="password" type="password" required placeholder="Password"/><button className="btn">Sign in</button><p>{msg}</p></form>;
  return <div className="wrap py-10"><div className="mb-8 flex flex-wrap items-center justify-between gap-3"><div className="flex flex-wrap gap-3"><a href="/admin" className="btn">Properties Management</a><a href="/admin/documents" className="btn">Township Documents Management</a><a href="/admin/knowledge" className="btn">Knowledge Hub Review</a></div><button className="text-gold" onClick={async()=>{await db!.auth.signOut();setOk(false)}}>Sign out</button></div>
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
    {rows.map(p=><div key={p.id} className="flex gap-4 border-b border-gold/30 py-2"><span className="mr-auto">{p.title}{p.is_demo&&" (demo)"}</span><button onClick={()=>{setEdit(p);scrollTo(0,0)}}>Edit</button><button className="text-red-400" onClick={()=>remove(p.id)}>Delete</button></div>)}
    <h2 className="mt-10 text-2xl">Leads</h2>{leads.map(l=><p key={l.id} className="border-b border-gold/30 py-2">{l.name}, <a href={`tel:${l.phone}`}>{l.phone}</a> {l.property} {l.message}</p>)}
  </div>;
}
