"use client";

import styles from "./styles.module.css";
import Image from "next/image";
import { Button, Navbar } from "react-bootstrap";
import AdminAvatar from "../AdminAvatar";
import AppLauncher from "../AppLauncher";
import MobileMenu from "../MobileMenu";
import { useGetOrgDetailsQuery } from "@/store/features/api/apiSlice";

const Header = () => {
  const { data: org } = useGetOrgDetailsQuery(null);
  const logoUrl = `${process.env.NEXT_PUBLIC_API_BASEURL}${
    org?.data?.organizationProducts?.find(
      (feature: any) => feature.name === "CONTRACTS"
    )?.logoURI
  }`;
  const orglogo = `${process.env.NEXT_PUBLIC_API_BASEURL}${org?.data?.branding?.logoURI}`;

  return (
    <header>
      <Navbar
        style={{
          backgroundColor: org?.data?.branding?.primaryColor || "#446372",
          height: 79,
        }}
        className="ps-2 pe-4 d-flex justify-content-between"
      >
        <div className="d-none d-md-block">
          {org?.data?.organizationProducts?.filter(
            (product: any) =>
              product.allocated &&
              product.status == "ACTIVE" &&
              product.name !== "SETTINGS" &&
              product.name !== "COURSES" &&
              product.name !== "TRAVEL"
          ).length > 1 && <AppLauncher />}
        </div>
        <div className="d-block d-md-none">
          <MobileMenu />
        </div>
        <div className="d-block d-md-none">
          <div className="avatar">
            {org?.data?.organizationProducts?.find(
              (feature: any) => feature.name === "CONTRACTS"
            )?.logoURI ? (
              <Image
                src={logoUrl}
                alt="organization logo"
                width={50}
                height={50}
                className="rounded-circle"
              />
            ) : org?.data?.branding?.logoURI ? (
              <Image
                fill
                src={orglogo}
                alt="organization logo"
                className="rounded-circle"
              />
            ) : null}
          </div>
        </div>

        {/* <div className="mail__profile__icon d-flex align-items-center justify-content-between ps-xxl-2 ps-xl-3">
          <Button variant="link" aria-label="notification">
            <span aria-hidden="true" className="bi bi-envelope-fill"></span>
          </Button>
          <AdminAvatar />
        </div> */}
        <AdminAvatar />
      </Navbar>
    </header>
  );
};

export default Header;
