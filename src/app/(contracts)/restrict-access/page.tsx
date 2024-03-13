"use client";

import styles from "./styles.module.css";
import { Col, Container, Row } from "react-bootstrap";
import Link from "next/link";
import { nunito } from "@/app/fonts";
import ClientFeatureList from "@/components/AppLauncher/ClientFeatureList";
import { FooterArtwork } from "@/components/svgs";
import Header from "@/components/Header";
import Blocked from "@/svg/blocked";
import cookie from "@/lib/cookie";

const Page = () => {
  const products = ClientFeatureList();
  const { subdomain } = cookie

  return (
    <>
      <title>Restrict Access</title>
      <Header />
      <div className={styles.bg__page}>
        <div className="p-5 d-flex align-items-center justify-content-center mb-5">
          <Container className={`${styles.feature__container} mb-4`}>
            <h5 className="text-center mb-4">
              You entered restricted area. This module is not assigned to you.
              Please select a module from below screen.
            </h5>

            <div className="px-4 py-2 d-lg-flex justify-content-end">
              <Link
                target="_blank"
                href={`https://${subdomain}.${process.env.NEXT_PUBLIC_SETTINGS_URL!}`}
                className="d-flex justify-content-center align-items-center bg-body rounded-3 px-3 py-1 mb-4 text-decoration-none text-dark"
              >
                <span aria-hidden="true" className="bi bi-gear-fill"></span>

                <span className={`${nunito.className} ps-2`}>
                  Organization Settings
                </span>
              </Link>
            </div>

            <Row className="">
              {products?.map((product: any) => {
                if (product?.allocated) {
                  return (
                    <Col key={product.label} md={6} lg={4}>
                      <Link
                        target="_blank"
                        href={product.productLink!}
                        className="text-decoration-none text-dark"
                      >
                        <div
                          className={`${styles.feature__icon} bg-body p-4 mb-5 text-decoration-none rounded-4 shadow`}
                        >
                          {product.icon}
                          <span
                            className={`${nunito.className} ${styles.label} pt-3`}
                          >
                            {product.label}
                          </span>
                          <span className={styles.desc}>
                            {product.description}
                          </span>
                        </div>
                      </Link>
                    </Col>
                  );
                } else {
                  return (
                    <Col key={product.label} md={6} lg={4}>
                      <Link
                        target="_blank"
                        href={process.env.NEXT_PUBLIC_UNBLOCK_ACCESS_URL!}
                        className="text-decoration-none text-dark"
                      >
                        <div
                          className={`${styles.feature__icon} bg-light p-4 mb-5 text-decoration-none rounded-4 shadow`}
                        >
                          {/* <div className="d-flex justify-content-between">
                            {product.icon} */}
                          <Blocked width="40" height="40" />
                          {/* </div> */}
                          <span
                            className={`${nunito.className} ${styles.label} text-muted pt-3`}
                          >
                            {product.label}
                          </span>
                          <span className={`${styles.desc} text-muted`}>
                            {product.description}
                          </span>
                        </div>
                      </Link>
                    </Col>
                  );
                }
              })}
            </Row>
          </Container>
        </div>
        <div className={`${styles.footer} d-none d-lg-flex pt-5 mt-5`}>
          <FooterArtwork />
          <div className={styles.footer__bar}></div>
        </div>
      </div>
    </>
  );
};

export default Page;
