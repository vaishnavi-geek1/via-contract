"use client";

import AgGridKey from "@/components/AgGridKey";
import { SidebarContextProvider } from "@/context/SidebarContext";
import store from "@/store/store";
import { Provider } from "react-redux";
import cookie from "./cookie";
import { ForceLogoutProvider } from "@/context/ForceLogoutContext";
import ForceLogoutModal from "@/components/common/ForceLogoutModal";

const GlobalProvider = ({ children }: { children: React.ReactNode }) => {
  if (process.env.NEXT_PUBLIC_ENVIRONMENT !== "DEVELOPMENT") {
    if (typeof window !== "undefined") {
      const subdomainClient = window.location.hostname.split(".").at(0);

      const { subdomain } = cookie;

      if (subdomainClient !== subdomain) {
        if (subdomain) {
          window.location.replace(
            `https://${subdomain}.${process.env.NEXT_PUBLIC_LOGIN_URL!}`
          );
        } else {
          window.location.replace(
            `https://www.${process.env.NEXT_PUBLIC_LOGIN_URL!}`
          );
        }
      }
    }
  }
  return (
    // <ForceLogoutProvider>
    //   <ForceLogoutModal />
      <Provider store={store}>
        <AgGridKey />
        <SidebarContextProvider>{children}</SidebarContextProvider>
      </Provider>
    // </ForceLogoutProvider>
  );
};

export default GlobalProvider;
