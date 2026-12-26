import { getT } from "@/lib/i18n";

const title = "About Anudesh Saini | Highfly Real Estate";
const description = "Anudesh Saini is the founder of Highfly Real Estate, a premium real estate consultancy in Jaipur, Rajasthan.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description },
};

export default async function About() {
  const { t } = await getT();
  const details = [
    [t("Brand Name", "ब्रांड का नाम"), "Highfly Real Estate"],
    [t("Founder", "संस्थापक"), t("Anudesh Saini", "अनुदेश सैनी")],
    [t("Tagline", "टैगलाइन"), "Your Wealth Creator Anudesh"],
    [t("Location", "स्थान"), t("Jaipur, Rajasthan, India", "जयपुर, राजस्थान, भारत")],
  ];
  return (
    <section className="wrap rise py-12 sm:py-20">
      <p className="text-gold">Your Wealth Creator Anudesh</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{t("About Anudesh Saini", "अनुदेश सैनी के बारे में")}</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-5">
        <div className="space-y-5 text-lg leading-relaxed text-neutral-300 lg:col-span-3">
          <p>{t("Anudesh Saini is the founder of Highfly Real Estate, a premium real estate consultancy based in Jaipur, Rajasthan.", "अनुदेश सैनी Highfly Real Estate के संस्थापक हैं। यह जयपुर, राजस्थान स्थित एक प्रीमियम रियल एस्टेट कंसल्टेंसी है।")}</p>
          <p>{t("Highfly Real Estate specializes in residential plots, commercial properties, premium townships, flats and villas.", "Highfly Real Estate आवासीय प्लॉट, व्यावसायिक संपत्ति, प्रीमियम टाउनशिप, फ़्लैट और विला में विशेषज्ञता रखती है।")}</p>
          <p className="border-l-2 border-gold pl-5 text-white">{t("Our mission is to help people make smart property investment decisions and build long-term wealth through real estate.", "हमारा लक्ष्य लोगों को संपत्ति निवेश के समझदार निर्णय लेने और रियल एस्टेट से दीर्घकालिक संपत्ति बनाने में मदद करना है।")}</p>
        </div>
        <dl className="h-fit border border-gold/30 p-6 lg:col-span-2">
          {details.map(([label, value]) => (
            <div key={label} className="border-b border-gold/20 py-3 last:border-0">
              <dt className="text-sm text-gold">{label}</dt>
              <dd className="mt-1 text-xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
