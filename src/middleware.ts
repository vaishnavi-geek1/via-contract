import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  if (request.cookies.has("token")) {
    const token = request.cookies.get("token");
    const parsedToken = JSON.parse(token?.value as unknown as string);
    const userId = request.cookies.get("user_id");
    const apiResponse = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASEURL}/aas/v2/user/${userId?.value}/auth?module=contracts`,
      {
        headers: {
          "X-User-Email": parsedToken["X-User-Email"],
          "X-User-Token": parsedToken["X-User-Token"],
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
      }
    );

    const data = await apiResponse.json();
    try {
      response.cookies.set("jwt-token", data?.data?.jwtToken, {
        path: "/",
      });
      response.cookies.set(
        "orgId",
        data?.data?.userDetails?.organizationDetails?.guid,
        {
          path: "/",
        }
      );
    } catch (error) {
      console.error("Error setting cookie:", error);
    }

    if (
      !data?.data?.userDetails?.organizationDetails?.organizationProducts?.find(
        (product: any) => product?.name === "CONTRACTS"
      ).allocated
    ) {
      return NextResponse.redirect(new URL("/restrict-access", request.url));
    }
  } else {
    return NextResponse.redirect(
      new URL(`https://www.${process.env.NEXT_PUBLIC_LOGIN_URL!}`, request.url)
    );
  }
  return response;
}

// export const config = {
//   matcher: [
//     "/dashboard/",
//     "/dashboard/(.*)",
//     "/contracts",
//     "/contracts/(.*)",
//     "/organizations",
//     "/organizations/(.*)",
//   ],
// };
