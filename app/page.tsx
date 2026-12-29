import Link from "next/link";
import { getT } from "@/lib/i18n";
import { getProperties } from "@/lib/data";
import { Card } from "@/components/List";
import HomeSlider from "@/components/HomeSlider";
export default async function Home(){
  const {hi,t}=await getT(); const items=await getProperties(); const available=items.filter(p=>!p.is_demo);
  return <><HomeSlider items={available} hi={hi} description={t("Plots, commercial spaces, townships, flats and villas in Jaipur.","जयपुर में प्लॉट, व्यावसायिक स्थान, टाउनशिप, फ़्लैट और विला।")} searchLabel={t("Search a location","स्थान खोजें")}/><section
  className="rise border-b border-gold/30 bg-ink bg-contain bg-center bg-no-repeat py-24"
  style={{
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('/background.jpg')",
  }}
><div className="wrap">
    <h1 className="max-w-3xl text-4xl leading-tight sm:text-6xl">meSothing – Your Wealth Creator Anudesh</h1>
    <p className="mt-4 max-w-xl text-neutral-300">{t("Plots, commercial spaces, townships, flats and villas in Jaipur.","जयपुर में प्लॉट, व्यावसायिक स्थान, टाउनशिप, फ़्लैट और विला।")}</p>
    <form action="/properties" className="mt-8 flex max-w-xl flex-col gap-2 sm:flex-row"><input name="q" className="input" aria-label="Search" placeholder={t("Search a location","स्थान खोजें")}/><button className="btn">{t("Search","खोजें")}</button></form></div></section>
    <section className="wrap py-14"><h2 className="mb-6 text-3xl">{t("Latest properties","नई संपत्तियाँ")}</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{available.slice(0,3).map(p=><Card key={p.id} p={p} hi={hi}/>)}</div><Link href="/properties" className="btn mt-8">{t("View all properties","सभी संपत्तियाँ देखें")}</Link></section></>;
}
