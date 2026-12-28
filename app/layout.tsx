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
  const nav=[["/",t("Home","होम")],["/properties",t("Properties","संपत्तियाँ")],["/residential-plots",t("Plots","प्लॉट")],["/commercial-properties",t("Commercial","व्यावसायिक")],["/townships",t("Townships","टाउनशिप")],["/township-documents",t("Documents","दस्तावेज़")],["/about",t("About","परिचय")],["/investment-guide",t("Guide","निवेश गाइड")],["/contact",t("Contact","संपर्क")]];
  return <html lang={hi?"hi":"en"}><head>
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
    <header className="border-b border-gold/30"><nav className="wrap flex flex-wrap items-center gap-4 py-4 text-sm"><Link href="/" className="mr-auto flex items-center gap-3">
  <img src="/new-logo.PNG" alt="meSothing logo" className="h-12 w-12 rounded-full object-cover ring-2 ring-gold/50" />
  <span className="font-serif text-3xl font-bold tracking-wide text-gold">meSothing</span>
</Link>{nav.map(([h,l])=><Link key={h} href={h} className="hover:text-gold">{l}</Link>)}<Lang hi={hi}/></nav></header>
    <main className="min-h-screen">{children}</main>
    <footer className="border-t border-gold/30 py-8"><div className="wrap"><p className="text-gold">Your Wealth Creator Anudesh</p><p>meSothing, Jaipur, Rajasthan, India</p><p className="mt-3"><a href="/privacy-policy.html" className="text-gold underline underline-offset-4 hover:opacity-80">Privacy Policy</a></p></div></footer>
    <a href={wa("Hello meSothing, I have a property inquiry.")} className="btn fixed bottom-36 right-4">WhatsApp</a>
    <a href="https://www.instagram.com/anudeshsaini5171/" target="_blank" rel="noopener noreferrer" aria-label="Follow meSothing on Instagram" className="btn fixed bottom-20 right-4">Instagram</a>
    <a href="https://www.facebook.com/share/1Db6giZnnM/" target="_blank" rel="noopener noreferrer" aria-label="Visit meSothing on Facebook" className="btn fixed bottom-4 right-4">Facebook</a>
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