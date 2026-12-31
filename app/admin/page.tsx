"use client";
import { useEffect, useState, FormEvent } from "react";
import { db, Property, TYPES } from "@/lib/data";
import { isMapsUrl } from "@/lib/maps";
type ThemeChoice = "system" | "light" | "dark";
export default function Admin(){
  const [ok,setOk]=useState(false),[rows,setRows]=useState<Property[]>([]),[leads,setLeads]=useState<any[]>([]),[edit,setEdit]=useState<Partial<Property>>({}),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
  const [choice,setChoice]=useState<ThemeChoice>("system"),[systemDark,setSystemDark]=useState(false);
  useEffect(()=>{
    const saved=window.localStorage.getItem("mesothing-theme")||window.localStorage.getItem("mesothing-admin-theme") as ThemeChoice|null;
    if(saved==="system"||saved==="light"||saved==="dark") setChoice(saved);
    const media=window.matchMedia("(prefers-color-scheme: dark)");
    const update=()=>{setSystemDark(media.matches);if((window.localStorage.getItem("mesothing-theme")||window.localStorage.getItem("mesothing-admin-theme")||"system")==="system") document.documentElement.dataset.theme=media.matches?"dark":"light";};
    update(); media.addEventListener?.("change",update);
    return ()=>media.removeEventListener?.("change",update);
  },[]);
  const dark=choice==="dark"||(choice==="system"&&systemDark);
  const colors=dark?{bg:"#0D1420",panel:"rgba(25,36,53,.92)",text:"#F4F6FA",muted:"#A9B5C5",accent:"#D2AD68",soft:"rgba(210,173,104,.12)",border:"rgba(210,173,104,.22)"}:{bg:"#F4F7FB",panel:"#FFFFFF",text:"#17263B",muted:"#718096",accent:"#142B4A",soft:"#E5EDF7",border:"#DCE5F0"};
  const cardStyle={background:colors.panel,border:"1px solid "+colors.border,borderRadius:18,boxShadow:dark?"0 16px 42px rgba(0,0,0,.22)":"0 16px 42px rgba(20,43,74,.07)"};
  function setTheme(value:ThemeChoice){setChoice(value);window.localStorage.setItem("mesothing-theme",value);document.documentElement.dataset.theme=(value==="dark"||(value==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches))?"dark":"light";}
  async function load(){
    if(!db) return;
    const {data:{user}}=await db.auth.getUser(); if(!user) return setOk(false);
    const {data:admin}=await db.rpc("is_admin"); if(!admin) return setMsg("This account is not an admin.");
    setOk(true);
    setRows((await db.from("properties").select("*").order("created_at",{ascending:false})).data??[]);
    setLeads((await db.from("leads").select("*").order("created_at",{ascending:false})).data??[]);
  }
  useEffect(()=>{load()},[]);
  const themeControl=<div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
    {(["system","light","dark"] as ThemeChoice[]).map(item=><button key={item} type="button" onClick={()=>setTheme(item)} aria-pressed={choice===item} style={{border:choice===item?"2px solid "+colors.accent:"1px solid "+colors.border,borderRadius:11,padding:"8px 11px",background:choice===item?colors.soft:"transparent",color:colors.text,fontSize:12,fontWeight:700,cursor:"pointer"}}>{item==="system"?"◐":item==="light"?"☀":"☾"} {item[0].toUpperCase()+item.slice(1)}</button>)}
  </div>;
  const shell:React.CSSProperties={minHeight:"100vh",background:colors.bg,color:colors.text,padding:"22px 0 48px",transition:"background .25s ease,color .25s ease"};
  if(!db) return <main style={shell}><p className="wrap py-12">Add the Supabase variables to use the dashboard (see README).</p></main>;
  async function login(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); const f=new FormData(e.currentTarget);
    const {error}=await db!.auth.signInWithPassword({email:String(f.get("email")),password:String(f.get("password"))});
    setMsg(error?.message??""); load();
  }
  async function save(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); const form=e.currentTarget, f=new FormData(form); setBusy(true); setMsg("");
    try{
      const images=String(f.get("images")).split("\\n").map(s=>s.trim()).filter(Boolean);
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
  const fieldStyle:React.CSSProperties={background:dark?"#172436":"#FFFFFF",color:colors.text,border:"1px solid "+colors.border,borderRadius:10,padding:"12px",width:"100%",minWidth:0};
  if(!ok) return <main style={shell}><div className="wrap" style={{maxWidth:520}}>
    <header style={{...cardStyle,padding:18,marginBottom:18,display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}><div><div style={{fontSize:22,fontWeight:800,color:colors.accent}}>meSothing</div><div style={{fontSize:10,letterSpacing:2,color:colors.muted}}>PROPERTY, SIMPLIFIED</div></div>{themeControl}</header>
    <form onSubmit={login} style={{...cardStyle,padding:24,display:"grid",gap:13}}><div><p style={{color:colors.accent,fontSize:11,fontWeight:800,letterSpacing:2}}>SECURE WORKSPACE</p><h1 style={{fontSize:28,margin:"5px 0"}}>Admin sign in</h1><p style={{color:colors.muted,fontSize:13}}>Sign in to manage properties and client enquiries.</p></div><input style={fieldStyle} name="email" type="email" required placeholder="Email"/><input style={fieldStyle} name="password" type="password" required placeholder="Password"/><button className="btn">Sign in</button><p role="status" style={{color:colors.accent}}>{msg}</p></form>
  </div></main>;
  return <main style={shell}><div className="wrap">
    <header style={{...cardStyle,padding:18,display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}><div><div style={{fontSize:22,fontWeight:800,color:colors.accent}}>meSothing</div><div style={{fontSize:10,letterSpacing:2,color:colors.muted}}>YOUR PROPERTY WORKSPACE</div></div><div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>{themeControl}<button style={{color:colors.accent,fontWeight:700}} onClick={async()=>{await db!.auth.signOut();setOk(false)}}>Sign out</button></div></header>
    <div style={{margin:"24px 0"}}><p style={{color:colors.accent,fontSize:11,fontWeight:800,letterSpacing:2}}>WORKSPACE OVERVIEW</p><h1 style={{fontSize:30,margin:"5px 0"}}>Manage your properties</h1><p style={{color:colors.muted,fontSize:13}}>Add listings, update details and review client enquiries.</p></div>
    <section style={{...cardStyle,padding:20,marginBottom:20}}><h2 style={{fontSize:22}}>{edit.id?"Edit property":"Add property"}</h2><p role="status" style={{color:colors.accent,minHeight:22}}>{msg}</p>
    <form key={edit.id??"new"} onSubmit={save} className="my-4 grid gap-3 sm:grid-cols-2">
      {(["title","title_hi","location","price","area","video_url","rera","address","map_url"] as const).map(k=><input key={k} name={k} style={fieldStyle} placeholder={k==="rera"?"RERA no. (verified only, else blank)":k==="address"?"Complete property address":k==="map_url"?"Google Maps URL (https://...)":k} defaultValue={edit[k]??""} required={["title","location","price","area"].includes(k)} type={k==="price"||k==="area"?"number":"text"} min={0}/>)}
      <select name="type" style={fieldStyle} defaultValue={edit.type}>{TYPES.map(x=><option key={x}>{x}</option>)}</select>
      <textarea name="description" style={fieldStyle} placeholder="description" required defaultValue={edit.description}/><textarea name="description_hi" style={fieldStyle} placeholder="description (Hindi)" defaultValue={edit.description_hi}/>
      <textarea name="images" style={fieldStyle} placeholder="Image URLs, one per line (delete a line to remove)" defaultValue={edit.images?.join("\\n")}/>
      <input name="files" type="file" accept="image/jpeg,image/png,image/webp" multiple/>
      <label style={{color:colors.text}}><input name="is_demo" type="checkbox" defaultChecked={edit.is_demo}/> Demo listing</label>
      <button className="btn" disabled={busy}>{busy?"Saving...":"Save property"}</button><button type="button" onClick={()=>setEdit({})} style={{color:colors.accent}}>Clear</button>
    </form></section>
    <section style={{...cardStyle,padding:20,marginBottom:20}}><h2 style={{fontSize:22,marginBottom:12}}>Your properties <span style={{color:colors.muted,fontSize:13}}>({rows.length})</span></h2>
    {rows.length===0?<p style={{color:colors.muted}}>No properties added yet.</p>:rows.map(p=><div key={p.id} style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap",borderBottom:"1px solid "+colors.border,padding:"12px 0"}}><span style={{marginRight:"auto",fontWeight:650}}>{p.title}{p.is_demo&&" (demo)"}</span><button style={{color:colors.accent}} onClick={()=>{setEdit(p);scrollTo(0,0)}}>Edit</button><button style={{color:"#DC6B6B"}} onClick={()=>remove(p.id)}>Delete</button></div>)}</section>
    <section style={{...cardStyle,padding:20}}><h2 style={{fontSize:22,marginBottom:12}}>Client enquiries <span style={{color:colors.muted,fontSize:13}}>({leads.length})</span></h2>
    {leads.length===0?<p style={{color:colors.muted}}>No enquiries yet.</p>:leads.map(l=><p key={l.id} style={{borderBottom:"1px solid "+colors.border,padding:"12px 0"}}>{l.name}, <a style={{color:colors.accent}} href={`tel:${l.phone}`}>{l.phone}</a> {l.property} {l.message}</p>)}</section>
  </div></main>;
}
