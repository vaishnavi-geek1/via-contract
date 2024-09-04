"use client";

import React from "react";
import { useGetOrgDetailsQuery, useLazyGetOrgDetailsQuery } from "@/store/features/api/apiSlice";
import { useEffect } from "react";
import { Nunito, Open_Sans } from "next/font/google";
import { NextFont } from "next/dist/compiled/@next/font";

const open_sans: NextFont = Open_Sans({
  subsets: ["latin"],
  display: "swap",
});

const nunito: NextFont = Nunito({
  subsets: ["latin"],
  display: "swap",
});

const ContractsLayout = ({ children }: { children: React.ReactNode }) => {
  // const [getOrgDetail, {isLoading, data: org}] = useLazyGetOrgDetailsQuery();

  // useEffect(() => {
  //   getOrgDetail(null)
  // }, [])
  // useEffect(() => {
  //   if (org) {
  //     document.documentElement.style.setProperty(
  //       "--quaternary-dark",
  //       org?.data?.branding?.primaryColor
  //     );
  //   }
  // }, [org]);
  // if (isLoading) {
  //   return (
  //     <>
  //       <div className="d-flex justify-content-center align-items-center mx-3 p-4 bg-body rounded-4 vh-100">
  //         Loading. Please wait...
  //       </div>
  //     </>
  //   );
  // }

  return (
    <>
      <style jsx global>{`
        :root {
          --font-nunito: ${nunito.style.fontFamily};
          --font-open-sans: ${open_sans.style.fontFamily};
        }
      `}</style>
      {children}
    </>
  );
};

export default ContractsLayout;
