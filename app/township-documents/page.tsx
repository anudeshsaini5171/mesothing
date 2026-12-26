import { getT } from "@/lib/i18n";
import { getProperties } from "@/lib/data";
import DocumentCenter from "@/components/DocumentCenter";
export const metadata={title:"Township Documents",description:"View and download official project documents.",alternates:{canonical:"/township-documents"}};
export default async function Page(){
  const {hi,t}=await getT();
  const townships=(await getProperties()).filter(p=>p.type==="township").map(p=>({id:p.id,title:(hi&&p.title_hi)||p.title}));
  return <section className="wrap rise py-12"><h1 className="text-4xl text-gold">{t("Township Documents","टाउनशिप दस्तावेज़")}</h1>
    <p className="mt-2 text-neutral-300">{t("View and download official project documents.","आधिकारिक प्रोजेक्ट दस्तावेज़ देखें और डाउनलोड करें।")}</p>
    <DocumentCenter townships={townships} hi={hi}/></section>;
}
