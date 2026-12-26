
"use client";

import { useEffect, useState, FormEvent } from "react";
import { db, Property, TYPES } from "@/lib/data";

export default function Admin() {
  const [ok, setOk] = useState(false);
  const [rows, setRows] = useState<Property[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [edit, setEdit] = useState<Partial<Property>>({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [advanced, setAdvanced] = useState(false);

  async function load() {
    if (!db) return;
    const { data: { user } } = await db.auth.getUser();
    if (!user) return setOk(false);

    const { data: admin } = await db.rpc("is_admin");
    if (!admin) {
      setOk(false);
      setMsg("This account is not an admin.");
      return;
    }

    setOk(true);
    const { data } = await db.from("properties")
      .select("*").order("created_at", { ascending: false });
    setRows(data ?? []);

    const { data: leadData } = await db.from("leads")
      .select("*").order("created_at", { ascending: false });
    setLeads(leadData ?? []);
  }

  useEffect(() => { load(); }, []);

  if (!db) return <main className="wrap py-12">Supabase connection missing.</main>;

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const { error } = await db!.auth.signInWithPassword({
      email: String(f.get("email")),
      password: String(f.get("password"))
    });
    setMsg(error?.message ?? "Login successful");
    await load();
  }

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setBusy(true);
    setMsg("");

    try {
      const images = String(f.get("images") ?? "")
        .split("\n").map(s => s.trim()).filter(Boolean);

      for (const file of f.getAll("files") as File[]) {
        if (!file.size) continue;
        const path = `${crypto.randomUUID()}.${file.name.split(".").pop()}`;
        const { error } = await db!.storage.from("properties").upload(path, file);
        if (error) throw error;
        images.push(
          db!.storage.from("properties").getPublicUrl(path).data.publicUrl
        );
      }

      const s = (k: string) => String(f.get(k) ?? "").trim();

      const row = {
        title: s("title"),
        title_hi: s("title_hi"),
        type: s("type"),
        location: s("location"),
        price: Number(s("price")),
        area: Number(s("area")),
        description: s("description"),
        description_hi: s("description_hi"),
        video_url: s("video_url"),
        rera: s("rera"),
        is_demo: f.has("is_demo"),
        images
      };

      const { error } = edit.id
        ? await db!.from("properties").update(row).eq("id", edit.id)
        : await db!.from("properties").insert(row);

      if (error) throw error;

      setEdit({});
      setAdvanced(false);
      form.reset();
      setMsg("Property saved successfully!");
      await load();
    } catch (error) {
      setMsg("Error: " + (error as Error).message);
    }

    setBusy(false);
  }

  async function remove(id: string) {
    if (!confirm("Are you sure you want to delete this property?")) return;
    const { error } = await db!.from("properties").delete().eq("id", id);
    setMsg(error?.message ?? "Property deleted.");
    await load();
  }

  if (!ok) {
    return (
      <main className="wrap grid max-w-sm gap-4 py-16">
        <h1 className="text-3xl font-bold">Admin Login</h1>
        <p className="text-gold">Property Management Dashboard</p>
        <form onSubmit={login} className="grid gap-3">
          <input className="input" name="email" type="email" required placeholder="Email address"/>
          <input className="input" name="password" type="password" required placeholder="Password"/>
          <button className="btn">Sign In</button>
        </form>
        <p role="status">{msg}</p>
      </main>
    );
  }

  return (
    <main className="wrap py-8 space-y-8">
      <header className="flex flex-wrap justify-between items-center gap-4 border-b border-gold/30 pb-5">
        <div>
          <p className="text-gold text-sm tracking-widest">HIGHFLY REAL ESTATE</p>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="opacity-70">Manage your property business</p>
        </div>
        <button className="btn" onClick={async () => {
          await db!.auth.signOut();
          setOk(false);
        }}>Sign Out</button>
      </header>

      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-gold/30 p-5">
          <p className="opacity-70">Total Properties</p>
          <h2 className="text-3xl font-bold text-gold">{rows.length}</h2>
        </div>
        <div className="rounded-xl border border-gold/30 p-5">
          <p className="opacity-70">Total Inquiries</p>
          <h2 className="text-3xl font-bold text-gold">{leads.length}</h2>
        </div>
      </section>

      <section className="rounded-2xl border border-gold/30 p-4 sm:p-6 space-y-5">
        <div>
          <p className="text-gold text-sm">PROPERTY MANAGEMENT</p>
          <h2 className="text-2xl font-bold">
            {edit.id ? "Edit Property" : "Add New Property"}
          </h2>
          <p className="opacity-70 text-sm">Enter your property details below.</p>
        </div>

        <form onSubmit={save} className="grid gap-4">
          <h3 className="font-semibold text-gold">01. Basic Information</h3>

          <label className="grid gap-1">
            Property Name *
            <input className="input" name="title" required placeholder="e.g. Vistarak Avenue" defaultValue={edit.title ?? ""}/>
          </label>

          <label className="grid gap-1">
            Property Category *
            <select className="input" name="type" defaultValue={edit.type ?? "plot"}>
              {TYPES.map(t => <option key={t} value={t}>{t.toUpperCase()}</option>)}
            </select>
          </label>

          <label className="grid gap-1">
            Location *
            <input className="input" name="location" required placeholder="Area, City" defaultValue={edit.location ?? ""}/>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-1">
              Price (₹) *
              <input className="input" name="price" type="number" min="0" required placeholder="29950" defaultValue={edit.price ?? ""}/>
            </label>
            <label className="grid gap-1">
              Area *
              <input className="input" name="area" type="number" min="0" required placeholder="100" defaultValue={edit.area ?? ""}/>
            </label>
          </div>

          <label className="grid gap-1">
            Description *
            <textarea className="input" name="description" required rows={4} placeholder="Describe your property..." defaultValue={edit.description ?? ""}/>
          </label>

          <h3 className="font-semibold text-gold">02. Property Gallery</h3>

          <label className="grid gap-2 rounded-xl border border-dashed border-gold/50 p-4">
            <span className="font-medium">Upload Property Photos</span>
            <span className="text-sm opacity-70">Select multiple JPG, PNG or WEBP images</span>
            <input name="files" type="file" accept="image/jpeg,image/png,image/webp" multiple/>
          </label>

          <label className="grid gap-1">
            Existing / External Image URLs
            <textarea className="input" name="images" rows={3} placeholder="Paste one image URL per line" defaultValue={edit.images?.join("\n") ?? ""}/>
          </label>

          <button
            type="button"
            className="rounded-lg border border-gold/40 p-3 text-left font-semibold"
            onClick={() => setAdvanced(!advanced)}
          >
            {advanced ? "− Hide Advanced Details" : "+ Advanced Details"}
          </button>

          {advanced && (
            <div className="grid gap-4 rounded-xl bg-black/5 p-4">
              <h3 className="font-semibold text-gold">03. Advanced Information</h3>

              <label className="grid gap-1">
                Property Name (Hindi)
                <input className="input" name="title_hi" placeholder="प्रॉपर्टी का नाम" defaultValue={edit.title_hi ?? ""}/>
              </label>

              <label className="grid gap-1">
                Description (Hindi)
                <textarea className="input" name="description_hi" rows={3} placeholder="हिंदी में जानकारी" defaultValue={edit.description_hi ?? ""}/>
              </label>

              <label className="grid gap-1">
                RERA Number
                <input className="input" name="rera" placeholder="Verified RERA number" defaultValue={edit.rera ?? ""}/>
              </label>

              <label className="grid gap-1">
                Video URL
                <input className="input" name="video_url" placeholder="YouTube video link" defaultValue={edit.video_url ?? ""}/>
              </label>

              <label className="flex gap-2 items-center">
                <input type="checkbox" name="is_demo" defaultChecked={edit.is_demo ?? false}/>
                Demo Listing
              </label>
            </div>
          )}

          <button className="btn w-full" disabled={busy}>
            {busy ? "Saving..." : edit.id ? "Update Property" : "Save Property"}
          </button>

          {edit.id && (
            <button type="button" className="border rounded-lg p-3" onClick={() => {
              setEdit({});
              setAdvanced(false);
            }}>Cancel Editing</button>
          )}

          <p role="status" className="text-gold">{msg}</p>
        </form>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold">Your Properties</h2>
        {rows.length === 0 && <p className="opacity-70">No properties added yet.</p>}
        {rows.map(p => (
          <div key={p.id} className="rounded-xl border border-gold/30 p-4 flex flex-wrap gap-3 items-center">
            <div className="mr-auto">
              <p className="font-semibold">{p.title}</p>
              <p className="text-sm opacity-70">{p.location} · {p.type}</p>
            </div>
            <button className="text-gold" onClick={() => {
              setEdit(p);
              setAdvanced(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}>Edit</button>
            <button className="text-red-500" onClick={() => remove(p.id)}>Delete</button>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold">Customer Inquiries</h2>
        {leads.length === 0 && <p className="opacity-70">No inquiries yet.</p>}
        {leads.map(l => (
          <div key={l.id} className="rounded-xl border border-gold/30 p-4">
            <p className="font-semibold">{l.name}</p>
            <a className="text-gold" href={`tel:${l.phone}`}>{l.phone}</a>
            <p className="text-sm mt-1">{l.property} {l.message}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
