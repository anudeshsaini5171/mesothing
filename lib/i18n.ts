import { cookies } from "next/headers";
export async function getT(){
  const hi = (await cookies()).get("lang")?.value==="hi";
  return { hi, t:(en:string,h:string)=> hi?h:en };
}
