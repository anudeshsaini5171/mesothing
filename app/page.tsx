import Link from "next/link";
import { getT } from "@/lib/i18n";
import { getProperties } from "@/lib/data";
import { Card } from "@/components/List";
import HomeSlider from "@/components/HomeSlider";
import KnowledgeHubPromo from "@/components/KnowledgeHubPromo";

export default async function Home(){
  const {hi,t}=await getT();
  const items=await getProperties();
  const available=items.filter(p=>!p.is_demo);

  return <>
    <HomeSlider items={available} hi={hi} description="Plots, commercial spaces, townships, flats and villas in Jaipur."/>

    <section className="home-hero-section home-search-section rise" aria-label="Search properties">
      <div className="wrap">
        <div className="home-search-panel">
          <div className="home-search-copy">
            <span className="home-section-kicker">meSothing · Jaipur</span>
            <h2>{t("meSothing – Your Wealth Creator Anudesh","meSothing – Your Wealth Creator Anudesh")}</h2>
            <p>{t("Plots, commercial spaces, townships, flats and villas in Jaipur.","जयपुर में प्लॉट, व्यावसायिक स्थान, टाउनशिप, फ़्लैट और विला।")}</p>
          </div>
          <form action="/properties" className="home-search-form">
            <label className="home-search-label" htmlFor="home-property-search">{t("Find your property","अपनी प्रॉपर्टी खोजें")}</label>
            <div className="home-search-controls">
              <input id="home-property-search" name="q" className="input" aria-label="Search" placeholder={t("Search a location","स्थान खोजें")}/>
              <button className="btn">{t("Search","खोजें")} <span aria-hidden="true">↗</span></button>
            </div>
          </form>
        </div>
      </div>
    </section>

    <section aria-labelledby="investment-calculator-promo" className="wrap home-investment-section">
      <div className="home-investment-promo home-signature-panel">
        <div className="home-investment-copy">
          <p className="home-section-kicker">{t("meSothing · Smart Investment Suite","meSothing · स्मार्ट निवेश सुविधा")}</p>
          <h2 id="investment-calculator-promo">{t("Plan your property investment with confidence.","अपने प्रॉपर्टी निवेश की योजना समझदारी से बनाएं।")}</h2>
          <p>{t("Estimate the complete purchase cost, booking amount, loan EMI, rental yield and potential future value — all in one place.","कुल खरीद लागत, बुकिंग राशि, लोन EMI, किराये की आय और संभावित भविष्य मूल्य का अनुमान एक ही जगह लगाएं।")}</p>
          <Link href="/investment-calculator" className="btn home-signature-cta">{t("Calculate your investment","अपना निवेश कैलकुलेट करें")} <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="home-investment-features">
          {[
            [t("Total cost","कुल लागत"),"₹"],
            [t("Loan & EMI","लोन और EMI"),"⌂"],
            [t("ROI & rental yield","ROI और किराया"),"↗"],
            [t("PDF report","PDF रिपोर्ट"),"▤"],
          ].map(([label,symbol],i)=><div className="home-feature-tile" key={label}>
            <span className="home-feature-index">0{i+1}</span>
            <span className="home-feature-symbol">{symbol}</span>
            <p>{label}</p>
          </div>)}
        </div>
      </div>
    </section>

    <div className="home-knowledge-wrap"><KnowledgeHubPromo hi={hi}/></div>

    <section className="wrap home-latest-section">
      <div className="home-section-heading">
        <div>
          <span className="home-section-kicker">{t("A closer look","एक नज़र")}</span>
          <h2>{t("Latest properties","नई संपत्तियाँ")}</h2>
        </div>
        <Link href="/properties" className="home-view-all">{t("View all properties","सभी संपत्तियाँ देखें")} <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="home-latest-grid">{available.slice(0,3).map(p=><Card key={p.id} p={p} hi={hi}/>)}</div>
      <Link href="/properties" className="btn home-mobile-view-all">{t("View all properties","सभी संपत्तियाँ देखें")} <span aria-hidden="true">↗</span></Link>
    </section>
  </>;
}
