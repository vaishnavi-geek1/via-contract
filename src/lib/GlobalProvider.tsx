"use client"

import { SidebarContextProvider } from "@/context/SidebarContext";
import store from "@/store/store";
import { Provider } from "react-redux";

const GlobalProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
};

export default GlobalProvider;
