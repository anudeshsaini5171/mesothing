import {NextResponse} from "next/server";
import {createClient} from "@supabase/supabase-js";

export const runtime="nodejs";

const clean=(s:string)=>s.replace(/<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>/g,"$1").replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\\s+/g," ").trim();
const get=(s:string,t:string)=>{const m=s.match(new RegExp("<"+t+"[^>]*>([\\\\s\\\\S]*?)</"+t+">","i"));return m?clean(m[1]):""};

export async function GET(req:Request){
  const secret=process.env.CRON_SECRET||process.env.KNOWLEDGE_INGEST_SECRET;
  if(!secret||req.headers.get("authorization")!=="Bearer "+secret)
    return NextResponse.json({error:"Unauthorized"},{status:401});

  const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!url||!key) return NextResponse.json({error:"Missing public Supabase connection settings"},{status:503});

  const feeds=(process.env.KNOWLEDGE_RSS_FEEDS||"https://news.google.com/rss/search?q=Jaipur+real+estate+OR+property+market&hl=en-IN&gl=IN&ceid=IN:en,https://news.google.com/rss/search?q=India+real+estate+RERA+property&hl=en-IN&gl=IN&ceid=IN:en")
    .split(",").map(s=>s.trim()).filter(Boolean);
  if(!feeds.length) return NextResponse.json({error:"Configure KNOWLEDGE_RSS_FEEDS"},{status:503});

  const supa=createClient(url,key,{auth:{persistSession:false}});
  let added=0,duplicates=0,errors:string[]=[];
  for(const feed of feeds){
    try{
      const res=await fetch(feed,{signal:AbortSignal.timeout(12000),headers:{"user-agent":"meSothingKnowledge/1.0"}});
      if(!res.ok) throw Error("HTTP "+res.status);
      const xml=await res.text();
      const items=[...xml.matchAll(/<(item|entry)\\b[^>]*>([\\s\\S]*?)<\\/\\1>/gi)].slice(0,15);
      for(const m of items){
        const block=m[2],title=get(block,"title");
        const link=get(block,"link")||block.match(/<link[^>]*href=["']([^"']+)["']/i)?.[1]||get(block,"guid");
        const summary=get(block,"description")||get(block,"summary")||get(block,"content");
        if(!title||!/^https?:\\/\\//i.test(link)) continue;
        const slug=title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,90)+"-"+Buffer.from(link).toString("base64url").slice(0,8);
        const {data,error}=await supa.rpc("ingest_knowledge_article",{
          p_secret:secret,p_title:title,p_slug:slug,p_category:"news",
          p_summary:summary.slice(0,700)||"Imported news item. Add an editorial summary before publishing.",
          p_source_name:new URL(feed).hostname,p_source_url:link
        });
        if(error) throw error;
        if(data) added++; else duplicates++;
      }
    }catch(e){errors.push(feed+": "+(e as Error).message);}
  }
  return NextResponse.json({ok:errors.length===0,added,duplicates,errors,note:"Imported items remain pending; admin approval is required before publication."});
}
