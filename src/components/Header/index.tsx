"use client";

import styles from "./styles.module.css";
import Image from "next/image";
import { Button, Navbar } from "react-bootstrap";
import AdminAvatar from "../AdminAvatar";
import AppLauncher from "../AppLauncher";
import MobileMenu from "../MobileMenu";
import { useGetCurrentUserQuery } from "@/store/features/api/apiSlice";


const Header = () => {
  const { data } = useGetCurrentUserQuery(null)
  const timestamp = new Date().getTime();
  const logoUrl = `${process.env.NEXT_PUBLIC_API_BASEURL}${data?.data?.userDetails?.organizationDetails?.organizationProducts?.find(
    (feature: any) => feature.name === "INBOUND"
  )?.logoURI
    }`;
  const orglogo = `${process.env.NEXT_PUBLIC_API_BASEURL}${data?.data?.userDetails?.organizationDetails?.branding?.logoURI}`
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
          <div className="avatar">
            {data?.data?.userDetails?.organizationDetails?.organizationProducts?.find(
              (feature: any) => feature.name === "INBOUND"
            )?.logoURI ? (
              <Image
                fill
                src={`${logoUrl}?${timestamp}`}
                alt="organization logo"
                priority={true}
                unoptimized={true}
              />
            ) : (
              data?.data?.userDetails?.organizationDetails?.branding?.logoURI ? (
                <Image
                  fill
                  src={`${orglogo}?${timestamp}`}
                  alt="organization logo"
                  priority={true}
                  unoptimized={true}
                />
              ) : null
            )}
          </div>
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
