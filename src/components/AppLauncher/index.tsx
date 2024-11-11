"use client";

import { Col, Container, Dropdown, Row } from "react-bootstrap";
import styles from "./styles.module.css";
import Link from "next/link";
import ClientFeatureList from "./ClientFeatureList";
import { nunito } from "@/app/fonts";
import cookie from "@/lib/cookie";
import {
  useGetLastVisitProductMutation,
  useGetOrgDetailsQuery,
  useGetUserDetailsQuery,
} from "@/store/features/api/apiSlice";

const AppLauncher = () => {
  const { data: org } = useGetOrgDetailsQuery(null);
  const { data: user } = useGetUserDetailsQuery(null);
  const [addLastVisitProduct] = useGetLastVisitProductMutation();
  const featureList = ClientFeatureList();
  const { subdomain,token,userId } = cookie;
  const customHeaders = {
    xEmail: token?.["X-User-Email"],
    xToken: token?.["X-User-Token"],
    userId: userId ? userId : 62506
  }

  return (
    <Dropdown>
      <Dropdown.Toggle
        variant="link"
        id="dropdown-toggle"
        aria-label="app launcher"
      >
        <div className="menu__icon d-flex align-items-center justify-content-center">
          <span aria-hidden="true" className="bi bi-grid-3x3-gap-fill"></span>
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu
        className={`${styles.app__launcher__container} border-0 rounded-4`}
      >
        <Container>
          <Row className="p-xxl-4 p-xl-2">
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
                const isAuthorized:any = org?.data?.organizationProducts?.find(
                  (product: any) => item.name === product.name
                )?.authorized;
                return (
                  <Col
                    key={item.label}
                    md={6}
                    className={`${
                      isAuthorized
                        ? styles.app__launcher__link
                        : styles.app__launcher__link__disabled
                    } rounded-4`}
                  >
                    <Link
                      target="_blank"
                      title={
                        isAuthorized
                          ? `Go to ${item.label}`
                          : `You are not authorized to access ${item.label}`
                      }
                      href={`${item.productLink}`}
                      onClick={(event) => {
                        if (!isAuthorized) {
                          event.preventDefault(); // Prevent default action for unauthorized users
                        } else {
                          addLastVisitProduct({
                            dataObj:{
                              user: {
                                last_visited_product: item.name === "GLOBAL" ? "via_abroad" :
                                item.name === "INBOUND" ? "via_international" :
                                item.name === "CONTRACTS" ? "via_contracts" : item.name,
                              }
                            },
                            customHeaders
                          });
                        }
                      }}
                      className="d-flex flex-column py-3 text-decoration-none"
                      aria-label={item.label}
                    >
                      {isAuthorized ? item.iconlarge : item.iconLargeDisabled}
                      <span
                        className={` mt-xxl-2 mt-xl-1 ${styles.iconlabel} ${nunito.className}`}
                      >
                        {item.label}
                      </span>
                      <span
                        className={`  mt-xxl-2 mt-xl-1 ${styles.icon_label_description}`}
                      >
                        {item.description}
                      </span>
                    </Link>
                  </Col>
                );
              } else {
                return false;
              }
            })}
          </Row>
        </Container>
        {org?.data?.organizationProducts?.find(
          (item: any) => "SETTINGS" === item.name
        )?.authorized ? (
          <div className="border-top d-flex justify-content-end p-xxl-4 p-xl-3">
            <Link
              target="_blank"
              href={`https://${subdomain}.${process.env
                .NEXT_PUBLIC_SETTINGS_URL!}`}
              className={` ${styles.org__settings__btn} d-flex align-items-center text-dark`}
            >
              <span
                aria-hidden="true"
                className="bi bi-gear-fill"
                style={{ fontSize: 22 }}
              ></span>
              <span
                className={`ps-2 ${nunito.className}`}
                style={{ fontSize: 18 }}
              >
                Organization Settings
              </span>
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
