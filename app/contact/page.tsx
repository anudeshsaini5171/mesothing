import { getT } from "@/lib/i18n";
import { Lead } from "@/components/Client";

export const metadata = {
  title: "Contact Anudesh Saini | meSothing",
  description:
    "Connect with Anudesh Saini for property details, investment opportunities and site visits in Jaipur.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Contact Anudesh Saini | meSothing",
    description:
      "Connect with us for property details and site visits in Jaipur.",
    type: "website",
  },
};

const whatsapp = "https://wa.me/919950646443";

function ActionIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
      {children}
    </span>
  );
}

export default async function ContactPage() {
  const { hi, t } = await getT();

  return (
    <main className="wrap rise space-y-10 py-12">
      <section className="max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[.28em] text-gold">
          MESOTHING · JAIPUR
        </p>
        <h1 className="text-3xl font-semibold leading-tight sm:text-5xl">
          Let's Find Your Perfect Property
        </h1>
        <p className="mt-3 text-lg font-medium text-gold">
          Your Wealth Creator Anudesh
        </p>
        <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-300">
          Whether you are looking for a residential plot, commercial property,
          township, flat or villa — we are here to help you make a better
          property decision.
        </p>
      </section>

      <div aria-hidden="true" className="flex items-center gap-3 py-1">
        <span className="h-[3px] w-12 rounded-full bg-gold/90" />
        <span className="h-[3px] w-3 rounded-full bg-gold/70" />
        <span className="h-[3px] w-3 rounded-full bg-gold/50" />
        <span className="h-[3px] w-3 rounded-full bg-gold/35" />
      </div>

      <section className="max-w-3xl">
        <h1 className="text-3xl font-semibold leading-tight sm:text-5xl">
          Property Enquiry &amp; Consultation Centre
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-300">
          {t(
            "Looking to buy a plot, commercial space, township, flat or villa? Connect with us for property details and site-visit assistance.",
            "प्लॉट, कमर्शियल स्पेस, टाउनशिप, फ्लैट या विला खरीदना चाहते हैं? प्रॉपर्टी की जानकारी और साइट विज़िट के लिए हमसे संपर्क करें।"
          )}
        </p>
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group min-h-44 border border-gold/30 bg-white/[.03] p-4 transition hover:-translate-y-1 hover:border-gold sm:p-5"
        >
          <ActionIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
              <path d="M20 11.5a8.2 8.2 0 0 1-12.1 7.2L4 20l1.3-3.8A8.2 8.2 0 1 1 20 11.5Z" />
              <path d="M9 8.5c.3 2.4 2.1 4.2 4.5 4.5l1.2-1.2 2 1c-.2 1.5-1.2 2.2-2.6 2-3.8-.6-6.3-3.1-6.9-6.9-.2-1.4.5-2.4 2-2.6l1 2L9 8.5Z" />
            </svg>
          </ActionIcon>
          <h2 className="font-semibold">{t("WhatsApp", "व्हाट्सऐप")}</h2>
          <p className="mt-2 text-xs leading-5 text-neutral-400">
            {t("Get quick property details and project information.", "प्रॉपर्टी और प्रोजेक्ट की जानकारी पाएँ।")}
          </p>
        </a>

        <a
          href="tel:+919950646443"
          className="group min-h-44 border border-gold/30 bg-white/[.03] p-4 transition hover:-translate-y-1 hover:border-gold sm:p-5"
        >
          <ActionIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
              <path d="M5 3h4l2 5-2.5 1.5a15 15 0 0 0 6 6L16 13l5 2v4c0 1-1 2-2 2C10 20 4 14 3 5c0-1 1-2 2-2Z" />
            </svg>
          </ActionIcon>
          <h2 className="font-semibold">{t("Call Us", "कॉल करें")}</h2>
          <p className="mt-2 text-xs leading-5 text-neutral-400">
            {t("Speak directly with our property consultant.", "हमारे प्रॉपर्टी कंसल्टेंट से सीधे बात करें।")}
          </p>
        </a>

        <a
          href={`${whatsapp}?text=I%20would%20like%20to%20schedule%20my%20free%20property%20site%20visit.`}
          target="_blank"
          rel="noopener noreferrer"
          className="group min-h-44 border border-gold/50 bg-gold/[.07] p-4 transition hover:-translate-y-1 hover:border-gold sm:p-5"
        >
          <ActionIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </ActionIcon>
          <h2 className="font-semibold">{t("Site Visit", "साइट विज़िट")}</h2>
          <p className="mt-2 text-xs font-semibold leading-5 text-gold">
            Schedule Your Free Site Visit on WhatsApp
          </p>
        </a>

        <a
          href="#property-enquiry"
          className="group min-h-44 border border-gold/30 bg-white/[.03] p-4 transition hover:-translate-y-1 hover:border-gold sm:p-5"
        >
          <ActionIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
              <path d="M7 3h10a2 2 0 0 1 2 2v16H5V5a2 2 0 0 1 2-2Z" />
              <path d="M8 8h8M8 12h8M8 16h5" />
            </svg>
          </ActionIcon>
          <h2 className="font-semibold">{t("Enquiry Form", "पूछताछ फ़ॉर्म")}</h2>
          <p className="mt-2 text-xs leading-5 text-neutral-400">
            {t("Share your requirement and budget with us.", "अपनी ज़रूरत और बजट हमें बताएँ।")}
          </p>
        </a>
      </section>

      <section className="grid items-start gap-6 lg:grid-cols-[1.05fr_.95fr]">
        <Lead hi={hi} property="General Inquiry" />
        <div className="space-y-5">
          <div className="border border-gold/30 bg-white/[.03] p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[.22em] text-gold">
              {t("YOUR PROPERTY CONSULTANT", "आपके प्रॉपर्टी कंसल्टेंट")}
            </p>
            <h2 className="mt-3 text-2xl font-semibold">Anudesh Saini</h2>
            <p className="mt-1 text-sm text-neutral-400">
              Your Wealth Creator Anudesh
            </p>
            <p className="mt-4 text-sm leading-6 text-neutral-300">
              {t(
                "Connect with us to discuss your property requirement, get project information or plan a site visit in Jaipur.",
                "अपनी प्रॉपर्टी की ज़रूरत, प्रोजेक्ट की जानकारी या जयपुर में साइट विज़िट के लिए हमसे बात करें।"
              )}
            </p>
            <p className="mt-5 text-xs text-neutral-500">WhatsApp / Call: +91 99506 46443</p>
          </div>

          <div className="overflow-hidden border border-white/10">
            <div className="p-4">
              <h2 className="font-semibold">{t("Find us in Jaipur", "जयपुर में हमारा स्थान")}</h2>
              <p className="mt-1 text-sm text-neutral-400">
                {t("Contact us to arrange a meeting or property site visit.", "मीटिंग या प्रॉपर्टी साइट विज़िट तय करने के लिए संपर्क करें।")}
              </p>
            </div>
            <iframe
              title="Map of Jaipur"
              className="h-72 w-full"
              loading="lazy"
              src="https://www.google.com/maps?q=Jaipur,Rajasthan&output=embed"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
