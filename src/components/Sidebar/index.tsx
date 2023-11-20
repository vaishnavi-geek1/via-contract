"use client";

import Image from "next/image";
import OrgLogo from "/public/embry_riddle_isss.png";
import styles from "@/app/admin/styles.module.css";
import { Button } from "react-bootstrap";
import { nunito } from "@/app/fonts";
import Link from "next/link";
import { useSidebarContext } from "@/context/SidebarContext";
import { SideNavData } from "./SideNavData";
import { usePathname } from "next/navigation";

const SidebarNav = () => {
  const { isOpen, toggleIsOpen } = useSidebarContext();
  const currentPath = usePathname();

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
                <i className="bi bi-arrow-left-circle-fill"></i>
              ) : (
                <i className="bi bi-arrow-right-circle-fill"></i>
              )}
            </Button>
          </div>
          <div className={` pb-3 ${isOpen ? "d-block" : "d-none"}`}>
            <div className="ms-3 org-logo">
              <Image fill src={OrgLogo} alt="organization logo" />
            </div>
            <h6
              className={`${nunito.className} ${styles.uni__name} ps-3 pt-3 mb-2`}
            >
              Embry-Riddle ISSS
            </h6>
            <div
              className={`${styles.btn} d-flex justify-content-center py-2 px-3 ms-3 me-5 w-50`}
            >
              <span>Contracts</span>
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
              href={`${process.env.NEXT_PUBLIC_SETTINGS_URL}`}
              className={`${isOpen ? "px-3 py-2" : ""} ${
                styles.org__settings__btn
              } d-flex justify-content-center align-items-center p-2 border rounded-3 text-decoration-none`}
            >
              <i className="bi bi-gear-fill"></i>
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
                Copyright © 2023 Project Travel. All rights reserverd.
              </p>
            </div>
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default SidebarNav;
