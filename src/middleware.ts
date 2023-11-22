import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { protectedRoutes } from "@/constants";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // if (request.cookies.has("token")) {
  //   if (protectedRoutes.includes(request.nextUrl.pathname)) {
  //     const token = request.cookies.get("token");
  //     const parsedToken = JSON.parse(token?.value as unknown as string);
  //     const userId = request.cookies.get("user_id");
  //     const apiResponse = await fetch(
  //       `${process.env.NEXT_PUBLIC_API_BASEURL}/aas/v1/user/${userId?.value}/auth`,
  //       {
  //         headers: {
  //           "X-User-Email": parsedToken["X-User-Email"],
  //           "X-User-Token": parsedToken["X-User-Token"],
  //           "Content-Type": "application/json",
  //           "Accept": "application/json",
  //         }
  //       }
  //     );

  //     const data = await apiResponse.json();

  //     if (!data?.admin_sign_in || !data?.client_feature_list.contracts) {
  //       return NextResponse.redirect(new URL("/restrict-access", request.url));
  //     }
  //   }
  // } else {
  //   return NextResponse.redirect(new URL(process.env.NEXT_PUBLIC_LOGIN_URL!, request.url));
  // }

  response.cookies.set(
    "token",
    '{"X-User-Email":"akshaykumar+admin@via-trm.com","X-User-Token":"VyRvWypuxEhy2spQDxjB","Content-Type":"application/json","Accept":"application/json"}'
  );
  // return

  return response;
}
