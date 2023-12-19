"use client";

import { Col, Container, Dropdown, Row } from "react-bootstrap";
import styles from "./styles.module.css";
import Link from "next/link";
import { useGetCurrentUserQuery } from "@/store/features/api/apiSlice";
import ClientFeatureList from "./ClientFeatureList";
import { nunito } from "@/app/fonts";

const AppLauncher = () => {
  const { data } = useGetCurrentUserQuery(null);
  const featureList = ClientFeatureList();
  return (
    <Dropdown>
      <Dropdown.Toggle variant="link" id="dropdown-toggle">
        <div className="menu__icon d-flex align-items-center justify-content-center">
          <i className="bi bi-grid-3x3-gap-fill"></i>
        </div>
      </Dropdown.Toggle>

      {/* <Dropdown.Menu className={`${styles.app__launcher__container} shadow`}>
        <Container className="pb-xxl-4 pb-xl-2">
          <Row className="p-xxl-4 p-xl-2">
            {featureList.map((item) => {
              return (
                <Col key={item.label} md={4}>
                  <Link
                    target="_blank"
                    href={`${item.route!}`}
                    className={` ${styles.app__launcher__link} d-flex flex-column align-items-center py-xxl-4 py-xl-3 text-decoration-none`}
                  >
                    <i className={item.icon}></i>
                    <span className="text-center text-dark mt-xxl-2 mt-xl-1">
                      {item.label}
                    </span>
                  </Link>
                </Col>
              );
            })}
          </Row>
        </Container>
        <div className="border-top d-flex justify-content-end p-xxl-4 p-xl-3">
          <Link
            target="_blank"
            href={`${process.env.NEXT_PUBLIC_SETTINGS_URL!}`}
            className={` ${styles.org__settings__btn} d-flex align-items-center text-decoration-none text-dark`}
          >
            <i className="bi bi-gear-fill"></i>
            <span className="ps-2">Organization Settings</span>
          </Link>
        </div>
      </Dropdown.Menu> */}

      <Dropdown.Menu className={`${styles.app__launcher__container} shadow`}>
        <Container className="pb-xxl-4 pb-xl-2">
          <Row className="p-xxl-4 p-xl-2">
            {featureList?.map((item) => {
              return (
                <Col key={item.label} md={6}>
                  <Link
                    href={`${item.route}`}
                    className={` ${styles.app__launcher__link} d-flex flex-column  py-xxl-2 py-xl-2 text-decoration-none`}
                  >
                    <i className={item.icon}></i>
                    <span className={` mt-xxl-2 mt-xl-1 ${styles.iconlabel} ${nunito.className}`}>
                      {item.label}
                    </span>
                    <span className={`  mt-xxl-2 mt-xl-1 ${styles.icon_label_description}`}>
                      {item.description}
                    </span>
                  </Link>
                </Col>
              );
            })}
          </Row>
        </Container>
        {data?.admin_access ? (
          <div className="border-top d-flex justify-content-end p-xxl-4 p-xl-3">
            <Link
              href={`${process.env.NEXT_PUBLIC_SETTINGS_URL}`}
              className={` ${styles.org__settings__btn} d-flex align-items-center text-decoration-none text-dark`}
            >
              <i className="bi bi-gear-fill"></i>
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
