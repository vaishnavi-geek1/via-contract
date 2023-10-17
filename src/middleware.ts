import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { publicRoutes } from "@/constants";

export function middleware(request: NextRequest) {
  if (
    !request.cookies.has("token") &&
    !publicRoutes.includes(request.nextUrl.pathname)
  ) {
    return NextResponse.redirect(
      new URL("https://via-qa.via-trm-staging.com/", request.url)
    );
  }
  const response = NextResponse.next();
  return response;
}