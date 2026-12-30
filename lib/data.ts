import { createClient } from "@supabase/supabase-js";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const db = url && key ? createClient(url, key) : null;
export const TYPES = ["plot","commercial","township","flat","villa"] as const;
export type Property = { id:string; title:string; title_hi?:string; type:string; location:string; price:number; area:number; description:string; description_hi?:string; images:string[]; video_url?:string; rera?:string; address?:string; map_url?:string; is_demo:boolean };
const demo = (id:string,title:string,type:string,location:string,price:number,area:number):Property => ({id,title,type,location,price,area,description:"Demo listing for illustration only. Not a real offer.",images:[],is_demo:true});
const DEMO = [demo("demo-1","Demo Gold Plot","plot","Ajmer Road, Jaipur",2500000,150),demo("demo-2","Demo Business Square","commercial","Tonk Road, Jaipur",9500000,900),demo("demo-3","Demo Green Township","township","Jagatpura, Jaipur",3200000,200),demo("demo-4","Demo Family Flat","flat","Mansarovar, Jaipur",4800000,1200),demo("demo-5","Demo Courtyard Villa","villa","Vaishali Nagar, Jaipur",14000000,2400)];
export async function getProperties():Promise<Property[]> {
  if (!db) return DEMO;
  const { data, error } = await db.from("properties").select("*").order("created_at",{ascending:false});
  if (error) throw new Error(error.message);
  return data as Property[];
}
export const inr = (n:number) => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
export const unit = (t:string) => t==="plot"||t==="township" ? "sq yd" : "sq ft";
export const wa = (msg:string) => process.env.NEXT_PUBLIC_WHATSAPP ? `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP}?text=${encodeURIComponent(msg)}` : "/contact";

export function getBrowserAuthClient() {
  if (!url || !key) return null;
  if (typeof window !== "undefined" && window.sessionStorage.getItem("mesothing-auth-session-only") === "yes") {
    return createClient(url, key, {
      auth: { storage: window.sessionStorage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
  }
  return db;
}
