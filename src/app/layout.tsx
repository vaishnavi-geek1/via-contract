import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { open_sans } from "./fonts";
import type { Metadata } from "next";
import Header from "@/components/Header";
import GlobalProvider from "@/lib/GlobalProvider";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

export const metadata: Metadata = {
  title: "Contracts",
};

const RootLayout = ({children}: {children: React.ReactNode;}) => {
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
}

export default RootLayout
