import Link from "next/link";
export const metadata={robots:{index:false,follow:false}};
export default function AdminLayout({children}:{children:React.ReactNode}){
  return <><nav className="wrap flex flex-wrap gap-6 pt-6 text-gold"><Link href="/admin">Properties Management</Link><Link href="/admin/documents">Township Documents Management</Link><Link href="/admin/knowledge">Knowledge Hub Review</Link></nav>{children}</>;
}
