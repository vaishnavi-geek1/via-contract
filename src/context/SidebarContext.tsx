"use client";

import { ReactNode, createContext, useContext, useState } from "react";

const SidebarContext = createContext({ isOpen: true, toggleIsOpen: () => {} });

export const SidebarContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const toggleIsOpen = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <SidebarContext.Provider value={{ isOpen, toggleIsOpen }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const useSidebarContext = () => useContext(SidebarContext);
