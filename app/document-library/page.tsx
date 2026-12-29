import { getT } from "@/lib/i18n";
import { getProperties } from "@/lib/data";
import EnhancedDocumentLibrary from "@/components/EnhancedDocumentLibrary";

export const metadata = {
  title: "Advanced Document Library | meSothing",
  description: "Search, preview and explore published property documents by project on meSothing.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/document-library" },
};

export default async function DocumentLibraryPage() {
  const { hi } = await getT();
  const projects = (await getProperties()).map(p => ({
    id: p.id,
    title: p.title,
    title_hi: p.title_hi ?? null,
  }));
  return <EnhancedDocumentLibrary projects={projects} hi={hi} />;
}
