"use client";

import styles from "./styles.module.css";
import { OrgLogo } from "@/components/svgs";
import { Button, Navbar } from "react-bootstrap";
import AdminAvatar from "../AdminAvatar";
import AppLauncher from "../AppLauncher";
import MobileMenu from "../MobileMenu";
import { useDispatch } from "react-redux";
import { useGetCurrentUserQuery } from "@/store/features/api/apiSlice";
import { useEffect } from "react";
import { userDetailAuth } from "@/store/features/api/authSlice";
import { viaAuthResponse } from "@/store/features/api/authViaSlice";

const Header = () => {
  const dispatch = useDispatch();
  const { data, isLoading } = useGetCurrentUserQuery(null);
  useEffect(() => {
    if (data) {
      document.documentElement.style.setProperty(
        "--secondary-darkest",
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
    <header>
      <Navbar
        className={`${styles.header} ps-2 pe-4 d-flex justify-content-between`}
      >
        <div className="d-none d-md-block">
          <AppLauncher />
        </div>
        <div className="d-block d-md-none">
          <MobileMenu />
        </div>
        <div className="d-block d-md-none">
          <OrgLogo />
        </div>

        <div className="mail__profile__icon d-flex align-items-center justify-content-between ps-xxl-2 ps-xl-3">
          <Button variant="link">
            <i className="bi bi-envelope-fill"></i>
          </Button>
          <AdminAvatar />
        </div>
      </Navbar>
    </header>
  );
};

export default Header;
