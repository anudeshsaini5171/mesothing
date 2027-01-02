import { notFound } from "next/navigation";
import { getT } from "@/lib/i18n";
import { getProperties, inr, unit, wa } from "@/lib/data";
import ProjectLocation from "@/components/ProjectLocation";
import PropertyActions from "@/components/PropertyActions";
import { Lead } from "@/components/Client";
type P={params:Promise<{id:string}>};
const find=async(p:P["params"])=>{const {id}=await p;return (await getProperties()).find(x=>x.id===id);};
export async function generateMetadata({ params }: P) {
  const p = await find(params);

  if (!p) return {};

  const description = p.description.slice(0, 155);

  return {
    title: `${p.title} | Property in Jaipur`,
    description,
    alternates: {
      canonical: `/property/${p.id}`,
    },
    keywords: [
      p.title,
      p.location,
      "Property in Jaipur",
      "Residential Plots in Jaipur",
      "Real Estate Investment in Jaipur",
    ],
    openGraph: {
      title: `${p.title} | meSothing`,
      description,
      url: `/property/${p.id}`,
      siteName: "meSothing",
      type: "website",
      images: p.images.slice(0, 1),
    },
  };
}
export default async function Detail({params}:P){
  const p=await find(params); if(!p) notFound(); const {hi,t}=await getT();
  const yt=p.video_url?.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/)?.[1];
  return <article className="wrap rise grid gap-8 py-10 lg:grid-cols-3"><div className="space-y-4 lg:col-span-2">
    {p.is_demo&&<p className="bg-gold p-2 font-bold text-ink">{t("DEMO listing, not a real offer","डेमो लिस्टिंग, वास्तविक ऑफ़र नहीं")}</p>}
    <h1 className="text-4xl">{(hi&&p.title_hi)||p.title}</h1><p>{p.location}</p><p className="text-2xl text-gold">{inr(p.price)}, {p.area} {unit(p.type)}</p>
    <div className="grid gap-3 sm:grid-cols-2">{p.images.map((s,i)=><img key={s} src={s} alt={`${p.title} ${i+1}`} className="h-64 w-full object-cover"/>)}</div>
    {yt?<iframe title="Property video" allowFullScreen className="aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${yt}`}/>:p.video_url&&<video controls className="w-full" src={p.video_url}/>}
    <p>{(hi&&p.description_hi)||p.description}</p>{p.rera&&<p>RERA: {p.rera}</p>}
    <ProjectLocation address={p.address||p.location} mapUrl={p.map_url} hi={hi}/></div>
    <aside className="space-y-4"><PropertyActions id={p.id}/><a className="btn w-full text-center" href={wa(`I am interested in ${p.title} (${p.location})`)}>{t("Ask on WhatsApp","व्हाट्सऐप पर पूछें")}</a><Lead hi={hi} property={p.title}/></aside></article>;
}
