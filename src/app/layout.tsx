import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { open_sans } from "./fonts";
import type { Metadata } from "next";
import Header from "@/components/Header";
import GlobalProvider from "@/lib/GlobalProvider";

export const metadata: Metadata = {
  title: "Contracts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <GlobalProvider>
      <html lang="en">
        <body className={open_sans.className}>
          <Header />
          {children}
        </body>
      </html>
    </GlobalProvider>
  );
}
