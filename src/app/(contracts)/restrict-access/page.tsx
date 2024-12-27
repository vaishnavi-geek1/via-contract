"use client";

import styles from "./styles.module.css";
import { Col, Container, Row } from "react-bootstrap";
import Link from "next/link";
import { nunito } from "@/app/fonts";
import ClientFeatureList from "@/components/AppLauncher/ClientFeatureList";
import Header from "@/components/Header";
import cookie from "@/lib/cookie";
import {
  useGetOrgDetailsQuery,
  useGetUserDetailsQuery,
} from "@/store/features/api/apiSlice";
import { Suspense } from "react";
import FooterArtwork from "@/components/svgs/FooterArtwork";

const Page = () => {
  const products = ClientFeatureList();
  const { data: org } = useGetOrgDetailsQuery(null);
  const { data: user } = useGetUserDetailsQuery(null);

  const { subdomain } = cookie;

  // Fallback URL for settings if subdomain is undefined
  const settingsUrl = subdomain
    ? `https://${subdomain}.${process.env.NEXT_PUBLIC_SETTINGS_URL}`
    : "#";

  return (
    <>
      <title>Restrict Access</title>
      <Header />
      <div className={styles.bg__page}>
        <div
          className="p-5 d-flex align-items-center justify-content-center"
          style={{
            minHeight: "75vh",
          }}
        >
          <Container className={`${styles.feature__container} `}>
            <h5 className="text-center mb-4">
              You entered restricted area. This module is not assigned to you.
              Please select a module from below screen.
            </h5>

            {org?.data?.organizationProducts?.find(
              (item: any) => "SETTINGS" === item.name
            )?.authorized && (
              <div className="px-3 py-2 d-lg-flex justify-content-end">
                <Link
                  id="main-content"
                  target="_blank"
                  href={`https://${subdomain}.${process.env
                    .NEXT_PUBLIC_SETTINGS_URL!}`}
                  className={`${styles.org__setting__btn} d-flex justify-content-center align-items-center bg-body rounded-3 px-3 py-1 mb-4 text-decoration-none text-dark`}
                >
                  <span className="bi bi-gear-fill" />

                  <span className={`${nunito.className} ps-2`}>
                    {user?.data?.userRole?.id === 3
                      ? "Account Settings"
                      : "Organization Settings"}
                  </span>
                </Link>
              </div>
            )}

            <Row>
              {products?.map((product: any) => {
                if (
                  user?.data?.userRole?.id === 3
                    ? product.allocated &&
                      product.status == "ACTIVE" &&
                      product.name !== "SETTINGS" &&
                      product.name !== "COURSES" &&
                      product.name !== "TRAVEL" &&
                      product.name !== "CONTRACTS"
                    : product.allocated &&
                      product.status == "ACTIVE" &&
                      product.name !== "SETTINGS" &&
                      product.name !== "COURSES" &&
                      product.name !== "TRAVEL"
                ) {
                  const isAuthorized = org?.data?.organizationProducts?.find(
                    (item: any) => product.name === item.name
                  )?.authorized;
                  return (
                    <Col key={product.label} md={6} lg={4}>
                      <Link
                        target="_blank"
                        title={
                          isAuthorized
                            ? `Go to ${product.label}`
                            : `You are not authorized to access ${product.label}`
                        }
                        href={product.productLink!}
                        onClick={(event) =>
                          !isAuthorized && event.preventDefault()
                        }
                        className="text-decoration-none text-dark"
                      >
                        <div
                          className={`${
                            isAuthorized
                              ? styles.feature__icon
                              : styles.feature__icon__disabled
                          } bg-body p-4 mb-5 text-decoration-none rounded-4`}
                        >
                          {isAuthorized ? product.icon : product.iconDisabled}
                          <span
                            className={`${nunito.className} ${styles.label} pt-3 pb-2`}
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
                  return false;
                }
              })}
            </Row>
          </Container>
        </div>
        <div className={`${styles.footer} d-none d-lg-flex`}>
          <FooterArtwork />
        </div>
      </div>
    </>
  );
};

export default Page;
