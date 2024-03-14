"use client";

import styles from "./styles.module.css";
import { OrgLogo } from "@/components/svgs";
import { Button, Navbar } from "react-bootstrap";
import AdminAvatar from "../AdminAvatar";
import AppLauncher from "../AppLauncher";
import MobileMenu from "../MobileMenu";


const Header = () => {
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
          <Button variant="link" aria-label="notification">
            <span aria-hidden="true" className="bi bi-envelope-fill"></span>
          </Button>
          <AdminAvatar />
        </div>
      </Navbar>
    </header>
  );
};

export default Header;
