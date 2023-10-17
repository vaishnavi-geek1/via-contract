"use client";

import ViaLogo from "/public/vialogo.png";
import styles from "../dashboard/styles.module.css";
import { Button } from "react-bootstrap";
import { nunito } from "@/app/fonts";
import Image from "next/image";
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
            <div className={`ms-3 ${styles.org__logo}`}>
              <Image fill src={ViaLogo} alt="via logo" />
            </div>
            <h6
              className={`${nunito.className} ${styles.uni__name} ps-3 pt-3 mb-2`}
            >
              Texas A&M University
            </h6>
            <div
              role="button"
              tabIndex={0}
              className={`${styles.btn} d-flex justify-content-center py-2 px-4 ms-3 me-5`}
            >
              <span>Via Contracts</span>
            </div>
          </div>
          <ul
            className={`${
              isOpen ? "border-bottom" : ""
            } flex-grow-auto px-0 mt-3 pb-3`}
          >
            {SideNavData.map((item) => {
              return (
                <li
                  key={item.label}
                  className={`${
                    currentPath === item.route ? `${styles.active__link}` : ""
                  } ${
                    isOpen ? "" : "justify-content-center"
                  } d-flex align-items-center p-3`}
                >
                  <Link
                    className={`${
                      currentPath === item.route ? "text-light" : "text-dark"
                    } text-decoration-none d-flex align-items-center`}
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
            <Button
              variant="link"
              className={`${
                isOpen ? "px-3 py-2" : ""
              } d-flex justify-content-center align-items-center p-2 border border-dark rounded-3 text-decoration-none`}
            >
              <i className="bi bi-gear-fill"></i>
              <span
                className={`ps-1 text-dark ${isOpen ? "d-block" : "d-none"}`}
              >
                Organization Settings
              </span>
            </Button>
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
