import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { open_sans } from "./fonts";
import GlobalProvider from "@/lib/GlobalProvider";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";


const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <GlobalProvider>
      <html lang="en">
        <body className={open_sans.className}>{children}</body>
      </html>
    </GlobalProvider>
  );
};

export default RootLayout;
