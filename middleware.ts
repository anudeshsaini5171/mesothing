import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const publicExact = new Set([
  "/welcome", "/login", "/signup", "/intro", "/forgot-password", "/reset-password",
  "/terms-of-service", "/request-data-deletion", "/privacy-policy.html", "/auth/callback",
  "/about", "/contact", "/knowledge-hub", "/properties", "/residential-plots",
  "/commercial-properties", "/townships", "/investment-guide",
]);

const publicPrefixes = ["/knowledge-hub/", "/property/"];

function isPublicPath(pathname: string) {
  return publicExact.has(pathname) || publicPrefixes.some((prefix) => pathname.startsWith(prefix));
}

function isAdminSubpath(pathname: string) {
  return pathname.startsWith("/admin/") && pathname !== "/admin/";
}

function safeNext(value: string | null) {
  return value && value.startsWith("/") && !value.startsWith("//") && !value.includes("\\") ? value : "/dashboard";
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  // /admin is the sign-in screen; all nested admin tools require a verified admin.
  if (pathname === "/admin" || pathname === "/admin/") return NextResponse.next();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    if (isPublicPath(pathname)) return NextResponse.next();
    const destination = request.nextUrl.clone();
    destination.pathname = "/login";
    destination.search = "";
    destination.searchParams.set("setup", "required");
    return NextResponse.redirect(destination);
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() { return request.cookies.getAll(); },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();

  if (isPublicPath(pathname)) {
    if (user && (pathname === "/welcome" || pathname === "/login" || pathname === "/signup")) {
      const destination = request.nextUrl.clone();
      destination.pathname = safeNext(request.nextUrl.searchParams.get("next"));
      destination.search = "";
      return NextResponse.redirect(destination);
    }
    return response;
  }

  if (!user) {
    const destination = request.nextUrl.clone();
    const requested = pathname + request.nextUrl.search;
    destination.pathname = isAdminSubpath(pathname) ? "/admin" : "/welcome";
    destination.search = "";
    if (!isAdminSubpath(pathname)) destination.searchParams.set("next", requested);
    return NextResponse.redirect(destination);
  }

  if (isAdminSubpath(pathname)) {
    const { data: isAdmin, error } = await supabase.rpc("is_admin");
    if (error || isAdmin !== true) {
      const destination = request.nextUrl.clone();
      destination.pathname = "/";
      destination.search = "?access=denied";
      return NextResponse.redirect(destination);
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/|manifest.json|sw.js|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)"],
};
