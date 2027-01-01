import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.hostname === "mesothing.vercel.app") {
    const destination = new URL(request.url);
    destination.protocol = "https:";
    destination.hostname = "mesothingpdas.com";
    destination.port = "";
    return NextResponse.redirect(destination, 301);
  }

  return NextResponse.next();
}
