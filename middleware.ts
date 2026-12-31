import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const publicPaths = new Set([
  "/welcome",
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/terms-of-service",
  "/request-data-deletion",
  "/privacy-policy.html",
]);

function isAdminPath(pathname: string) {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (isAdminPath(pathname)) return NextResponse.next();

  if (!supabaseUrl || !supabaseKey) {
    if (publicPaths.has(pathname)) return NextResponse.next();
    const destination = request.nextUrl.clone();
    destination.pathname = "/login";
    destination.search = "";
    destination.searchParams.set("setup", "required");
    return NextResponse.redirect(destination);
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();

  if (publicPaths.has(pathname)) {
    if (user && (pathname === "/welcome" || pathname === "/login" || pathname === "/signup")) {
      const destination = request.nextUrl.clone();
      destination.pathname = "/intro";
      destination.search = "";
      return NextResponse.redirect(destination);
    }
    return response;
  }

  if (!user) {
    const destination = request.nextUrl.clone();
    destination.pathname = "/welcome";
    destination.search = "";
    return NextResponse.redirect(destination);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/|manifest.json|sw.js|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)",
  ],
};
