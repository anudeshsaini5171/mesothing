import Link from "next/link";

const categories = [
  { title: "Latest News", hi: "ताज़ा खबरें", desc: "India, Rajasthan & Jaipur property updates", href: "/knowledge-hub/news" },
  { title: "Knowledge & Guides", hi: "ज्ञान और गाइड", desc: "Property basics, buying guides & checklists", href: "/knowledge-hub/guides" },
  { title: "Investment Insights", hi: "निवेश जानकारी", desc: "ROI, rental yield & market insights", href: "/knowledge-hub/investment" },
  { title: "Legal & RERA", hi: "कानूनी जानकारी और RERA", desc: "RERA, approvals, registry & due diligence", href: "/knowledge-hub/legal" },
];

const photos = [
  { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85", alt: "Modern city buildings", label: "Property Market" },
  { src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=85", alt: "Home keys and property documents", label: "Learn & Explore" },
  { src: "https://images.unsplash.com/photo-1460472178825-e5240623afd5?auto=format&fit=crop&w=900&q=85", alt: "Modern architecture and investment", label: "Smart Investment" },
  { src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=85", alt: "Legal documents on a desk", label: "Property Guidance" },
];

export default function KnowledgeHubPromo({ hi = false }: { hi?: boolean }) {
  return <section aria-labelledby="knowledge-hub-title" className="knowledge-hub-section wrap py-10 sm:py-14">
    <div className="overflow-hidden rounded-2xl border border-gold/40 bg-[radial-gradient(ellipse_at_85%_5%,rgba(201,163,91,.18),transparent_38%),linear-gradient(125deg,#1b1915,#101010)] p-5 shadow-2xl sm:p-9">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold tracking-[.25em] text-gold">meSothing</p>
        <h2 id="knowledge-hub-title" className="mt-2 text-3xl font-bold tracking-wide text-white sm:text-5xl">KNOWLEDGE HUB</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-neutral-300 sm:text-base">{hi ? "प्रॉपर्टी ज्ञान, बाज़ार की जानकारी और रियल एस्टेट अपडेट के लिए आपका भरोसेमंद स्रोत।" : "Your trusted source for property knowledge, market insights & real estate updates."}</p>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {categories.map((item, i) => <Link key={item.href} href={item.href} className="group rounded-xl border border-gold/25 bg-black/35 p-4 transition hover:-translate-y-1 hover:border-gold hover:bg-black/60">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">0{i + 1}</span>
          <h3 className="mt-2 text-base font-semibold text-white sm:text-lg">{hi ? item.hi : item.title}</h3>
          <p className="mt-2 text-xs leading-5 text-neutral-400">{item.desc}</p>
          <span className="mt-3 inline-block text-sm text-gold">Explore →</span>
        </Link>)}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {photos.map((photo) => <div key={photo.src} className="group relative overflow-hidden rounded-xl border border-white/10">
          <img src={photo.src} alt={photo.alt} loading="lazy" className="h-32 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-44"/>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-3 pt-8">
            <p className="text-xs font-semibold tracking-wide text-white sm:text-sm">{photo.label}</p>
          </div>
        </div>)}
      </div>
      <div className="mt-7 text-center">
        <Link href="/knowledge-hub" className="btn inline-flex items-center gap-2">{hi ? "रियल एस्टेट ज्ञान देखें" : "Explore Real Estate Knowledge"} <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  </section>;
}
