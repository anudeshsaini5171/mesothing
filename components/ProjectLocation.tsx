import { isMapsUrl, mapQuery } from "@/lib/maps";
export default async function ProjectLocation({address,mapUrl,hi}:{address:string;mapUrl?:string;hi:boolean}){
  const q=encodeURIComponent(await mapQuery(mapUrl,address));
  const open=mapUrl&&isMapsUrl(mapUrl)?mapUrl:`https://www.google.com/maps/search/?api=1&query=${q}`;
  return <section className="border border-gold/30 p-4 sm:p-6">
    <h2 className="text-2xl text-gold sm:text-3xl">{hi?"प्रोजेक्ट का स्थान":"Project Location"}</h2>
    <p className="mt-2 break-words text-neutral-300">{address}</p>
    <div className="relative mt-4">
      <iframe title={`Map: ${address}`} loading="lazy" className="h-80 w-full sm:h-96" src={`https://www.google.com/maps?q=${q}&z=15&output=embed`}/>
      <a href={open} target="_blank" rel="noopener noreferrer" className="absolute left-3 top-3 border border-gold bg-ink px-4 py-3 text-sm font-semibold text-gold shadow-lg hover:bg-gold hover:text-ink">{hi?"मैप्स में खोलें":"Open in Maps"} ↗</a>
    </div>
  </section>;
}
