import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { open_sans } from "./fonts";
// import type { Metadata } from "next";
import GlobalProvider from "@/lib/GlobalProvider";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import cookie from "@/lib/cookie";

// export const metadata: Metadata = {
//   title: "Contracts",
// };

const RootLayout = ({ children }: { children: React.ReactNode }) => {

  if (typeof window !== "undefined") {
    const subdomainClient = window.location.hostname.split(".").at(0)
    console.log('subdomainClient', subdomainClient)
 
    const { subdomain } = cookie
 
    if (subdomainClient !== subdomain) {
      window.location.replace(`https://${subdomain}.${process.env.NEXT_PUBLIC_LOGIN_URL!}`)
    }
  }
  return (
    <GlobalProvider>
      <html lang="en">
        <body className={open_sans.className}>
          {/* <Header /> */}
          {children}
        </body>
      </html>
    </GlobalProvider>
  );
};

export default RootLayout;
