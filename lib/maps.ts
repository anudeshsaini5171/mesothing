export function isMapsUrl(value:string){
  try{
    const u=new URL(value);
    if(u.protocol!=="https:") return false;
    if(u.hostname==="maps.app.goo.gl"||u.hostname==="maps.google.com") return true;
    return ["goo.gl","google.com","www.google.com","google.co.in","www.google.co.in"].includes(u.hostname)&&u.pathname.startsWith("/maps");
  }catch{return false}
}
// Short share links hold no coordinates, so follow the redirect (Google hosts only)
async function expand(url:string){
  for(let i=0;i<3&&/goo\.gl/.test(new URL(url).hostname);i++){
    try{
      const res=await fetch(url,{redirect:"manual",next:{revalidate:86400},signal:AbortSignal.timeout(4000)});
      const next=res.headers.get("location");
      if(!next||!isMapsUrl(next)) break;
      url=next;
    }catch{break}
  }
  return url;
}
export async function mapQuery(mapUrl:string|undefined,address:string){
  if(!mapUrl||!isMapsUrl(mapUrl)) return address;
  let url=await expand(mapUrl);
  try{url=decodeURIComponent(url)}catch{}
  const n="(-?\\d+\\.\\d+)";
  // exact pin first, map view centre (@) last
  for(const re of [`!3d${n}!4d${n}`,`[?&](?:q|query|ll)=${n},[\\s+]*${n}`,`/(?:place|search)/${n},[\\s+]*${n}`,`@${n},${n}`]){
    const m=url.match(new RegExp(re)); if(m) return `${m[1]},${m[2]}`;
  }
  const text=url.match(/[?&](?:q|query)=([^&]+)/)?.[1]??url.match(/\/place\/([^/?]+)/)?.[1];
  return text?text.replace(/\+/g," "):address;
}
