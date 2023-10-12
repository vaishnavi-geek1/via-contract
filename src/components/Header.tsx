"use client";

import styles from "@/app/admin/dashboard/styles.module.css";
import { OrgLogo } from "@/components/svgs";
import Image from "next/image";
import Avatar from "../../public/Avatar.png";
import { Button, Navbar } from "react-bootstrap";

import { EnvelopeFill, Grid3x3GapFill, List } from "react-bootstrap-icons";
import AppLauncher from "@/app/admin/_components/AppLauncher";
import MobileMenu from "@/app/admin/_components/MobileMenu";
import { usePathname } from "next/navigation";
import AppLauncherStudent from "@/app/intl/_components/grid/applauncher";
import MobileMenuStudent from "@/app/intl/_components/grid/mobileMenu";

const Header = () => {
  const path=usePathname();
  return (
    <Navbar
      className={`${styles.header} ps-2 pe-4 d-flex justify-content-between`}
    >
       <div className="d-none d-sm-block">
      {path=="/admin/dashboard"?  <AppLauncher />:<AppLauncherStudent/>} 
      </div>
      <div className="d-block d-sm-none">
      {path=="/admin/dashboard"? <MobileMenu />:<MobileMenuStudent/>} 
      </div>
      <div className="d-block d-sm-none">
        <OrgLogo />
      </div>

      <div
        className={`${styles.mail__profile__icon} d-flex align-items-center justify-content-between ps-3`}
      >
        <Button variant="link">
          <EnvelopeFill fill="#666666" size={24} />
        </Button>
        <Image
          role="button"
          aria-label="avatar"
          src={Avatar}
          alt="avatar"
          tabIndex={0}
        />
      </div>
    </Navbar>
  );
};

export default Header;
