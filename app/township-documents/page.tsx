import { getT } from "@/lib/i18n";
import { getProperties } from "@/lib/data";
import DocumentCenter from "@/components/DocumentCenter";
import EnhancedDocumentLibrary from "@/components/EnhancedDocumentLibrary";

export const metadata = {
  title: "Property Documents | meSothing",
  description: "Explore and download available property and township documents from meSothing.",
  alternates: { canonical: "/township-documents" },
};

export default async function Page() {
  const { hi, t } = await getT();
  const townships = (await getProperties()).map((p) => ({
    id: p.id,
    title: (hi && p.title_hi) || p.title,
  }));

  return (
    <main className="wrap rise py-12 sm:py-16">
      <section className="relative overflow-hidden border border-gold/30 bg-gradient-to-br from-white/[.055] via-transparent to-gold/[.07] p-6 sm:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-gold/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-gold/10" />
        <p className="text-xs font-semibold uppercase tracking-[.28em] text-gold">MESOTHING · DOCUMENT CENTRE</p>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">
          {t("Property Documents","प्रॉपर्टी दस्तावेज़")}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-300 sm:text-base">
          {t(
            "Important property documents, approvals and project information — all in one place. Select a project to view the documents currently available.",
            "महत्वपूर्ण प्रॉपर्टी दस्तावेज़, अनुमोदन और प्रोजेक्ट की जानकारी — सब एक जगह। उपलब्ध दस्तावेज़ देखने के लिए प्रोजेक्ट चुनें।"
          )}
        </p>
        <div aria-hidden="true" className="mt-7 flex items-center gap-3">
          <span className="h-[3px] w-12 rounded-full bg-gold/90" />
          <span className="h-[3px] w-3 rounded-full bg-gold/70" />
          <span className="h-[3px] w-3 rounded-full bg-gold/45" />
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-gold">01 · DOCUMENT LIBRARY</p>
          <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
            {t("Browse by document type","दस्तावेज़ के प्रकार के अनुसार देखें")}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-400">
            {t("Choose a category below. Available files will appear after you select a project.","नीचे दी गई श्रेणी चुनें। प्रोजेक्ट चुनने के बाद उपलब्ध फ़ाइलें दिखाई देंगी।")}
          </p>
        </div>
        <DocumentCenter townships={townships} hi={hi} />
      </section>

      <section className="mt-14 border-t border-gold/20 pt-10">
        <EnhancedDocumentLibrary
          projects={townships.map((x) => ({ id: x.id, title: x.title }))}
          hi={hi}
        />
      </section>

      <aside className="mt-10 border border-white/10 bg-white/[.025] p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">{t("PLEASE NOTE","कृपया ध्यान दें")}</p>
        <p className="mt-2 text-sm leading-6 text-neutral-400">
          {t(
            "Documents shown here are the files published for the selected project. Always check the document details and verify applicable approvals with the concerned authority before making a property decision.",
            "यहाँ चुने गए प्रोजेक्ट के लिए प्रकाशित फ़ाइलें दिखाई जाती हैं। प्रॉपर्टी का निर्णय लेने से पहले दस्तावेज़ों का विवरण जाँचें और लागू अनुमोदनों की संबंधित प्राधिकरण से पुष्टि करें।"
          )}
        </p>
      </aside>
    </main>
  );
}
