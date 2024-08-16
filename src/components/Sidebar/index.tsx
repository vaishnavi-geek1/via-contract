"use client";

import Image from "next/image";
import styles from "./styles.module.css";
import { Button } from "react-bootstrap";
import { nunito } from "@/app/fonts";
import Link from "next/link";
import { useSidebarContext } from "@/context/SidebarContext";
import { SideNavData } from "./SideNavData";
import { usePathname } from "next/navigation";
import cookie from "@/lib/cookie";
import {
  useGetOrgDetailsQuery,
  useGetProductFeaturesQuery,
} from "@/store/features/api/apiSlice";
import UserDefault from "@/svg/UserDefault";

const SidebarNav = () => {
  const { data: org, isLoading } = useGetOrgDetailsQuery(null);
  const { isOpen, toggleIsOpen } = useSidebarContext();
  const currentPath = usePathname();

  const timestamp = new Date().getTime();
  const orglogo = `${process.env.NEXT_PUBLIC_API_BASEURL}${org?.data?.branding?.logoURI}`;
  const d = new Date();
  let currentYear = d.getFullYear();
  const { subdomain } = cookie;

  return (
    <aside className={`sidebar d-none d-md-block`} data-collapse={isOpen}>
      <nav className="h-100 d-flex flex-column justify-content-between">
        <div>
          <div
            className={`col pt-3 d-flex ${
              isOpen ? "justify-content-end" : "justify-content-center"
            }`}
          >
            <Button
              variant="link"
              aria-label="collapse"
              tabIndex={0}
              onClick={toggleIsOpen}
            >
              {isOpen ? (
                <span
                  aria-hidden="true"
                  className="bi bi-arrow-left-circle-fill"
                ></span>
              ) : (
                <span
                  aria-hidden="true"
                  className="bi bi-arrow-right-circle-fill"
                ></span>
              )}
            </Button>
          </div>
          <div className={` pb-3 ${isOpen ? "d-block" : "d-none"}`}>
            <div className="ms-3 org-logo">
              {org?.data?.organizationProducts?.find(
                (feature: any) => feature.name === "CONTRACTS"
              )?.logoURI ? (
                <Image
                  priority
                  fill
                  src={`${process.env.NEXT_PUBLIC_API_BASEURL}${
                    org?.data?.organizationProducts?.find(
                      (feature: any) => feature.name === "CONTRACTS"
                    )?.logoURI
                  }?${timestamp}`}
                  alt="organization logo"
                />
              ) : org?.data?.branding?.logoURI ? (
                <Image
                  priority
                  fill
                  src={`${orglogo}?${timestamp}`}
                  alt="organization logo"
                />
              ) : (
                <UserDefault />
              )}
            </div>
            <span
              className={`${nunito.className} ${styles.uni__name} ps-3 pt-3 mb-2`}
            >
              {isLoading ? "Loading..." : org?.data?.name}
            </span>
            <div className={`${styles.feature__label} me-3`}>
              {isLoading ? (
                <span className="px-5 py-2"></span>
              ) : (
                <span>
                  {
                    org?.data?.organizationProducts?.find(
                      (feature: any) => feature.name === "CONTRACTS"
                    )?.description
                  }
                </span>
              )}
            </div>
          </div>
          <ul
            className={`${
              isOpen ? "border-bottom border-top" : ""
            } flex-grow-auto px-0`}
          >
            {SideNavData.map((item) => {
              return (
                <li
                  key={item.label}
                  className={`${
                    currentPath.startsWith(item.route)
                      ? `${styles.active__link}`
                      : ""
                  } ${
                    isOpen ? "" : "justify-content-center"
                  } d-flex align-items-center px-3 py-md-2 py-xxl-3`}
                >
                  <Link
                    className={`${
                      currentPath.startsWith(item.route)
                        ? "text-light"
                        : "text-dark"
                    } text-decoration-none d-flex align-items-center ${
                      styles.nav__link
                    }`}
                    href={item.route}
                  >
                    <i className={item.icon}></i>
                    <span className={`ps-2 ${isOpen ? "d-inline" : "d-none"}`}>
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="p-3 d-flex justify-content-center">
          <div>
            <Link
              target="_blank"
              href={`https://${subdomain}.${process.env
                .NEXT_PUBLIC_SETTINGS_URL!}`}
              className={`${isOpen ? "px-3 py-2" : ""} ${
                styles.org__settings__btn
              } d-flex justify-content-center align-items-center p-2 border rounded-3 text-decoration-none`}
            >
              <span aria-hidden="true" className="bi bi-gear-fill"></span>
              <span
                className={`ps-1 text-dark ${isOpen ? "d-block" : "d-none"}`}
              >
                Organization Settings
              </span>
            </Link>
            <div className="pt-2 d-flex justify-content-center">
              <p
                className={`${styles.copyright__text} ${
                  isOpen ? "d-block" : "d-none"
                }`}
              >
                Copyright © {currentYear} Project Travel. All rights reserverd.
              </p>
            </div>
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default SidebarNav;
