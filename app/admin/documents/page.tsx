"use client";
import Link from "next/link";
import { useEffect, useState, FormEvent } from "react";
import { db } from "@/lib/data";
import { BUCKET, CATEGORIES, Doc, Township } from "@/lib/documents";
type ManagedDoc = Doc & { issued_on?: string | null; issuing_authority?: string | null; reference_number?: string | null; verification_url?: string | null };
export default function ManageDocuments(){
  const [ok,setOk]=useState<boolean|null>(null),[towns,setTowns]=useState<Township[]>([]),[town,setTown]=useState(""),[docs,setDocs]=useState<ManagedDoc[]>([]),[edit,setEdit]=useState<ManagedDoc|null>(null),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false);
  useEffect(()=>{(async()=>{
    if(!db) return setOk(false);
    const {data}=await db.rpc("is_admin"); setOk(!!data);
    if(data) setTowns((await db.from("properties").select("id,title").order("title")).data??[]);
  })()},[]);
  async function load(id:string){
    if(!db||!id) return setDocs([]);
    const {data,error}=await db.from("township_documents").select("*").eq("township_id",id).order("created_at");
    if(error) setMsg(error.message);
    setDocs((data as Doc[])??[]);
  }
  async function save(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); if(!db) return;
    const form=e.currentTarget, f=new FormData(form), file=f.get("file") as File;
    if(!edit&&!file.size) return setMsg("Choose a PDF file.");
    if(file.size&&(file.type!=="application/pdf"||file.size>20971520)) return setMsg("Only PDF files up to 20 MB are allowed.");
    setBusy(true);
    const files=db.storage.from(BUCKET); let path=edit?.file_path??"", added="";
    try{
      if(file.size){
        setMsg("Uploading PDF…");
        added=path=`${town}/${crypto.randomUUID()}.pdf`;
        const {error}=await files.upload(path,file,{contentType:"application/pdf"});
        if(error){ added=""; throw error; }
      }
      setMsg("Saving details…");
      const verificationUrl=String(f.get("verification_url")??"").trim();
      if(verificationUrl && !(verificationUrl.startsWith("https://") || verificationUrl.startsWith("http://"))) throw new Error("Verification link must start with http:// or https://");
      const row={township_id:town,category:String(f.get("category")),title:String(f.get("title")).trim(),file_path:path,published:f.has("published"),issued_on:String(f.get("issued_on")??"")||null,issuing_authority:String(f.get("issuing_authority")??"").trim()||null,reference_number:String(f.get("reference_number")??"").trim()||null,verification_url:verificationUrl||null};
      const {error}=edit?await db.from("township_documents").update(row).eq("id",edit.id).select().single():await db.from("township_documents").insert(row);
      if(error) throw error;
      let note="Saved successfully.";
      if(edit&&added){ const r=await files.remove([edit.file_path]); if(r.error) note="Saved, but the old file could not be removed from Storage."; }
      setEdit(null); form.reset(); setMsg(note); await load(town);
    }catch(x){
      if(added) await files.remove([added]);
      setMsg(`Not saved: ${(x as Error).message}`);
    }
    setBusy(false);
  }
  async function toggle(d:Doc){
    const {error}=await db!.from("township_documents").update({published:!d.published}).eq("id",d.id).select().single();
    setMsg(error?error.message:d.published?"Unpublished.":"Published."); load(town);
  }
  async function remove(d:Doc){
    if(!confirm(`Delete "${d.title}"?`)) return;
    const {error}=await db!.from("township_documents").delete().eq("id",d.id);
    if(error) return setMsg(error.message);
    const r=await db!.storage.from(BUCKET).remove([d.file_path]);
    setMsg(r.error?"Record deleted, but the file remains in Storage.":"Deleted."); setEdit(null); load(town);
  }
  async function preview(d:Doc){
    const w=window.open("","_blank");
    const {data,error}=await db!.storage.from(BUCKET).createSignedUrl(d.file_path,600);
    if(data&&w) w.location.href=data.signedUrl; else { w?.close(); setMsg(error?.message??"Allow pop-ups to preview."); }
  }
  if(ok===null) return <p className="wrap py-10">Checking access…</p>;
  if(!ok) return <p className="wrap py-10"><Link href="/admin" className="text-gold underline">Sign in as admin</Link> to manage documents.</p>;
  return <div className="wrap py-10">
    <h1 className="mb-4 text-3xl">Township Documents Management</h1>
    <select className="input max-w-md" aria-label="Township" value={town} disabled={busy} onChange={e=>{setTown(e.target.value);setEdit(null);setMsg("");load(e.target.value)}}>
      <option value="">Select Township</option>{towns.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select>
    {!towns.length&&<p className="mt-3">No projects found.</p>}
    <p role="status" className="my-3 text-gold">{msg}</p>
    {town&&<form key={edit?.id??"new"} onSubmit={save} className="grid gap-3 border border-gold/30 p-5 sm:grid-cols-2">
      <select name="category" className="input" aria-label="Category" defaultValue={edit?.category}>{CATEGORIES.map(c=><option key={c[0]} value={c[0]}>{c[1]}</option>)}</select>
      <input name="title" className="input" required maxLength={150} placeholder="Document title" defaultValue={edit?.title}/>
      <label>{edit?"Replace PDF (optional)":"PDF file (max 20 MB)"}<input name="file" type="file" accept="application/pdf" className="mt-1 block w-full"/></label>
      <input name="issued_on" type="date" className="input" aria-label="Issue date" defaultValue={edit?.issued_on??""} placeholder="Issue date"/>
      <input name="issuing_authority" className="input" maxLength={180} placeholder="Issuing authority (optional)" defaultValue={edit?.issuing_authority??""}/>
      <input name="reference_number" className="input" maxLength={120} placeholder="Reference number (optional)" defaultValue={edit?.reference_number??""}/>
      <input name="verification_url" type="url" className="input" maxLength={500} placeholder="Official verification URL (optional)" defaultValue={edit?.verification_url??""}/>
      <label><input type="checkbox" name="published" defaultChecked={edit?.published}/> Published</label>
      <button className="btn" disabled={busy}>{busy?"Please wait…":edit?"Update document":"Upload document"}</button>
      {edit&&<button type="button" disabled={busy} onClick={()=>setEdit(null)}>Cancel edit</button>}
    </form>}
    {docs.map(d=><div key={d.id} className="flex flex-wrap items-center gap-4 border-b border-gold/30 py-3">
      <span className="mr-auto">{d.title} <span className="text-neutral-400">({CATEGORIES.find(c=>c[0]===d.category)?.[1]}, {d.published?"Published":"Draft"})</span></span>
      <button onClick={()=>preview(d)}>Preview</button><button disabled={busy} onClick={()=>setEdit(d)}>Edit / Replace</button><button disabled={busy} onClick={()=>toggle(d)}>{d.published?"Unpublish":"Publish"}</button><button disabled={busy} className="text-red-400" onClick={()=>remove(d)}>Delete</button>
    </div>)}
  </div>;
}
