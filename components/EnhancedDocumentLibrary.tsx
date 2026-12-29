"use client";

import { useEffect, useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { db } from "@/lib/data";
import { BUCKET, CATEGORIES, Doc, Township } from "@/lib/documents";

type LibraryDoc = Doc & {
  issued_on?: string | null;
  issuing_authority?: string | null;
  reference_number?: string | null;
  verification_url?: string | null;
  view: string;
};
type Project = Township & { title_hi?: string | null };
type Props = { projects: Project[]; hi: boolean };
const PHONE = "9950646443";

export default function EnhancedDocumentLibrary({ projects, hi }: Props) {
  const [docs, setDocs] = useState<LibraryDoc[]>([]);
  const [project, setProject] = useState("all");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<LibraryDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [origin, setOrigin] = useState("");
  const t = (en: string, hindi: string) => hi ? hindi : en;

  useEffect(() => { setOrigin(window.location.origin); }, []);
  useEffect(() => {
    let active = true;
    async function load() {
      if (!db) { setLoading(false); setError(t("Document library is unavailable until Supabase is connected.", "Supabase कनेक्ट होने तक दस्तावेज़ लाइब्रेरी उपलब्ध नहीं है।")); return; }
      setLoading(true); setError("");
      const { data, error: queryError } = await db.from("township_documents").select("*").eq("published", true).order("created_at", { ascending: false });
      if (queryError) { if (active) { setError(t("Could not load published documents.", "प्रकाशित दस्तावेज़ लोड नहीं हो सके।")); setLoading(false); } return; }
      const storage = db.storage.from(BUCKET);
      const result = await Promise.all(((data ?? []) as Doc[]).map(async (doc) => {
        const { data: signed } = await storage.createSignedUrl(doc.file_path, 3600);
        return signed?.signedUrl ? { ...doc, ...((doc as LibraryDoc)), view: signed.signedUrl } as LibraryDoc : null;
      }));
      if (active) {\n        const loaded = result.filter((d): d is LibraryDoc => !!d);\n        setDocs(loaded);\n        const requestedId = new URLSearchParams(window.location.search).get("doc");\n        if (requestedId) setSelected(loaded.find(d => d.id === requestedId) ?? null);\n        setLoading(false);\n      }
    }
    load();
    return () => { active = false; };
  }, [hi]);

  const filtered = useMemo(() => docs.filter(d => {
    const projectMatch = project === "all" || d.township_id === project;
    const categoryMatch = category === "all" || d.category === category;
    const projectName = projects.find(p => p.id === d.township_id)?.title ?? "";
    const text = [d.title, projectName, d.reference_number ?? "", d.issuing_authority ?? ""].join(" ").toLowerCase();
    return projectMatch && categoryMatch && text.includes(query.trim().toLowerCase());
  }), [docs, project, category, query, projects]);

  const projectDocs = project === "all" ? docs : docs.filter(d => d.township_id === project);
  const projectName = projects.find(p => p.id === project);
  const wa = (d: LibraryDoc) => "https://wa.me/" + PHONE + "?text=" + encodeURIComponent("Hello meSothing, I need help with the document: " + d.title);
  const categoryName = (key: string) => {
    const item = CATEGORIES.find(c => c[0] === key);
    return item ? (hi ? item[2] : item[1]) : t("Other document", "अन्य दस्तावेज़");
  };
  const shareUrl = (d: LibraryDoc) => origin ? origin + "/document-library?doc=" + encodeURIComponent(d.id) : "";

  return <main className="wrap py-10 sm:py-14">
    <section className="border border-gold/30 bg-gradient-to-br from-white/[.05] via-transparent to-gold/[.08] p-6 sm:p-10">
      <p className="text-xs font-semibold uppercase tracking-[.26em] text-gold">MESOTHING · VERIFIED DETAILS, CLEAR ACCESS</p>
      <h1 className="mt-4 max-w-3xl text-3xl font-semibold sm:text-5xl">{t("Advanced Document Library", "एडवांस्ड दस्तावेज़ लाइब्रेरी")}</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-300">{t("Search published property documents, explore project-wise records, preview PDFs and share document access with a QR code.", "प्रकाशित प्रॉपर्टी दस्तावेज़ खोजें, प्रोजेक्ट के अनुसार रिकॉर्ड देखें, PDF का प्रीव्यू करें और QR कोड से दस्तावेज़ साझा करें।")}</p>
    </section>

    <section className="mt-8 grid gap-3 sm:grid-cols-3">
      <div className="border border-gold/25 p-5"><p className="text-sm text-neutral-400">{t("Published documents", "प्रकाशित दस्तावेज़")}</p><p className="mt-2 text-3xl text-gold">{docs.length}</p></div>
      <div className="border border-gold/25 p-5"><p className="text-sm text-neutral-400">{t("Projects with documents", "दस्तावेज़ वाले प्रोजेक्ट")}</p><p className="mt-2 text-3xl text-gold">{new Set(docs.map(d => d.township_id)).size}</p></div>
      <div className="border border-gold/25 p-5"><p className="text-sm text-neutral-400">{t("Document categories", "दस्तावेज़ श्रेणियाँ")}</p><p className="mt-2 text-3xl text-gold">{new Set(docs.map(d => d.category)).size}</p></div>
    </section>

    <section className="mt-8 border border-white/10 bg-white/[.025] p-5 sm:p-6">
      <div className="grid gap-3 md:grid-cols-3">
        <input className="input" value={query} onChange={e => setQuery(e.target.value)} placeholder={t("Search title, project or reference…", "दस्तावेज़, प्रोजेक्ट या रेफरेंस खोजें…")} aria-label="Search documents"/>
        <select className="input" value={project} onChange={e => setProject(e.target.value)} aria-label="Filter by project">
          <option value="all">{t("All projects", "सभी प्रोजेक्ट")}</option>
          {projects.map(p => <option key={p.id} value={p.id}>{hi && p.title_hi ? p.title_hi : p.title}</option>)}
        </select>
        <select className="input" value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">
          <option value="all">{t("All categories", "सभी श्रेणियाँ")}</option>
          {CATEGORIES.map(c => <option key={c[0]} value={c[0]}>{hi ? c[2] : c[1]}</option>)}
        </select>
      </div>
      {project !== "all" && projectName && <div className="mt-5 border-l-2 border-gold bg-white/[.03] p-4">
        <p className="text-xs uppercase tracking-widest text-gold">{t("Project document profile", "प्रोजेक्ट दस्तावेज़ प्रोफाइल")}</p>
        <h2 className="mt-1 text-xl">{hi && projectName.title_hi ? projectName.title_hi : projectName.title}</h2>
        <p className="mt-1 text-sm text-neutral-400">{projectDocs.length} {t("published documents", "प्रकाशित दस्तावेज़")} · {new Set(projectDocs.map(d => d.category)).size} {t("categories", "श्रेणियाँ")}</p>
        <div className="mt-3 flex flex-wrap gap-2">{CATEGORIES.filter(c => projectDocs.some(d => d.category === c[0])).map(c => <span key={c[0]} className="border border-gold/30 px-3 py-1 text-xs text-gold">{hi ? c[2] : c[1]} · {projectDocs.filter(d => d.category === c[0]).length}</span>)}</div>
      </div>}
    </section>

    <div className="mt-7 flex items-center justify-between gap-3"><h2 className="text-2xl font-semibold">{t("Available documents", "उपलब्ध दस्तावेज़")}</h2><span className="text-sm text-neutral-400">{filtered.length} {t("results", "परिणाम")}</span></div>
    {loading ? <p className="py-10 text-neutral-400">{t("Loading documents…", "दस्तावेज़ लोड हो रहे हैं…")}</p> : error ? <p role="alert" className="py-8 text-amber-300">{error}</p> : !filtered.length ? <p className="border border-white/10 p-8 text-neutral-400">{t("No matching published documents found.", "कोई मिलते-जुलते प्रकाशित दस्तावेज़ नहीं मिले।")}</p> :
      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map(d => {
        const p = projects.find(x => x.id === d.township_id);
        return <article key={d.id} className="flex flex-col border border-gold/25 bg-white/[.02] p-5 transition hover:border-gold/70">
          <p className="text-xs uppercase tracking-wider text-gold">{categoryName(d.category)}</p>
          <h3 className="mt-2 break-words text-xl">{d.title}</h3>
          <p className="mt-2 text-sm text-neutral-400">{p ? (hi && p.title_hi ? p.title_hi : p.title) : t("Project", "प्रोजेक्ट")}</p>
          {(d.issuing_authority || d.reference_number || d.issued_on) && <div className="mt-4 space-y-1 border-t border-white/10 pt-3 text-xs text-neutral-400">
            {d.issuing_authority && <p>{t("Authority", "प्राधिकरण")}: {d.issuing_authority}</p>}
            {d.reference_number && <p>{t("Reference", "रेफरेंस")}: {d.reference_number}</p>}
            {d.issued_on && <p>{t("Issue date", "जारी दिनांक")}: {d.issued_on}</p>}
          </div>}
          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            <button className="btn" onClick={() => setSelected(d)}>{t("Preview PDF", "PDF देखें")}</button>
            <a className="border border-gold px-4 py-3 text-sm text-gold" href={d.view} target="_blank" rel="noopener noreferrer">{t("Open PDF", "PDF खोलें")}</a>
            <a className="border border-white/20 px-4 py-3 text-sm" href={wa(d)} target="_blank" rel="noopener noreferrer">{t("WhatsApp help", "WhatsApp सहायता")}</a>
          </div>
          <details className="mt-4 border-t border-white/10 pt-3">
            <summary className="cursor-pointer text-sm text-gold">{t("Share with QR code", "QR कोड से साझा करें")}</summary>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              {shareUrl(d) && <div className="bg-white p-2"><QRCodeSVG value={shareUrl(d)} size={112} level="M" /></div>}
              <p className="max-w-[180px] text-xs text-neutral-400">{t("Scan to open this document's page on meSothing.", "meSothing पर इस दस्तावेज़ का पेज खोलने के लिए स्कैन करें।")}</p>
            </div>
          </details>
          {d.verification_url && <a className="mt-3 text-xs text-gold underline" href={d.verification_url} target="_blank" rel="noopener noreferrer">{t("Open issuing authority reference", "जारीकर्ता प्राधिकरण का लिंक खोलें")}</a>}
        </article>;
      })}</div>}
    {selected && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-8" role="dialog" aria-modal="true" aria-label={selected.title}>
      <div className="flex h-[90vh] w-full max-w-5xl flex-col border border-gold/40 bg-ink">
        <div className="flex items-center gap-3 border-b border-gold/25 p-4"><div className="mr-auto min-w-0"><p className="text-xs text-gold">{categoryName(selected.category)}</p><h2 className="truncate text-lg">{selected.title}</h2></div><a className="text-sm text-gold underline" href={selected.view} target="_blank" rel="noopener noreferrer">{t("Open separately", "अलग से खोलें")}</a><button className="border border-white/30 px-3 py-2" onClick={() => setSelected(null)}>{t("Close", "बंद करें")} ✕</button></div>
        <iframe title={selected.title} src={selected.view + "#toolbar=1&navpanes=1&view=FitH"} className="min-h-0 flex-1 bg-white" />
      </div>
    </div>}
  </main>;
}
