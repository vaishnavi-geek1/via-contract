"use client"

import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { open_sans } from "./fonts";
import GlobalProvider from "@/lib/GlobalProvider";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import cookie from "@/lib/cookie";

const RootLayout = ({ children }: { children: React.ReactNode }) => {

  if (process.env.NEXT_PUBLIC_ENVIRONMENT !== "DEVELOPMENT") {
    if (typeof window !== "undefined") {
      const subdomainClient = window.location.hostname.split(".").at(0)

      const { subdomain } = cookie

      if (subdomainClient !== subdomain) {
        if (subdomain) {
          window.location.replace(`https://${subdomain}.${process.env.NEXT_PUBLIC_LOGIN_URL!}`)
        } else {
          window.location.replace(`https://www.${process.env.NEXT_PUBLIC_LOGIN_URL!}`)
        }
      }
    }
  }

  return (
    <GlobalProvider>
      <html lang="en">
        <body className={open_sans.className}>
          {children}
        </body>
      </html>
    </GlobalProvider>
  );
};

export default RootLayout;
