"use client";

import styles from "@/app/admin/styles.module.css";
import { OrgLogo } from "@/components/svgs";
import { Button, Navbar } from "react-bootstrap";
import MobileMenu from "../MobileMenu";
import AdminAvatar from "../AdminAvatar";
import AppLauncher from "../AppLauncher";

const Header = () => {
  return (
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
  );
};

export default Header;
