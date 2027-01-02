import { notFound } from "next/navigation";
import { getT } from "@/lib/i18n";
import { getProperties } from "@/lib/data";
import List from "@/components/List";
import { Lead } from "@/components/Client";
const PAGES:Record<string,[string,string,string?]>={properties:["Properties","संपत्तियाँ"],"residential-plots":["Residential Plots","आवासीय प्लॉट","plot"],"commercial-properties":["Commercial Properties","व्यावसायिक संपत्तियाँ","commercial"],townships:["Townships & Projects","टाउनशिप और प्रोजेक्ट","township"],about:["About Anudesh Saini","अनुदेश सैनी के बारे में"],"investment-guide":["Property Guide","प्रॉपर्टी गाइड"],contact:["Contact Us","संपर्क करें"]};
type P={params:Promise<{page:string}>;searchParams:Promise<{q?:string}>};
const PAGE_DESCRIPTIONS: Record<string, string> = {
  properties: "Browse residential plots, commercial spaces, townships, flats and villas available in Jaipur, Rajasthan. Filter property options and contact meSothing.",
  "residential-plots": "Explore residential plots in Jaipur, Rajasthan. Review location, plot area, asking price and project details with meSothing.",
  "commercial-properties": "Explore commercial property opportunities in Jaipur, Rajasthan, with location, area and listing details from meSothing.",
  townships: "Discover township and real estate projects in Jaipur, Rajasthan. Explore project information and connect with meSothing.",
  about: "Meet Anudesh Saini, founder of meSothing, and learn about the Jaipur real estate brand and its approach to property discovery.",
  "investment-guide": "Learn the basics of property buying in Rajasthan, including RERA, JDA approvals, land records and due diligence resources.",
  contact: "Contact meSothing and Anudesh Saini for Jaipur property details, buyer enquiries and site-visit assistance.",
};
export async function generateMetadata({params}:P){
  const {page}=await params;
  const title=PAGES[page]?.[0];
  if(!title) return {};
  const description=PAGE_DESCRIPTIONS[page] || "Explore real estate information and property opportunities in Jaipur with meSothing.";
  return {
    title,
    description,
    alternates:{canonical:`/${page}`},
    openGraph:{title:`${title} | meSothing`,description,url:`/${page}`,siteName:"meSothing",type:"website"},
    twitter:{card:"summary",title:`${title} | meSothing`,description},
  };
}
export default async function Page({params,searchParams}:P){
  const {page}=await params; const meta=PAGES[page]; if(!meta) notFound();
  const {hi,t}=await getT(); const [en,h,type]=meta;
  let body;
  if(page==="about") body=<p className="max-w-2xl">{t("Anudesh Saini is the founder of meSothing, a Jaipur real estate business dealing in plots, commercial properties, townships, flats and villas.","अनुदेश सैनी meSothing के संस्थापक हैं। यह जयपुर का रियल एस्टेट व्यवसाय है, जो प्लॉट, व्यावसायिक संपत्ति, टाउनशिप, फ़्लैट और विला में कार्य करता है।")}</p>;
  else if(page==="investment-guide") {
    const portals=[
      {name:"JDA Official Website",hi:"JDA आधिकारिक वेबसाइट",desc:"Jaipur Development Authority ki official services, plans aur notices.",hdesc:"जयपुर विकास प्राधिकरण की आधिकारिक सेवाएँ, योजनाएँ और सूचनाएँ।",url:"https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/home.html",tag:"JAIPUR DEVELOPMENT AUTHORITY"},
      {name:"Schemes & Allottees",hi:"योजनाएँ और आवंटी",desc:"JDA schemes aur allottee-related official information.",hdesc:"JDA की योजनाओं और आवंटियों से जुड़ी आधिकारिक जानकारी।",url:"https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/citizen-service/scheme-and-allottees.html",tag:"JDA CITIZEN SERVICE"},
      {name:"JDA Online Citizen Services",hi:"JDA ऑनलाइन नागरिक सेवाएँ",desc:"Patta, name transfer, allotment letter aur other citizen services.",hdesc:"पट्टा, नाम हस्तांतरण, आवंटन पत्र और अन्य नागरिक सेवाएँ।",url:"https://jda.rajasthan.gov.in/content/raj/udh/jda---jaipur/en/citizen-service/ApplyOnlineCitizenServices.html",tag:"OFFICIAL SERVICES"},
      {name:"Rajasthan RERA",hi:"राजस्थान RERA",desc:"Registered projects, agents aur complaints ko search karein.",hdesc:"पंजीकृत प्रोजेक्ट, एजेंट और शिकायतों की जानकारी खोजें।",url:"https://rera.rajasthan.gov.in/Home",tag:"PROJECT VERIFICATION"},
      {name:"Urban GIS Portal",hi:"अर्बन GIS पोर्टल",desc:"Available urban map layers, land use, khasra aur plot/scheme information dekhein.",hdesc:"उपलब्ध शहरी नक्शे, भूमि उपयोग, खसरा और प्लॉट/योजना की जानकारी देखें।",url:"https://rajdharaa.rajasthan.gov.in/citizenudh/index",tag:"MAP & LAND INFORMATION"},
      {name:"Apna Khata Rajasthan",hi:"अपना खाता राजस्थान",desc:"Rajasthan agricultural land records, Jamabandi aur mutation information.",hdesc:"राजस्थान के कृषि भूमि रिकॉर्ड, जमाबंदी और नामांतरण की जानकारी।",url:"https://apnakhata.rajasthan.gov.in/",tag:"LAND RECORDS"}
    ];
    const topics=[
      ["RERA kya hota hai?","RERA project registration aur real-estate sector ki regulatory information samajhne mein madad karta hai."],
      ["JDA approval aur RERA registration mein kya difference hai?","Dono alag checks hain. Property ke type aur project par lagu approvals ko separately verify karein."],
      ["Registry, Patta aur Allotment Letter kya hote hain?","In documents ka purpose alag ho sakta hai. Original documents aur ownership chain ko qualified property lawyer se verify karayein."],
      ["Plot kharidne se pehle kya check karein?","Title, land use, approved layout, access road, dues, dimensions aur applicable authority/RERA records check karein."]
    ];
    body=<div className="space-y-12">
      <div className="max-w-3xl"><p className="mb-3 text-xs font-semibold uppercase tracking-[.28em] text-gold">meSothing · Property Knowledge Hub</p><h2 className="text-2xl font-semibold sm:text-3xl">{t("Learn, check and understand before you buy.","खरीदने से पहले जानें, जाँचें और समझें।")}</h2><p className="mt-3 text-neutral-300">{t("Useful official Rajasthan property portals and simple guides for buyers — collected in one place.","खरीदारों के लिए राजस्थान के उपयोगी आधिकारिक प्रॉपर्टी पोर्टल और आसान गाइड — सब एक जगह।")}</p></div>
      <section><div className="mb-5"><p className="text-xs uppercase tracking-[.25em] text-gold">01 · OFFICIAL PORTALS</p><h2 className="mt-2 text-2xl">{t("Government & Verification Portals","सरकारी और वेरिफिकेशन पोर्टल")}</h2><p className="mt-2 text-sm text-neutral-400">{t("Open the official website directly. External links open in a new tab.","सीधे आधिकारिक वेबसाइट खोलें। बाहरी लिंक नए टैब में खुलेंगे।")}</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{portals.map((p,i)=><a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="group flex min-h-52 flex-col border border-gold/30 bg-white/[.03] p-5 transition hover:-translate-y-1 hover:border-gold hover:bg-white/[.06]"><span className="text-xs font-semibold tracking-[.18em] text-gold">{p.tag}</span><span className="mt-4 text-xl font-semibold">{hi?p.hi:p.name}</span><span className="mt-2 flex-1 text-sm leading-6 text-neutral-300">{hi?p.hdesc:p.desc}</span><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold">{t("Visit Official Portal","आधिकारिक पोर्टल खोलें")} <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span></span></a>)}</div>
      </section>
      <section><p className="text-xs uppercase tracking-[.25em] text-gold">02 · LEARN</p><h2 className="mb-5 mt-2 text-2xl">{t("Property Learning Guide","प्रॉपर्टी लर्निंग गाइड")}</h2><div className="grid gap-3 md:grid-cols-2">{topics.map(([q,a],i)=><article key={q} className="border border-white/10 p-5"><p className="mb-2 text-xs text-gold">0{i+1}</p><h3 className="text-lg">{hi?["RERA क्या होता है?","JDA approval और RERA registration में क्या अंतर है?","Registry, Patta और Allotment Letter क्या हैं?","प्लॉट खरीदने से पहले क्या जाँचें?"][i]:q}</h3><p className="mt-2 text-sm leading-6 text-neutral-300">{a}</p></article>)}</div></section>
      <section><p className="text-xs uppercase tracking-[.25em] text-gold">03 · BUYER CHECKLIST</p><h2 className="mb-4 mt-2 text-2xl">{t("Before You Pay Any Booking Amount","बुकिंग राशि देने से पहले")}</h2><div className="grid gap-3 sm:grid-cols-2">{[t("Verify ownership/title and the seller's authority.","स्वामित्व/टाइटल और विक्रेता का अधिकार जाँचें।"),t("Check land use and the applicable approved layout.","भूमि उपयोग और लागू स्वीकृत लेआउट जाँचें।"),t("Match plot number, dimensions and site location.","प्लॉट नंबर, माप और वास्तविक लोकेशन मिलाएँ।"),t("Check dues, payment terms and original documents with a qualified professional.","बकाया, भुगतान शर्तें और मूल दस्तावेज़ विशेषज्ञ से जाँचें।")].map((x,i)=><div key={i} className="flex gap-3 border border-white/10 p-4"><span className="text-gold">✓</span><p className="text-sm text-neutral-200">{x}</p></div>)}</div></section>
      <aside className="border border-gold/40 bg-gold/5 p-5"><h3 className="text-lg font-semibold text-gold">{t("Important note","ज़रूरी सूचना")}</h3><p className="mt-2 text-sm leading-6 text-neutral-300">{t("These portals are provided as information resources. Map layers and online records may have limitations and are not a substitute for certified records, site inspection or legal due diligence. Always verify the specific property with the concerned authority and a qualified property lawyer before making payment.","ये पोर्टल केवल जानकारी के लिए दिए गए हैं। नक्शों और ऑनलाइन रिकॉर्ड की सीमाएँ हो सकती हैं; ये प्रमाणित रिकॉर्ड, साइट निरीक्षण या कानूनी जाँच का विकल्प नहीं हैं। भुगतान से पहले संबंधित प्राधिकरण और योग्य प्रॉपर्टी वकील से संपत्ति की पुष्टि अवश्य करें।")}</p></aside>
    </div>;
  }
  else if(page==="contact") body=<div className="space-y-8">
    <div className="max-w-3xl"><p className="mb-3 text-xs font-semibold uppercase tracking-[.25em] text-gold">MESOTHING · JAIPUR</p><h2 className="text-2xl font-semibold sm:text-3xl">{t("Property Enquiry & Consultation Centre","प्रॉपर्टी पूछताछ और सलाह केंद्र")}</h2><p className="mt-3 leading-7 text-neutral-300">{t("Looking to buy a plot, commercial space, township, flat or villa? Connect with us for property details and site-visit assistance.","प्लॉट, कमर्शियल स्पेस, टाउनशिप, फ्लैट या विला खरीदना चाहते हैं? प्रॉपर्टी की जानकारी और साइट विज़िट के लिए हमसे संपर्क करें।")}</p></div>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <a href="https://wa.me/919950646443" target="_blank" rel="noopener noreferrer" className="group border border-gold/30 bg-white/[.03] p-4 transition hover:-translate-y-1 hover:border-gold sm:p-5"><span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><path d="M20 11.5a8.2 8.2 0 0 1-12.1 7.2L4 20l1.3-3.8A8.2 8.2 0 1 1 20 11.5Z"/><path d="M9 8.5c.3 2.4 2.1 4.2 4.5 4.5l1.2-1.2 2 1c-.2 1.5-1.2 2.2-2.6 2-3.8-.6-6.3-3.1-6.9-6.9-.2-1.4.5-2.4 2-2.6l1 2L9 8.5Z"/></svg></span><h3 className="font-semibold">{t("WhatsApp","व्हाट्सऐप")}</h3><p className="mt-1 text-xs leading-5 text-neutral-400">{t("Get quick property details and project information.","प्रॉपर्टी और प्रोजेक्ट की जानकारी पाएँ।")}</p></a>
      <a href="tel:+919950646443" className="group border border-gold/30 bg-white/[.03] p-4 transition hover:-translate-y-1 hover:border-gold sm:p-5"><span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><path d="M5 3h4l2 5-2.5 1.5a15 15 0 0 0 6 6L16 13l5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 2-2Z"/></svg></span><h3 className="font-semibold">{t("Call Us","कॉल करें")}</h3><p className="mt-1 text-xs leading-5 text-neutral-400">{t("Speak directly with our property consultant.","हमारे प्रॉपर्टी कंसल्टेंट से सीधे बात करें।")}</p></a>
      <a href="https://wa.me/919950646443?text=I%20would%20like%20to%20schedule%20my%20free%20property%20site%20visit." target="_blank" rel="noopener noreferrer" className="group border border-gold/50 bg-gold/[.07] p-4 transition hover:-translate-y-1 hover:border-gold sm:p-5"><span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-gold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span><h3 className="font-semibold">{t("Site Visit","साइट विज़िट")}</h3><p className="mt-1 text-xs font-semibold leading-5 text-gold">{t("Schedule Your Free Site Visit on WhatsApp","व्हाट्सऐप पर अपनी मुफ़्त साइट विज़िट शेड्यूल करें")}</p></a>
      <a href="#property-enquiry" className="group border border-gold/30 bg-white/[.03] p-4 transition hover:-translate-y-1 hover:border-gold sm:p-5"><span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-5 w-5"><path d="M7 3h10a2 2 0 0 1 2 2v16H5V5a2 2 0 0 1 2-2Z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg></span><h3 className="font-semibold">{t("Enquiry Form","पूछताछ फ़ॉर्म")}</h3><p className="mt-1 text-xs leading-5 text-neutral-400">{t("Share your requirement and budget with us.","अपनी ज़रूरत और बजट हमें बताएँ।")}</p></a>
    </div>
    <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_.95fr]">
      <Lead hi={hi}/>
      <div className="space-y-5">
        <div className="border border-gold/30 bg-white/[.03] p-6 sm:p-7"><p className="text-xs font-semibold uppercase tracking-[.22em] text-gold">{t("YOUR PROPERTY CONSULTANT","आपके प्रॉपर्टी कंसल्टेंट")}</p><h3 className="mt-3 text-2xl font-semibold">Anudesh Saini</h3><p className="mt-1 text-sm text-neutral-400">{t("Your Wealth Creator Anudesh","आपका वेल्थ क्रिएटर अनुदेश")}</p><p className="mt-4 text-sm leading-6 text-neutral-300">{t("Connect with us to discuss your property requirement, get project information or plan a site visit in Jaipur.","अपनी प्रॉपर्टी की ज़रूरत, प्रोजेक्ट की जानकारी या जयपुर में साइट विज़िट के लिए हमसे बात करें।")}</p><p className="mt-5 text-xs text-neutral-500">WhatsApp / Call: +91 99506 46443</p></div>
        <div className="overflow-hidden border border-white/10"><div className="p-4"><h3 className="font-semibold">{t("Find us in Jaipur","जयपुर में हमारा स्थान")}</h3><p className="mt-1 text-sm text-neutral-400">{t("Contact us to arrange a meeting or property site visit.","मीटिंग या प्रॉपर्टी साइट विज़िट तय करने के लिए संपर्क करें।")}</p></div><iframe title="Map of Jaipur" className="h-72 w-full" loading="lazy" src="https://www.google.com/maps?q=Jaipur,Rajasthan&output=embed"/></div>
      </div>
    </div>
  </div>;
  else { const items=await getProperties(); body=<List key={page} hi={hi} items={type?items.filter(p=>p.type===type):items} initial={{q:(await searchParams).q,type}}/>; }
  return <section className="wrap rise py-12"><h1 className="mb-6 text-4xl">{t(en,h)}</h1>{body}</section>;
}
