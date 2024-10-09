import { nunito } from "@/app/fonts";
import { Dropdown, Stack } from "react-bootstrap";
import styles from "./styles.module.css";
import Link from "next/link";
import { SideNavData } from "../Sidebar/SideNavData";
import { usePathname } from "next/navigation";
import ClientFeatureList from "@/components/AppLauncher/ClientFeatureList";
import cookie from "@/lib/cookie";
import {
  useGetOrgDetailsQuery,
  useGetUserDetailsQuery,
} from "@/store/features/api/apiSlice";

const MobileMenu = () => {
  const currentPath = usePathname();
  const featureList = ClientFeatureList();

  const { data: org } = useGetOrgDetailsQuery(null);
  const { data: user } = useGetUserDetailsQuery(null);

  const d = new Date();
  let currentYear = d.getFullYear();
  const { subdomain } = cookie;
  return (
    <Dropdown>
      <Dropdown.Toggle
        variant="link"
        id="dropdown-toggle"
        aria-label="app launcher"
      >
        <div
          role="button"
          aria-label="app launcher"
          className={`menu__icon d-flex align-items-center justify-content-center`}
        >
          <span aria-hidden="true" className="bi bi-list"></span>
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu className={`${styles.mobile__menu} pt-0 bg-light`}>
        <Stack gap={2}>
          {SideNavData.map((item) => {
            return (
              <Dropdown.Item
                key={item.label}
                className={`${
                  currentPath === item.route
                    ? `${styles.active__link}`
                    : "bg-body"
                } d-flex align-items-center py-3 px-4 `}
              >
                <Link
                  className={`${
                    currentPath === item.route ? "text-light" : "text-dark"
                  } text-decoration-none`}
                  href={`${item.route}`}
                >
                  <i className={item.icon}></i>
                  <span className="ps-2">{item.label}</span>
                </Link>
              </Dropdown.Item>
            );
          })}
        </Stack>

        <Stack gap={2}>
          {featureList?.map((item: any) => {
            if (
              user?.data?.userRole?.id === 3
                ? item.allocated &&
                  item.status == "ACTIVE" &&
                  item.name !== "SETTINGS" &&
                  item.name !== "COURSES" &&
                  item.name !== "TRAVEL" &&
                  item.name !== "CONTRACTS"
                : item.allocated &&
                  item.status == "ACTIVE" &&
                  item.name !== "SETTINGS" &&
                  item.name !== "COURSES" &&
                  item.name !== "TRAVEL"
            ) {
              const isAuthorized = org?.data?.organizationProducts?.find(
                (product: any) => item.name === product.name
              )?.authorized;
              return (
                <Dropdown.Item
                  key={item.label}
                  className={`${
                    isAuthorized ? "" : styles.app__launcher__link__disabled
                  } bg-body px-4`}
                >
                  <Link
                    className="text-decoration-none text-dark d-flex align-items-start justify-content-start gap-2"
                    href={`https://${item.subDomain}`}
                    onClick={(event) => !isAuthorized && event.preventDefault()}
                  >
                    <div>
                      {isAuthorized ? item.iconsmall : item.iconSmallDisabled}
                    </div>
                    <div className="d-flex flex-column align-items-start">
                      <span
                        style={{ wordBreak: "break-word" }}
                        className="text-wrap"
                      >
                        {item.label}
                      </span>
                      <span
                        style={{ wordBreak: "break-word" }}
                        className={`text-wrap ${styles.description}`}
                      >
                        {item.description}
                      </span>
                    </div>
                  </Link>
                </Dropdown.Item>
              );
            } else {
              return false;
            }
          })}
        </Stack>
        <div className="d-flex justify-content-center align-items-center bg-body py-4 border-top">
          <Link
            href={`https://${subdomain}.${process.env
              .NEXT_PUBLIC_SETTINGS_URL!}`}
            className="d-flex justify-content-center align-items-center border border-dark rounded-3 p-2 flex-grow-1 mx-3 text-decoration-none text-dark"
          >
            <span aria-hidden="true" className="bi bi-gear-fill"></span>
            <span className={`${nunito.className} ps-2`}>
              Organization Settings
            </span>
          </Link>
        </div>
        <div className="pt-2 d-flex bg-body justify-content-center">
          <p className={`${styles.copyright__text}`}>
            Copyright © {currentYear} Project Travel. All rights reserverd.
          </p>
        </div>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default MobileMenu;
