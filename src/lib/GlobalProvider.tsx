"use client";

import AgGridKey from "@/components/AgGridKey";
import { SidebarContextProvider } from "@/context/SidebarContext";
import store from "@/store/store";
import { Provider } from "react-redux";

const GlobalProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <AgGridKey />
      <SidebarContextProvider>{children}</SidebarContextProvider>
    </Provider>
  );
};

export default GlobalProvider;
