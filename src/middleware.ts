import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  if (request.cookies.has("token")) {
    const token = request.cookies.get("token");
    const parsedToken = JSON.parse(token?.value as unknown as string);
    const userId = request.cookies.get("user_id");
    const apiResponse = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASEURL}/aas/v1/user/${userId}/auth`,
      {
        headers: {
          "X-User-Email": parsedToken["X-User-Email"],
          "X-User-Token": parsedToken["X-User-Token"],
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    const data = await apiResponse.json();

    if (!data?.admin_sign_in || !data?.client_feature_list.contracts) {
      return NextResponse.redirect(new URL("/restrict-access", request.url));
    }
  } else {
    return NextResponse.redirect(
      new URL(process.env.NEXT_PUBLIC_LOGIN_URL!, request.url)
    );
  }

  return response;
}

export const config = {
  matcher: [
    "/dashboard/",
    "/dashboard/(.*)",
    "/contracts",
    "/contracts/(.*)",
    "/organizations",
    "/organizations/(.*)",
    "/documents",
    "/documents/(.*)",
  ],
};
