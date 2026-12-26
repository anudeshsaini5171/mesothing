
import { getT } from "@/lib/i18n";

const title = "About Anudesh Saini | meSothing";
const description =
  "Anudesh Saini is the founder of meSothing, a Jaipur-based real estate business.";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description },
};

export default async function About() {
  const { t } = await getT();

  const details = [
    [t("Brand Name", "ब्रांड का नाम"), "meSothing"],
    [t("Founder", "संस्थापक"), "Anudesh Saini"],
    [t("Location", "स्थान"), t("Jaipur, Rajasthan, India", "जयपुर, राजस्थान, भारत")],
  ];

  return (
    <section className="wrap rise py-12 sm:py-20">
      <p className="text-gold">meSothing</p>

      <h1 className="mt-2 text-4xl sm:text-5xl">
        {t("About Anudesh Saini", "अनुदेश सैनी के बारे में")}
      </h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-5">
        <div className="space-y-5 text-lg leading-relaxed text-neutral-300 lg:col-span-3">
          <p>
            {t(
              "Anudesh Saini is the founder of meSothing, a Jaipur-based real estate business.",
              "अनुदेश सैनी meSothing के संस्थापक हैं। यह जयपुर स्थित एक रियल एस्टेट व्यवसाय है।"
            )}
          </p>

          <p>
            {t(
              "meSothing deals in residential plots, commercial properties, townships, flats and villas.",
              "meSothing आवासीय प्लॉट, कमर्शियल प्रॉपर्टी, टाउनशिप, फ्लैट और विला में काम करता है।"
            )}
          </p>

          <p className="border-l-2 border-gold pl-5 text-white">
            {t(
              "Our mission is to help people find the right property and make smarter real estate investment decisions.",
              "हमारा उद्देश्य लोगों को सही प्रॉपर्टी चुनने और बेहतर रियल एस्टेट निवेश निर्णय लेने में मदद करना है।"
            )}
          </p>
        </div>

        <dl className="h-fit border border-gold/30 p-6 lg:col-span-2">
          {details.map(([label, value]) => (
            <div
              key={label}
              className="border-b border-gold/20 py-3 last:border-0"
            >
              <dt className="text-sm text-gold">{label}</dt>
              <dd className="mt-1 text-xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
