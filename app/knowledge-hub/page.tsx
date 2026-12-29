import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/data";

export const metadata: Metadata = {
  title: "Real Estate Knowledge Hub",
  description: "Explore real estate news, property buying guides, investment insights and legal & RERA information from meSothing.",
  alternates: { canonical: "/knowledge-hub" },
};

const sections = [
  ["Latest News", "India, Rajasthan and Jaipur property market updates.", "/knowledge-hub/news"],
  ["Knowledge & Guides", "Understand property types, documents, buying steps and terminology.", "/knowledge-hub/guides"],
  ["Investment Insights", "Learn about ROI, rental yield, costs and investment risks.", "/knowledge-hub/investment"],
  ["Legal & RERA", "Explore RERA, approvals, registry and property due diligence.", "/knowledge-hub/legal"],
];

export default async function KnowledgeHubPage() {
  let articles: any[] = [];
  if (db) {
    try {
      const result = await db.from("knowledge_articles").select("id,title,title_hi,slug,category,summary,summary_hi,source_name,published_at").eq("status", "published").order("published_at", { ascending: false }).limit(6);
      articles = result.data ?? [];
    } catch {}
  }
  return <div className="wrap py-10 sm:py-14">
    <div className="rounded-2xl border border-gold/40 bg-[radial-gradient(ellipse_at_85%_5%,rgba(201,163,91,.18),transparent_38%),linear-gradient(125deg,#1b1915,#101010)] p-7 text-center sm:p-12">
      <p className="text-sm tracking-[.25em] text-gold">meSothing</p><h1 className="mt-2 text-4xl font-bold text-white sm:text-5xl">KNOWLEDGE HUB</h1>
      <p className="mx-auto mt-4 max-w-2xl leading-7 text-neutral-300">Your trusted source for property knowledge, market insights & real estate updates.</p>
    </div>
    <h2 className="mb-5 mt-10 text-2xl sm:text-3xl">Explore Categories</h2>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{sections.map(([title,desc,href],i)=><Link key={href} href={href} className="rounded-xl border border-gold/30 bg-white/[.03] p-5 transition hover:border-gold hover:bg-white/[.06]"><p className="text-xs tracking-widest text-gold">CATEGORY 0{i+1}</p><h3 className="mt-3 text-xl font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-neutral-400">{desc}</p><p className="mt-4 text-sm text-gold">Explore →</p></Link>)}</div>
    <div className="mt-12"><h2 className="mb-5 text-2xl sm:text-3xl">Latest Published Updates</h2>
      {articles.length ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{articles.map(a=><article key={a.id} className="rounded-xl border border-white/10 bg-white/[.03] p-5"><p className="text-xs uppercase tracking-widest text-gold">{a.category}</p><h3 className="mt-2 text-lg font-semibold">{a.title}</h3><p className="mt-2 text-sm leading-6 text-neutral-400">{a.summary}</p><p className="mt-4 text-xs text-neutral-500">{a.source_name ? `Source: ${a.source_name} · ` : ""}{a.published_at ? new Date(a.published_at).toLocaleDateString("en-IN") : ""}</p><Link className="mt-3 inline-block text-sm text-gold underline" href={`/knowledge-hub/article/${a.slug}`}>Read update →</Link></article>)}</div> : <div className="rounded-xl border border-white/10 p-6 text-neutral-400"><p>No approved articles have been published yet.</p><p className="mt-2 text-sm">New articles and news updates will appear here after admin review and approval.</p></div>}
    </div>
  </div>;
}
