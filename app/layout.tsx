import Script from "next/script";
import "./globals.css";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { getT } from "@/lib/i18n";
import { wa } from "@/lib/data";
import { Lang } from "@/components/Client";
export const metadata={
  metadataBase:new URL(SITE_URL),
  applicationName:"meSothing",
  alternates:{canonical:"./"},
  title:{default:"meSothing | Jaipur Real Estate, Plots & Townships",template:"%s | meSothing"},
  description:"meSothing is a Jaipur real estate brand for residential plots, commercial properties, townships, flats and villas in Rajasthan.",
  keywords:["meSothing","meSothing Jaipur","meSothing real estate","Jaipur plots","Jaipur townships","Jaipur property"],
  openGraph:{
    url:"./",
    siteName:"meSothing",
    title:"meSothing | Jaipur Real Estate, Plots & Townships",
    description:"Explore residential plots, commercial properties, townships, flats and villas in Jaipur with meSothing.",
    type:"website" as const
  },
  twitter:{
    card:"summary_large_image" as const,
    title:"meSothing | Jaipur Real Estate",
    description:"Explore plots, townships and properties in Jaipur with meSothing."
  }
};
export default async function Layout({children}:{children:React.ReactNode}){
  const {hi,t}=await getT();
  const nav=[["/",t("Home","होम")],["/properties",t("Properties","संपत्तियाँ")],["/residential-plots",t("Plots","प्लॉट")],["/commercial-properties",t("Commercial","व्यावसायिक")],["/townships",t("Townships","टाउनशिप")],["/investment-calculator",t("Calculator","कैलकुलेटर")],["/township-documents",t("Documents","दस्तावेज़")],["/document-library",t("Advanced Library","एडवांस्ड लाइब्रेरी")],["/about",t("About","परिचय")],["/investment-guide",t("Guide","निवेश गाइड")],["/contact",t("Contact","संपर्क")]];
  return <html lang={hi?"hi":"en"}><head>
  <script dangerouslySetInnerHTML={{__html:`(function(){try{var t=localStorage.getItem("mesothing-theme")||localStorage.getItem("mesothing-admin-theme")||"system";var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light";}catch(e){}})();`}} />
  <link rel="manifest" href="/manifest.json" />
  <meta name="theme-color" content="#111111" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-title" content="meSothing" />
  <link
    rel="stylesheet"
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Playfair+Display:wght@500;700&family=Noto+Sans+Devanagari&display=swap"
  />
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "RealEstateAgent",
            "@id": SITE_URL + "/#organization",
            "name": "meSothing",
            "alternateName": "meSothing Jaipur",
            "sameAs": [
              "https://www.instagram.com/anudeshsaini5171/",
              "https://www.facebook.com/share/1Db6giZnnM/"
            ],
            "url": SITE_URL,
            "logo": SITE_URL + "/new-logo.PNG",
            "image": SITE_URL + "/new-logo.PNG",
            "description": "meSothing is a real estate brand in Jaipur, Rajasthan, featuring residential plots, commercial properties, townships, flats and villas.",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Jaipur",
              "addressRegion": "Rajasthan",
              "addressCountry": "IN"
            }
          },
          {
            "@type": "WebSite",
            "@id": SITE_URL + "/#website",
            "name": "meSothing",
            "alternateName": "meSothing Jaipur",
            "url": SITE_URL,
            "publisher": { "@id": SITE_URL + "/#organization" },
            "inLanguage": ["en", "hi"]
          }
        ]
      })
    }}
  />
</head><body>
  <Script id="pwa-register" strategy="afterInteractive">
  {`if ("serviceWorker" in navigator) { window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function (error) { console.error("Service worker registration failed:", error); }); }); }`}
  </Script>
  <script
  src="/mesothing-intro.js"
  data-bg="/images/township.PNG"
></script>
    <header className="border-b border-gold/30"><nav className="wrap flex flex-wrap items-center gap-4 py-4 text-sm"><Link href="/" className="relative mr-auto flex items-center gap-3">
  <img src="/new-logo.PNG" alt="meSothing logo" className="h-12 w-12 rounded-full object-cover ring-2 ring-gold/50" />
  <span className="meso-wordmark font-serif text-3xl font-bold tracking-wide text-gold"><span className="meso-letter meso-letter-1">m</span><span className="meso-letter meso-letter-2">e</span><span className="meso-letter meso-letter-3">S</span><span className="meso-letter meso-letter-4">o</span><span className="meso-letter meso-letter-5">t</span><span className="meso-letter meso-letter-6">h</span><span className="meso-letter meso-letter-7">i</span><span className="meso-letter meso-letter-8">n</span><span className="meso-final-g">g</span></span>
  <svg className="meso-trail-svg" viewBox="0 0 260 64" aria-hidden="true">
    <path className="meso-continuous-trail" pathLength="1000" d="M24 47 A23 23 0 1 0 24 1 A23 23 0 1 0 24 47 A23 23 0 1 0 24 1 A23 23 0 1 0 24 47 A23 23 0 1 0 24 1 A23 23 0 1 0 24 47 A23 23 0 1 0 24 1 A23 23 0 1 0 24 47 A23 23 0 1 0 24 1 A23 23 0 1 0 24 47" />
  </svg>
</Link>{nav.map(([h,l])=><Link key={h} href={h} className="hover:text-gold">{l}</Link>)}<Lang hi={hi}/></nav></header>
    <main className="min-h-screen">{children}</main>
    <footer className="border-t border-gold/30 py-8"><div className="wrap"><p className="text-gold">Your Wealth Creator Anudesh</p><p>meSothing, Jaipur, Rajasthan, India</p><div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm"><a href="/privacy-policy.html" className="text-gold underline underline-offset-4 hover:opacity-80">Privacy Policy</a><a href="/terms-of-service" className="text-gold underline underline-offset-4 hover:opacity-80">Terms of Service</a><a href="/request-data-deletion" className="text-gold underline underline-offset-4 hover:opacity-80">Request Data Deletion</a></div></div></footer>
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
    <a href={wa("Hello meSothing, I have a property inquiry.")} aria-label="Contact meSothing on WhatsApp" className="btn !inline-flex !w-[150px] !h-12 items-center justify-center gap-1">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6A11.8 11.8 0 0 0 20.5 3.5ZM12 21a9.7 9.7 0 0 1-4.9-1.3l-.4-.2-3.6 1 1-3.5-.2-.4A9.7 9.7 0 1 1 12 21Zm5.3-7.3c-.3-.2-1.7-.9-2-.9s-.5-.2-.7.2-.8.9-1 1.1-.4.2-.7.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4a11 11 0 0 0 4.2 3.7c.6.3 1.1.5 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.7-.7 1.9-1.4s.2-1.3.2-1.4-.2-.2-.5-.4Z"/></svg>
      WhatsApp
    </a>
    <a href="https://www.instagram.com/anudeshsaini5171/" target="_blank" rel="noopener noreferrer" aria-label="Follow meSothing on Instagram" className="btn !inline-flex !w-[150px] !h-12 items-center justify-center gap-1">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/></svg>
      Instagram
    </a>
    <a href="https://www.facebook.com/share/1Db6giZnnM/" target="_blank" rel="noopener noreferrer" aria-label="Visit meSothing on Facebook" className="btn !inline-flex !w-[150px] !h-12 items-center justify-center gap-1">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8h3.4Z"/></svg>
      Facebook
    </a>
    </div>
  <Script
  src="https://www.googletagmanager.com/gtag/js?id=G-FFTJ8BM2MP"
  strategy="afterInteractive"
 />
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-FFTJ8BM2MP');
  `}
</Script>
</body></html>;
}
