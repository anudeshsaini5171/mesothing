import { notFound } from "next/navigation";
import { getT } from "@/lib/i18n";
import { getProperties } from "@/lib/data";
import List from "@/components/List";
import { Lead } from "@/components/Client";
const PAGES:Record<string,[string,string,string?]>={properties:["Properties","संपत्तियाँ"],"residential-plots":["Residential Plots","आवासीय प्लॉट","plot"],"commercial-properties":["Commercial Properties","व्यावसायिक संपत्तियाँ","commercial"],townships:["Townships & Projects","टाउनशिप और प्रोजेक्ट","township"],about:["About Anudesh Saini","अनुदेश सैनी के बारे में"],"investment-guide":["Investment Guide","निवेश गाइड"],contact:["Contact Us","संपर्क करें"]};
type P={params:Promise<{page:string}>;searchParams:Promise<{q?:string}>};
export async function generateMetadata({params}:P){const {page}=await params;return {title:PAGES[page]?.[0],alternates:{canonical:`/${page}`}};}
export default async function Page({params,searchParams}:P){
  const {page}=await params; const meta=PAGES[page]; if(!meta) notFound();
  const {hi,t}=await getT(); const [en,h,type]=meta;
  let body;
  if(page==="about") body=<p className="max-w-2xl">{t("Anudesh Saini is the founder of meSothing, a Jaipur real estate business dealing in plots, commercial properties, townships, flats and villas.","अनुदेश सैनी meSothing के संस्थापक हैं। यह जयपुर का रियल एस्टेट व्यवसाय है, जो प्लॉट, व्यावसायिक संपत्ति, टाउनशिप, फ़्लैट और विला में कार्य करता है।")}</p>;
  else if(page==="investment-guide") body=<ol className="max-w-2xl list-decimal space-y-3 pl-5">{[
    t("Set your budget, including stamp duty, registration and loan costs.","स्टाम्प ड्यूटी, रजिस्ट्री और लोन ख़र्च सहित बजट तय करें।"),
    t("Verify title, land-use conversion and authority approvals with a lawyer.","वकील से स्वामित्व, भू-रूपांतरण और प्राधिकरण अनुमोदन जाँचें।"),
    t("Check RERA status yourself on the official Rajasthan RERA portal.","राजस्थान RERA के आधिकारिक पोर्टल पर स्वयं स्थिति जाँचें।"),
    t("Visit the site and check road access, water and power.","साइट पर जाकर सड़क, पानी और बिजली देखें।"),
    t("Property values can fall as well as rise. No return is guaranteed.","संपत्ति के दाम घट भी सकते हैं। रिटर्न की कोई गारंटी नहीं है।")].map(x=><li key={x}>{x}</li>)}</ol>;
  else if(page==="contact") body=<div className="grid gap-8 md:grid-cols-2"><Lead hi={hi}/><iframe title="Map of Jaipur" className="h-96 w-full" loading="lazy" src="https://www.google.com/maps?q=Jaipur,Rajasthan&output=embed"/></div>;
  else { const items=await getProperties(); body=<List key={page} hi={hi} items={type?items.filter(p=>p.type===type):items} initial={{q:(await searchParams).q,type}}/>; }
  return <section className="wrap rise py-12"><h1 className="mb-6 text-4xl">{t(en,h)}</h1>{body}</section>;
}
