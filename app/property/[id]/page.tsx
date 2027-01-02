import Link from "next/link";
import { notFound } from "next/navigation";
import { getT } from "@/lib/i18n";
import { getProperties, inr, unit, wa } from "@/lib/data";
import ProjectLocation from "@/components/ProjectLocation";
import PropertyActions from "@/components/PropertyActions";
import PropertyGallery from "@/components/PropertyGallery";
import { Card } from "@/components/List";
import { Lead } from "@/components/Client";
import { SITE_URL } from "@/lib/site";
type P={params:Promise<{id:string}>};
const find=async(p:P["params"])=>{const {id}=await p;return (await getProperties()).find(x=>x.id===id);};
export async function generateMetadata({ params }: P) {
  const p = await find(params);
  if (!p) return { robots: { index: false, follow: false } };
  const description = (p.description || `Explore ${p.title} in ${p.location}, Jaipur. Contact meSothing for verified property details and a site visit.`).replace(/\\s+/g, " ").slice(0, 160);
  const images = (p.images || []).filter(Boolean).slice(0, 4).map((image) => ({
    url: image.startsWith("http") ? image : new URL(image.startsWith("/") ? image : `/${image}`, SITE_URL).toString(),
    alt: p.title,
  }));
  return {
    title: `${p.title} in ${p.location}`,
    description,
    alternates: { canonical: `/property/${encodeURIComponent(p.id)}` },
    robots: p.is_demo ? { index: false, follow: false } : { index: true, follow: true },
    keywords: [p.title,p.location,"Property in Jaipur","Residential Plots in Jaipur","Real Estate Investment in Jaipur"],
    openGraph: {
      title: `${p.title} in ${p.location} | meSothing`,
      description,
      url: `/property/${encodeURIComponent(p.id)}`,
      siteName: "meSothing",
      type: "website",
      images: images.length ? images : [{ url: "/new-logo.PNG", alt: "meSothing Jaipur real estate" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.title} in ${p.location} | meSothing`,
      description,
      images: images.length ? images.map((image) => image.url) : ["/new-logo.PNG"],
    },
  };
}
export default async function Detail({params}:P){
  const p=await find(params); if(!p) notFound();
  const all=await getProperties();
  const related=all.filter(x=>x.id!==p.id&&x.type===p.type).slice(0,3);
  const {hi,t}=await getT();
  const title=(hi&&p.title_hi)||p.title;
  const description=(hi&&p.description_hi)||p.description;
  const yt=p.video_url?.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/)?.[1];
  const facts=[
    [t("Property type","प्रॉपर्टी का प्रकार"),p.type.charAt(0).toUpperCase()+p.type.slice(1)],
    [t("Location","लोकेशन"),p.location],
    [t("Area","क्षेत्रफल"),`${p.area} ${unit(p.type)}`],
    [t("Listing price","लिस्टिंग कीमत"),inr(p.price)],
    ...(p.rera?[[t("RERA registration","RERA पंजीकरण"),p.rera]]:[]),
  ];
  const canonicalUrl = `${SITE_URL}/property/${encodeURIComponent(p.id)}`;
  const propertyImages = (p.images || []).filter(Boolean).map((image) =>
    image.startsWith("http") ? image : new URL(image.startsWith("/") ? image : `/${image}`, SITE_URL).toString()
  );
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": canonicalUrl + "#webpage",
        url: canonicalUrl,
        name: `${p.title} in ${p.location} | meSothing`,
        description: p.description,
        inLanguage: ["en", "hi"],
        mainEntity: {
          "@type": "Offer",
          price: p.price,
          priceCurrency: "INR",
          itemOffered: {
            "@type": "Place",
            name: p.title,
            description: p.description,
            ...(propertyImages.length ? { image: propertyImages } : {}),
            address: {
              "@type": "PostalAddress",
              ...(p.address ? { streetAddress: p.address } : {}),
              addressLocality: p.location,
              addressRegion: "Rajasthan",
              addressCountry: "IN",
            },
          },
          seller: { "@type": "RealEstateAgent", name: "meSothing", url: SITE_URL },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Properties", item: SITE_URL + "/properties" },
          { "@type": "ListItem", position: 3, name: p.title, item: canonicalUrl },
        ],
      },
    ],
  };
  return <article className="wrap rise space-y-8 py-8 sm:py-10">\n    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\\\u003c") }} />
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm"><Link href="/properties" className="text-gold hover:underline">← {t("Back to properties","प्रॉपर्टीज़ पर वापस जाएँ")}</Link><p className="text-neutral-400">{t("meSothing · Property details","meSothing · प्रॉपर्टी विवरण")}</p></div>
    {p.is_demo&&<p className="rounded-lg border border-gold/40 bg-gold/10 p-3 text-sm font-semibold text-gold">{t("DEMO LISTING — This is sample information, not a real property offer.","डेमो लिस्टिंग — यह नमूना जानकारी है, वास्तविक प्रॉपर्टी ऑफ़र नहीं।")}</p>}
    <header className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
      <div><p className="text-xs font-semibold uppercase tracking-[.24em] text-gold">{t("PROPERTY OVERVIEW","प्रॉपर्टी की जानकारी")}</p><h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">{title}</h1><p className="mt-3 flex items-center gap-2 text-neutral-300"><span className="text-gold">⌖</span>{p.address||p.location}</p></div>
      <div className="rounded-xl border border-gold/35 bg-gold/[.06] px-5 py-4 lg:min-w-56"><p className="text-xs uppercase tracking-wider text-neutral-400">{t("Asking price","माँगी गई कीमत")}</p><p className="mt-1 text-2xl font-bold text-gold">{inr(p.price)}</p><p className="mt-1 text-sm text-neutral-300">{p.area} {unit(p.type)}</p></div>
    </header>
    <PropertyGallery images={p.images} title={title} hi={hi}/>
    <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
      <div className="min-w-0 space-y-8">
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[[t("Property type","प्रॉपर्टी प्रकार"),p.type],[t("Area","क्षेत्रफल"),`${p.area} ${unit(p.type)}`],[t("Location","लोकेशन"),p.location],[t("Price","कीमत"),inr(p.price)]].map(([label,value])=><div key={label} className="rounded-xl border border-white/10 bg-white/[.03] p-4"><p className="text-xs text-neutral-400">{label}</p><p className="mt-2 break-words font-semibold text-white">{value}</p></div>)}
        </section>
        <section className="rounded-2xl border border-white/10 p-5 sm:p-7"><p className="text-xs font-semibold uppercase tracking-[.22em] text-gold">{t("ABOUT THIS PROPERTY","इस प्रॉपर्टी के बारे में")}</p><h2 className="mt-2 text-2xl font-semibold">{t("Property description","प्रॉपर्टी का विवरण")}</h2><p className="mt-4 whitespace-pre-line leading-7 text-neutral-300">{description}</p></section>
        <section className="rounded-2xl border border-white/10 p-5 sm:p-7"><p className="text-xs font-semibold uppercase tracking-[.22em] text-gold">{t("PROPERTY INFORMATION","प्रॉपर्टी की जानकारी")}</p><h2 className="mb-4 mt-2 text-2xl font-semibold">{t("Key details","मुख्य विवरण")}</h2><dl className="divide-y divide-white/10">{facts.map(([label,value])=><div key={label} className="grid gap-1 py-3 sm:grid-cols-[minmax(140px,.7fr)_1.3fr]"><dt className="text-sm text-neutral-400">{label}</dt><dd className="break-words text-sm font-medium text-white">{value}</dd></div>)}</dl></section>
        {(yt||p.video_url)&&<section className="space-y-3"><div><p className="text-xs font-semibold uppercase tracking-[.22em] text-gold">{t("PROPERTY VIDEO","प्रॉपर्टी वीडियो")}</p><h2 className="mt-2 text-2xl font-semibold">{t("Take a closer look","प्रॉपर्टी को करीब से देखें")}</h2></div>{yt?<iframe title="Property video" allowFullScreen loading="lazy" className="aspect-video w-full rounded-xl border border-white/10" src={`https://www.youtube-nocookie.com/embed/${yt}`}/>:<video controls preload="metadata" className="w-full rounded-xl" src={p.video_url}/>}</section>}
        <ProjectLocation address={p.address||p.location} mapUrl={p.map_url} hi={hi}/>
      </div>
      <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
        <div className="rounded-2xl border border-gold/35 bg-white/[.03] p-5"><p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">{t("INTERESTED IN THIS PROPERTY?","इस प्रॉपर्टी में रुचि है?")}</p><p className="mt-2 text-2xl font-semibold">{inr(p.price)}</p><p className="mb-5 mt-1 text-sm text-neutral-400">{p.area} {unit(p.type)} · {p.location}</p><div className="space-y-3"><PropertyActions id={p.id}/><a className="btn block w-full text-center" href={wa(`I am interested in ${p.title} (${p.location}). Please share more details.`)}>{t("Enquire on WhatsApp","व्हाट्सऐप पर पूछें")} ↗</a><a href="#property-enquiry" className="block w-full rounded-xl border border-white/20 px-4 py-3 text-center text-sm font-semibold text-white hover:border-gold">{t("Request a callback","कॉल बैक का अनुरोध करें")}</a></div><p className="mt-4 text-xs leading-5 text-neutral-500">{t("Price and availability should be reconfirmed with our team before making any payment.","भुगतान से पहले कीमत और उपलब्धता हमारी टीम से दोबारा पक्का करें।")}</p></div>
        <Lead hi={hi} property={p.title}/>
      </aside>
    </div>
    {related.length>0&&<section className="space-y-5 border-t border-white/10 pt-8"><div><p className="text-xs font-semibold uppercase tracking-[.22em] text-gold">{t("YOU MAY ALSO LIKE","आपके लिए अन्य विकल्प")}</p><h2 className="mt-2 text-2xl font-semibold">{t("Similar properties","इसी तरह की प्रॉपर्टीज़")}</h2></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map(item=><Card key={item.id} p={item} hi={hi}/>)}</div></section>}
  </article>;
}
