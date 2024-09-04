import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  console.log("Removed all the API calls from middleware")
  return response;
}

export const config = {
  matcher: [
    "/",
    "/dashboard/",
    "/contracts",
    "/contracts/(.*)",
    "/organizations",
    "/organizations/(.*)",
    "/restrict-access",
  ],
};
