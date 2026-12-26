export const BUCKET = "township-documents";
export const CATEGORIES = [
  ["rera","RERA Registration Certificate","RERA पंजीकरण प्रमाणपत्र"],
  ["approval","JDA / UIT Approval Letter","JDA / UIT अनुमोदन पत्र"],
  ["township_map","Township Map","टाउनशिप मानचित्र"],
  ["zonal_map","Zonal Map","ज़ोनल मानचित्र"],
  ["brochure","Township Brochure","टाउनशिप ब्रोशर"],
] as const;
export type Doc = { id:string; township_id:string; category:string; title:string; file_path:string; published:boolean };
export type Township = { id:string; title:string };
