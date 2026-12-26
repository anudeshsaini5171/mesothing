import { getProperties } from "@/lib/data";
export const dynamic="force-dynamic";
export default async function sitemap(){
  const base=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";
  const paths=["","/properties","/residential-plots","/commercial-properties","/townships","/township-documents","/about","/investment-guide","/contact",...(await getProperties()).filter(p=>!p.is_demo).map(p=>`/property/${p.id}`)];
  return paths.map(p=>({url:base+p}));
}
