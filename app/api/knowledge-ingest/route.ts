import {NextResponse} from "next/server";
import {createClient} from "@supabase/supabase-js";
import {createHash} from "crypto";
export const runtime="nodejs";
const feeds=[
 {category:"news",q:"real estate India property market"},
 {category:"news",q:"Jaipur Rajasthan property real estate infrastructure"},
 {category:"legal",q:"India RERA real estate rules property registration"},
 {category:"investment",q:"India real estate investment housing market"}
];
function clean(s:string){return s.replace(/<!\[CDATA\[|\]\]>/g,"").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").trim();}
function tag(xml:string,name:string){const m=xml.match(new RegExp("<"+name+"[^>]*>([\\s\\S]*?)</"+name+">","i"));return m?clean(m[1]):"";}
export async function GET(req:Request){
 const secret=process.env.KNOWLEDGE_INGEST_SECRET;
 if(!secret||req.headers.get("authorization")!==`Bearer ${secret}`)return NextResponse.json({error:"Unauthorized"},{status:401});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key)return NextResponse.json({error:"Server-side Supabase credentials are not configured."},{status:503});
 const supabase=createClient(url,key,{auth:{persistSession:false}});
 let inserted=0,skipped=0,errors:string[]=[];
 for(const feed of feeds){try{
  const q=encodeURIComponent(feed.q);const response=await fetch(`https://news.google.com/rss/search?q=${q}&hl=en-IN&gl=IN&ceid=IN:en`,{headers:{"User-Agent":"meSothingKnowledgeBot/1.0"},signal:AbortSignal.timeout(12000),cache:"no-store"});
  if(!response.ok)throw new Error("RSS request failed: "+response.status);
  const xml=await response.text();const items=[...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0,12);
  for(const match of items){const block=match[1],title=tag(block,"title"),link=tag(block,"link"),desc=tag(block,"description"),source=tag(block,"source");if(!title||!link||!/^https?:\/\//i.test(link))continue;
   const slug=title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,70)+"-"+createHash("sha1").update(link).digest("hex").slice(0,8);
   const summary=desc.replace(/\s+/g," ").slice(0,500)||"Imported from an external news feed. Review the original source and write an accurate summary before publishing.";
   const {error}=await supabase.from("knowledge_articles").upsert({title,slug,category:feed.category,summary,body:"",source_name:source||"Google News feed — verify publisher",source_url:link,status:"pending"}, {onConflict:"source_url",ignoreDuplicates:true});
   if(error)errors.push(error.message);else inserted++;
  }
 }catch(e){errors.push(String(e));}}
 return NextResponse.json({ok:errors.length===0,inserted,skipped,errors:errors.slice(0,8),message:"Imported items remain pending until an admin approves them."});
}