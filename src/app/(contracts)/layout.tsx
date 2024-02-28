"use client";

import React from "react";
import { useDispatch } from "react-redux";
import { useGetCurrentUserQuery } from "@/store/features/api/apiSlice";
import { useEffect } from "react";
import { userDetailAuth } from "@/store/features/api/authSlice";
import { viaAuthResponse } from "@/store/features/api/authViaSlice";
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
  const dispatch = useDispatch();
  const { data, isLoading } = useGetCurrentUserQuery(null);
  useEffect(() => {
    if (data) {
      document.documentElement.style.setProperty(
        "--quaternary-dark",
        data?.data?.userDetails?.organizationDetails?.branding?.primaryColor
      );
      dispatch(userDetailAuth(data?.data?.userDetails));
      dispatch(viaAuthResponse(data?.data?.viaAuthResponse));
    }
  }, [data, dispatch]);
  if (isLoading) {
    return (
      <>
        <div className="d-flex justify-content-center align-items-center mx-3 p-4 bg-body rounded-4 vh-100">
          Loading. Please wait...
        </div>
      </>
    );
  }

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
