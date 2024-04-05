"use client";

import { Col, Container, Dropdown, Row } from "react-bootstrap";
import styles from "./styles.module.css";
import Link from "next/link";
import ClientFeatureList from "./ClientFeatureList";
import { nunito } from "@/app/fonts";
import cookie from "@/lib/cookie";
import { useGetOrgDetailsQuery } from "@/store/features/api/apiSlice";

const AppLauncher = () => {
  const { data: org } = useGetOrgDetailsQuery(null)
  const featureList = ClientFeatureList();
  const { subdomain } = cookie

  return (
    <Dropdown>
      <Dropdown.Toggle variant="link" id="dropdown-toggle" aria-label="app launcher">
        <div className="menu__icon d-flex align-items-center justify-content-center">
          <span
            aria-hidden="true" className="bi bi-grid-3x3-gap-fill"></span>
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu className={`${styles.app__launcher__container} shadow`}>
        <Container className="pb-xxl-4 pb-xl-2">
          <Row className="p-xxl-4 p-xl-2">
            {featureList?.map((item: any) => {
              if (item.status == "ACTIVE" && item.name != "SETTINGS") {
                return (
                  <Col key={item.label} md={6}>
                    <Link
                      target="_blank"
                      href={`${item.productLink}`}
                      className={` ${styles.app__launcher__link} d-flex flex-column py-3 text-decoration-none`}
                      aria-label={item.label}
                    >
                      {item.icon}
                      <span className={` mt-xxl-2 mt-xl-1 ${styles.iconlabel} ${nunito.className}`}>
                        {item.label}
                      </span>
                      <span className={`  mt-xxl-2 mt-xl-1 ${styles.icon_label_description}`}>
                        {item.description}
                      </span>
                    </Link>
                  </Col>
                );
              }
              else {
                return false;
              }
            })}
          </Row>
        </Container>
        {org?.data?.organizationProducts?.map(
          (feature: any) => feature.name === "SETTINGS"
        ) ? (
          <div className="border-top d-flex justify-content-end p-xxl-4 p-xl-3">
            <Link
              target="_blank"
              href={`https://${subdomain}.${process.env.NEXT_PUBLIC_SETTINGS_URL!}`}
              className={` ${styles.org__settings__btn} d-flex align-items-center text-decoration-none text-dark`}
            >
              <span aria-hidden="true" className="bi bi-gear-fill"></span>
              <span className="ps-2">Organization Settings</span>
            </Link>
          </div>
        ) : (
          ""
        )}
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default AppLauncher;
