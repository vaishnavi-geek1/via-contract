"use client";

import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { open_sans } from "./fonts";
import { Provider } from "react-redux";
import store from "@/store/store";
// import type { Metadata } from "next";
import Header from "@/components/Header";
import { SidebarContextProvider } from "@/context/SidebarContext";

// export const metadata: Metadata = {
//   title: "Contracts",
// };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <html lang="en">
        <body className={open_sans.className}>
          <Header />
          <SidebarContextProvider>{children}</SidebarContextProvider>
        </body>
      </html>
    </Provider>
  );
}
