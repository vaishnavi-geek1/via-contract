import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  if (request.cookies.has("token")) {
    const token = request.cookies.get("token");
    const parsedToken = JSON.parse(token?.value as unknown as string);
    const userId = request.cookies.get("user_id");
    const apiResponse = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASEURL}/aas/v3/user/${userId?.value}/auth`,
      {
        headers: {
          "X-User-Email": parsedToken["X-User-Email"],
          "X-User-Token": parsedToken["X-User-Token"],
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    const auth = await apiResponse.json();

    if (auth.status === "Success") {
      try {
        response.cookies.set("jwt-token", auth?.data?.jwtToken, { path: "/" });
      } catch (error) {
        console.error("Error setting jwtToken:", error);
      }

      const userResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASEURL}/orgs/settings/v1/orgs/user-details`,
        {
          headers: {
            Authorization: `Bearer ${auth?.data?.jwtToken}`,
          },
        }
      );

      const userDetails = await userResponse.json();
      try {
        // if (userDetails?.data?.userRole?.id==1 && request.nextUrl.pathname.startsWith("/intl")) {
        //   return NextResponse.redirect(new URL("/restrict-access", request.url));
        // }
        if (userDetails?.data?.userRole?.id==3 && request.nextUrl.pathname.startsWith("/")) {
          return NextResponse.redirect(new URL("/restrict-access", request.url));
        }
      } catch (error) {
        console.error("userDetails",error);
      }

      const orgResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASEURL}/orgs/settings/v1/orgs/org-details`,
        {
          headers: {
            Authorization: `Bearer ${auth?.data?.jwtToken}`,
          },
        }
      );

      const org = await orgResponse.json();

      try {
        response.cookies.set("orgId", org?.data?.guid, { path: "/" });
      } catch (error) {
        console.error("Error setting orgId:", error);
      }

      try {
        response.cookies.set(
          "productId",
          org?.data?.organizationProducts?.find(
            (product: any) => product?.name === "CONTRACTS"
          ).guid,
          { path: "/" }
        );
      } catch (error) {
        console.error("Error setting productId:", error);
      }

       try {
         response.cookies.set(
           "dateFormat",
           org?.data?.dateFormat?.dateFormatValue,
           {
             path: "/",
           }
         );
       } catch (error) {
         console.error("Error setting dateFormat:", error);
       }

      if (
        !org?.data?.organizationProducts?.find(
          (product: any) => product?.name === "CONTRACTS"
        ).allocated
      ) {
        return NextResponse.redirect(new URL("/restrict-access", request.url));
      }
    } else {
      return NextResponse.redirect(
        new URL(
          `https://www.${process.env.NEXT_PUBLIC_LOGIN_URL!}`,
          request.url
        )
      );
    }
  } else {
    // return NextResponse.redirect(
    //   new URL(`https://www.${process.env.NEXT_PUBLIC_LOGIN_URL!}`, request.url)
    // );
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
