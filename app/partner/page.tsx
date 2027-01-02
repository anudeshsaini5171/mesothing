"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/data";
import ThemeSelector from "@/components/ThemeSelector";

type Role = "owner" | "agent" | "builder";
type Listing = { id:string; title:string; type:string; location:string; price:number; area:number; listing_status:string; created_at:string };
type Lead = { id:string; name:string; phone:string; message:string|null; property:string|null; lead_status:string; created_at:string };
type Doc = { id:string; property_id:string; document_type:string; file_name:string; file_path:string; verification_status:string; admin_note:string; created_at:string };
const money=(n:number)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n||0);
const tabs=["Overview","My Properties","Post a Property","Documents","Leads","Performance"] as const;
type Tab=typeof tabs[number];

export default function PartnerDashboard(){
 const [loading,setLoading]=useState(true),[userId,setUserId]=useState(""),[email,setEmail]=useState("");
 const [role,setRole]=useState<Role|null>(null),[roleStatus,setRoleStatus]=useState("pending");
 const [profileName,setProfileName]=useState(""),[phone,setPhone]=useState(""),[company,setCompany]=useState("");
 const [tab,setTab]=useState<Tab>("Overview"),[listings,setListings]=useState<Listing[]>([]),[leads,setLeads]=useState<Lead[]>([]),[docs,setDocs]=useState<Doc[]>([]);
 const [message,setMessage]=useState(""),[busy,setBusy]=useState(false),[selectedProperty,setSelectedProperty]=useState("");
 const [views,setViews]=useState<{property_id:string;count:number}[]>([]);
 const refresh=useCallback(async(uid:string)=>{
  if(!db)return;
  const own=await db.from("properties").select("id,title,type,location,price,area,listing_status,created_at").eq("owner_id",uid).order("created_at",{ascending:false});
  if(own.error){setMessage(own.error.message);return;}
  const ids=(own.data??[]).map(x=>x.id);
  setListings((own.data??[]) as Listing[]);
  const [l,d,v]=await Promise.all([
   db.from("leads").select("id,name,phone,message,property,lead_status,created_at").eq("assigned_to",uid).order("created_at",{ascending:false}),
   db.from("property_documents").select("*").eq("owner_id",uid).order("created_at",{ascending:false}),
   ids.length?db.from("property_views").select("property_id").in("property_id",ids):Promise.resolve({data:[],error:null})
  ]);
  if(l.error)setMessage(l.error.message);else setLeads((l.data??[]) as Lead[]);
  if(d.error)setMessage(d.error.message);else setDocs((d.data??[]) as Doc[]);
  if(v.error)setMessage(v.error.message);else{const counts=new Map<string,number>();(v.data??[]).forEach(x=>counts.set(x.property_id,(counts.get(x.property_id)??0)+1));setViews([...counts].map(([property_id,count])=>({property_id,count})));}
 },[]);
 useEffect(()=>{
  let alive=true;
  async function init(){
   if(!db){setMessage("Supabase is not configured.");setLoading(false);return;}
   const {data:{user},error}=await db.auth.getUser();
   if(error||!user){window.location.href="/login?next=%2Fpartner";return;}
   if(!alive)return;
   setUserId(user.id);setEmail(user.email??"");
   const {data:prof}=await db.from("member_profiles").select("*").eq("user_id",user.id).maybeSingle();
   if(prof){setRole(prof.role as Role);setRoleStatus(prof.role_status??"pending");setProfileName(prof.full_name??"");setPhone(prof.phone??"");setCompany(prof.company_name??"");if(prof.role_status==="approved")await refresh(user.id);}
   setLoading(false);
  }
  void init();return()=>{alive=false;};
 },[refresh]);
 async function saveProfile(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(!db||!userId||!role)return;setBusy(true);setMessage("");
  const {data:existing}=await db.from("member_profiles").select("user_id").eq("user_id",userId).maybeSingle();
  const payload={user_id:userId,role,full_name:profileName.trim(),phone:phone.trim(),company_name:company.trim(),role_status:"pending"};
  const result=existing
   ?await db.from("member_profiles").update({full_name:payload.full_name,phone:payload.phone,company_name:payload.company_name}).eq("user_id",userId)
   :await db.from("member_profiles").insert(payload);
  setBusy(false);if(result.error){setMessage(result.error.message);return;}
  setMessage(roleStatus==="rejected"?"Your application remains rejected. Please contact the admin team.":"Contact details updated. Your application is awaiting admin approval."); 
 }
 async function postProperty(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(!db)return;const form=e.currentTarget;setBusy(true);setMessage("");
  const f=new FormData(form);
  const row={owner_id:userId,title:String(f.get("title")).trim(),type:String(f.get("type")),location:String(f.get("location")).trim(),price:Number(f.get("price")),area:Number(f.get("area")),description:String(f.get("description")).trim(),rera:String(f.get("rera")).trim()||null,listing_status:"pending",is_demo:false};
  const {data,error}=await db.from("properties").insert(row).select("id").single();
  setBusy(false);if(error){setMessage(error.message);return;}
  setMessage("Property submitted for admin verification.");form.reset();await refresh(userId);setSelectedProperty(data.id);setTab("Documents");
 }
 async function uploadDocument(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(!db)return;const form=e.currentTarget,f=new FormData(form),file=f.get("file") as File;
  const propertyId=String(f.get("property_id")),type=String(f.get("document_type"));
  if(!file?.size||!propertyId){setMessage("Choose a property and a document.");return;}
  if(file.size>10*1024*1024){setMessage("File must be 10 MB or smaller.");return;}
  if(!["application/pdf","image/jpeg","image/png","image/webp"].includes(file.type)){setMessage("Only PDF, JPG, PNG or WEBP files are allowed.");return;}
  setBusy(true);setMessage("");
  const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,"_"),path=userId+"/"+propertyId+"/"+crypto.randomUUID()+"-"+safeName;
  const uploaded=await db.storage.from("listing-documents").upload(path,file,{contentType:file.type});
  if(uploaded.error){setBusy(false);setMessage(uploaded.error.message);return;}
  const saved=await db.from("property_documents").insert({property_id:propertyId,owner_id:userId,document_type:type,file_name:file.name,file_path:path});
  setBusy(false);if(saved.error){setMessage(saved.error.message);return;}
  setMessage("Document uploaded securely for admin verification.");form.reset();await refresh(userId);
 }
 async function updateLead(id:string,status:string){
  if(!db)return;const {error}=await db.from("leads").update({lead_status:status}).eq("id",id);
  setMessage(error?.message??"Lead status updated.");await refresh(userId);
 }
 async function openDocument(path:string){
  if(!db)return;const {data,error}=await db.storage.from("listing-documents").createSignedUrl(path,60);
  if(error){setMessage(error.message);return;}window.open(data.signedUrl,"_blank","noopener,noreferrer");
 }
 async function signOut(){if(!db)return;await db.auth.signOut();window.location.href="/";}
 if(loading)return <main className="partner-page"><div className="partner-loading">Opening partner workspace…</div></main>;
 if(!db)return <main className="partner-page"><p>{message}</p></main>;
 if(!role||roleStatus!=="approved")return <main className="partner-page"><section className="partner-onboard">
  <Link href="/" className="partner-brand">meSothing<span>.</span></Link><p className="partner-kicker">PARTNER REGISTRATION</p>
  <h1>{role?"Your partner application":"Join as a property partner."}</h1>
  {roleStatus==="pending"&&role?<><p>Your account type is <b>{role}</b>. Your application is waiting for admin verification. Property posting will unlock after approval.</p><span className="partner-status pending">Approval pending</span></>:roleStatus==="rejected"?<p>Your partner application was not approved. Please contact the admin team for clarification and resubmission.</p>:<p>Choose the account type that matches how you work.</p>}
  <form onSubmit={saveProfile} className="partner-form">
   <label>Account type<select required value={role??""} onChange={e=>setRole(e.target.value as Role)} disabled={!!role&&roleStatus==="pending"}><option value="">Select your role</option><option value="owner">Property Owner</option><option value="agent">Real Estate Agent</option><option value="builder">Builder / Developer</option></select></label>
   <label>Full name<input required value={profileName} onChange={e=>setProfileName(e.target.value)}/></label>
   <label>Mobile number<input required value={phone} onChange={e=>setPhone(e.target.value)} inputMode="tel"/></label>
   <label>Company / Agency (optional)<input value={company} onChange={e=>setCompany(e.target.value)}/></label>
   <p className="partner-muted">Signed in as {email}</p>
   {!role&&<button disabled={busy||!role}>{busy?"Submitting…":"Submit for admin approval"}</button>}
   {roleStatus==="pending"&&role&&<button disabled={busy}>{busy?"Saving…":"Update contact details"}</button>}
   {message&&<p role="status">{message}</p>}
  </form></section></main>;
 const totalViews=views.reduce((s,v)=>s+v.count,0),statusLabel=(s:string)=>s==="approved"?"Approved":s==="rejected"?"Needs changes":s==="pending"?"Under review":"Draft";
 return <main className="partner-page"><div className="partner-wrap">
  <header className="partner-header"><Link href="/" className="partner-brand">meSothing<span>.</span></Link><div className="partner-header-right"><span className="partner-role">{role.toUpperCase()} WORKSPACE</span><ThemeSelector compact/><button className="partner-logout" onClick={signOut}>Sign out</button></div></header>
  <section className="partner-welcome"><div><p className="partner-kicker">PARTNER CONTROL CENTRE</p><h1>Welcome, {profileName||role}.</h1><p>Manage listings, documents, enquiries and property performance in one place.</p></div><span className="partner-role-pill">{role}</span></section>
  <nav className="partner-tabs" aria-label="Partner dashboard sections">{tabs.map(t=><button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>)}</nav>
  {message&&<p className="partner-message" role="status">{message}</p>}
  {tab==="Overview"&&<><section className="partner-stats"><article><span>My listings</span><strong>{listings.length}</strong></article><article><span>Pending review</span><strong>{listings.filter(x=>x.listing_status==="pending").length}</strong></article><article><span>New enquiries</span><strong>{leads.filter(x=>x.lead_status==="new").length}</strong></article><article><span>Property views</span><strong>{totalViews}</strong></article></section><section className="partner-panel"><div className="partner-panel-head"><h2>Recent properties</h2><button onClick={()=>setTab("Post a Property")}>+ Post property</button></div>{listings.slice(0,5).map(p=><div className="partner-row" key={p.id}><div><strong>{p.title}</strong><small>{p.location} · {money(p.price)}</small></div><span className={"partner-status "+p.listing_status}>{statusLabel(p.listing_status)}</span></div>)}{!listings.length&&<p className="partner-empty">You have not posted a property yet.</p>}</section></>}
  {tab==="My Properties"&&<section className="partner-panel"><div className="partner-panel-head"><h2>My properties</h2><button onClick={()=>setTab("Post a Property")}>+ Add property</button></div>{listings.map(p=><div className="partner-row" key={p.id}><div><strong>{p.title}</strong><small>{p.type} · {p.location} · {p.area} · {money(p.price)}</small></div><span className={"partner-status "+p.listing_status}>{statusLabel(p.listing_status)}</span></div>)}{!listings.length&&<p className="partner-empty">No listings yet. Post your first property.</p>}</section>}
  {tab==="Post a Property"&&<section className="partner-panel"><h2>Post a property</h2><p className="partner-muted">New listings remain private until admin approval.</p><form className="partner-form partner-form-grid" onSubmit={postProperty}><label>Property title<input name="title" required maxLength={150}/></label><label>Property type<select name="type"><option value="plot">Residential plot</option><option value="commercial">Commercial</option><option value="township">Township</option><option value="flat">Flat / Apartment</option><option value="villa">Villa</option></select></label><label>Location<input name="location" required maxLength={180}/></label><label>Price (₹)<input name="price" type="number" min="1" required/></label><label>Area<input name="area" type="number" min="1" required/></label><label>RERA number (if applicable)<input name="rera" maxLength={80}/></label><label className="partner-full">Description<textarea name="description" rows={4} required maxLength={3000}/></label><button disabled={busy}>{busy?"Submitting…":"Submit for verification"}</button></form></section>}
  {tab==="Documents"&&<section className="partner-panel"><h2>Property documents</h2><p className="partner-muted">Private storage. Only you and authorised admins can access documents.</p><form className="partner-form partner-form-grid" onSubmit={uploadDocument}><label>Property<select name="property_id" required value={selectedProperty} onChange={e=>setSelectedProperty(e.target.value)}><option value="">Select property</option>{listings.map(p=><option key={p.id} value={p.id}>{p.title}</option>)}</select></label><label>Document type<select name="document_type"><option value="ownership_proof">Ownership proof</option><option value="rera">RERA certificate</option><option value="approval">Government approval</option><option value="identity">Identity proof</option><option value="other">Other</option></select></label><label className="partner-full">Choose file (PDF, JPG, PNG, WEBP · max 10 MB)<input name="file" type="file" accept=".pdf,image/jpeg,image/png,image/webp" required/></label><button disabled={busy||!listings.length}>{busy?"Uploading…":"Upload securely"}</button></form><div className="partner-list">{docs.map(d=><div className="partner-row" key={d.id}><div><strong>{d.file_name}</strong><small>{d.document_type.replaceAll("_"," ")} · {new Date(d.created_at).toLocaleDateString("en-IN")}</small></div><div className="partner-actions"><span className={"partner-status "+d.verification_status}>{d.verification_status}</span><button onClick={()=>openDocument(d.file_path)}>Open</button></div></div>)}{!docs.length&&<p className="partner-empty">No documents uploaded yet.</p>}</div></section>}
  {tab==="Leads"&&<section className="partner-panel"><h2>Leads & enquiries</h2>{leads.map(l=><div className="partner-row partner-lead" key={l.id}><div><strong>{l.name}</strong><small><a href={"tel:"+l.phone}>{l.phone}</a> · {l.property||"Property enquiry"} · {l.message||"No message"}</small></div><select aria-label={"Update status for "+l.name} value={l.lead_status} onChange={e=>updateLead(l.id,e.target.value)}><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="visit_scheduled">Visit scheduled</option><option value="closed">Closed</option><option value="not_interested">Not interested</option></select></div>)}{!leads.length&&<p className="partner-empty">No enquiries assigned yet.</p>}</section>}
  {tab==="Performance"&&<section className="partner-panel"><h2>Property performance</h2><p className="partner-muted">Recorded property detail page visits.</p><div className="partner-stats"><article><span>Total views</span><strong>{totalViews}</strong></article><article><span>Enquiries</span><strong>{leads.length}</strong></article><article><span>Approved listings</span><strong>{listings.filter(x=>x.listing_status==="approved").length}</strong></article></div>{listings.map(p=><div className="partner-row" key={p.id}><div><strong>{p.title}</strong><small>{p.location}</small></div><strong>{views.find(v=>v.property_id===p.id)?.count??0} views</strong></div>)}</section>}
  <footer className="partner-footer"><Link href="/dashboard">Personal dashboard</Link><span>meSothing · Secure partner workspace</span><Link href="/">Back to website</Link></footer>
 </div></main>;
}
