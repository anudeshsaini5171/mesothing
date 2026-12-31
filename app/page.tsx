import Link from "next/link";
import { redirect } from "next/navigation";
import { getT } from "@/lib/i18n";
import { getProperties } from "@/lib/data";
import { Card } from "@/components/List";
import HomeSlider from "@/components/HomeSlider";
import KnowledgeHubPromo from "@/components/KnowledgeHubPromo";
export default async function Home({ searchParams }: { searchParams: Promise<{ token_hash?: string; type?: string }> }){
  const params = await searchParams;
  if (params.token_hash && params.type === "recovery") {
    redirect(`/auth/confirm?token_hash=${encodeURIComponent(params.token_hash)}&type=recovery`);
  }
  const {hi,t}=await getT(); const items=await getProperties(); const available=items.filter(p=>!p.is_demo);
  return <><HomeSlider items={available} hi={hi} description={t("Plots, commercial spaces, townships, flats and villas in Jaipur.","जयपुर में प्लॉट, व्यावसायिक स्थान, टाउनशिप, फ़्लैट और विला।")}/>
    <section
      className="rise border-b border-gold/30 bg-ink bg-contain bg-center bg-no-repeat py-24"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('/background.jpg')",
      }}
    ><div className="wrap">
      <h1 className="max-w-3xl text-4xl leading-tight sm:text-6xl">meSothing – Your Wealth Creator Anudesh</h1>
      <p className="mt-4 max-w-xl text-neutral-300">{t("Plots, commercial spaces, townships, flats and villas in Jaipur.","जयपुर में प्लॉट, व्यावसायिक स्थान, टाउनशिप, फ़्लैट और विला।")}</p>
      <form action="/properties" className="mt-8 flex max-w-xl flex-col gap-2 sm:flex-row"><input name="q" className="input" aria-label="Search" placeholder={t("Search a location","स्थान खोजें")}/><button className="btn">{t("Search","खोजें")}</button></form>
    </div></section>
    <section aria-labelledby="investment-calculator-promo" className="wrap py-12 sm:py-16">
      <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-[radial-gradient(ellipse_at_85%_15%,rgba(201,163,91,.20),transparent_42%),linear-gradient(120deg,#1b1915,#101010)] p-6 shadow-2xl sm:p-10">
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.4fr_.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.28em] text-gold">{t("meSothing · Smart Investment Suite","meSothing · स्मार्ट निवेश सुविधा")}</p>
            <h2 id="investment-calculator-promo" className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl">{t("Plan your property investment with confidence.","अपने प्रॉपर्टी निवेश की योजना समझदारी से बनाएं।")}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-300 sm:text-base">{t("Estimate the complete purchase cost, booking amount, loan EMI, rental yield and potential future value — all in one place.","कुल खरीद लागत, बुकिंग राशि, लोन EMI, किराये की आय और संभावित भविष्य मूल्य का अनुमान एक ही जगह लगाएं।")}</p>
            <Link href="/investment-calculator" className="btn mt-6">{t("Calculate your investment","अपना निवेश कैलकुलेट करें")} <span aria-hidden="true">→</span></Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              [t("Total cost","कुल लागत"),"₹"],
              [t("Loan & EMI","लोन और EMI"),"⌂"],
              [t("ROI & rental yield","ROI और किराया"),"↗"],
              [t("PDF report","PDF रिपोर्ट"),"▤"],
            ].map(([label,symbol])=><div key={label} className="rounded-xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm"><span className="text-2xl text-gold">{symbol}</span><p className="mt-2 text-sm font-semibold text-white">{label}</p></div>)}
          </div>
        </div>
      </div>
    </section>
    <KnowledgeHubPromo hi={hi}/>
    <section className="wrap py-14"><h2 className="mb-6 text-3xl">{t("Latest properties","नई संपत्तियाँ")}</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{available.slice(0,3).map(p=><Card key={p.id} p={p} hi={hi}/>)}</div><Link href="/properties" className="btn mt-8">{t("View all properties","सभी संपत्तियाँ देखें")}</Link></section></>;
}
