import { SITE_URL } from "@/lib/site";
import { getProperties } from "@/lib/data";
export const dynamic="force-dynamic";
export default async function sitemap(){
  const paths=["","/properties","/residential-plots","/commercial-properties","/townships","/township-documents","/about","/investment-guide","/contact","/smart-search","/market-insights","/knowledge-hub",...(await getProperties()).filter(p=>!p.is_demo).map(p=>`/property/${p.id}`)];
  return paths.map(p=>({url:SITE_URL+p}));
}
