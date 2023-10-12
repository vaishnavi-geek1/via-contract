"use client";

import styles from "@/app/(admin)/dashboard/styles.module.css";
import { OrgLogo } from "@/components/svgs";
import Image from "next/image";
import Avatar from "../../public/Avatar.png";
import { Button, Navbar } from "react-bootstrap";

import { EnvelopeFill, Grid3x3GapFill, List } from "react-bootstrap-icons";

const Header = () => {
  return (
    <Navbar
      className={`${styles.header} ps-2 pe-4 d-flex justify-content-between`}
    >
      <div className="d-none d-sm-block">
      <div
          className={`${styles.menu__icon} d-flex align-items-center justify-content-center`}
        >
          <Grid3x3GapFill fill="#666666" size={21} />
        </div>
      </div>
      <div className="d-block d-sm-none">
      <div
          role="button"
          aria-label="app launcher"
          className={`${styles.menu__icon} d-flex align-items-center justify-content-center`}
        >
          <List fill="#373737" size={27} />
        </div>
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
