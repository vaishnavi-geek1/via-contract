"use client";

import styles from "./styles.module.css";
import { Col, Container, Row } from "react-bootstrap";
import Link from "next/link";
import { nunito } from "@/app/fonts";
import ClientFeatureList from "@/components/AppLauncher/ClientFeatureList";
import { useEffect } from "react";
import { useGetCurrentUserQuery } from "@/store/features/api/apiSlice";
import {Cookies}  from 'react-cookie'

const Page = () => {
  const data = ClientFeatureList();
  const { currentData } = useGetCurrentUserQuery(null);
  // const cookies = new Cookies();
  // useEffect(()=>{
  //     if(currentData){
  //       const orgId = cookies.get("orgId");
  //       if(!orgId){
  //         cookies.set("orgId",currentData?.data?.userDetails?.organizationDetails?.guid)
  //       }
  //     }
    
  // },[currentData]);
  return (
    <div className={`${styles.bg__page} vh-100 p-5 d-flex align-items-center justify-content-center`}>
      <div className="">
        <Container
          className={`${nunito.className} ${styles.feature__container}`}
        >
          <h5 className="text-center mb-4">
            You entered restricted area. This module is not assigned to you.
            Please select a module from below screen.
          </h5>

          <div className="px-4 py-2 d-flex justify-content-end">
            <Link
              target="_blank"
              href={process.env.NEXT_PUBLIC_SETTINGS_URL!}
              className="d-flex justify-content-center align-items-center bg-body rounded-3 px-3 py-1 mb-4 text-decoration-none text-dark"
            >
              <i className="bi bi-gear-fill"></i>

              <span className={`${nunito.className} ps-2`}>
                Organization Settings
              </span>
            </Link>
          </div>

          <Row className="">
            {data?.map((item: any) => {
              if (item.hasAccess) {
                return (
                  <Col key={item.label} md={4}>
                    <Link
                      href={item.route!}
                      className={`${styles.feature__icon} bg-body d-flex flex-column align-items-center py-5 mb-4 text-decoration-none rounded-4`}
                    >
                      <i className={item.icon}></i>
                      <span className="text-center text-dark mt-2">
                        {item.label}
                      </span>
                    </Link>
                  </Col>
                );
              } else {
                return (
                  <Col
                    key={item.label}
                    md={4}
                    className={`${styles.feature__icon} bg-light d-flex flex-column align-items-center justify-content-center py-5 mx-3 mb-4 text-decoration-none text-center text-dark rounded-4`}
                  >
                    <i className={`${item.icon} text-muted`}></i>
                    <span className="mt-2 text-muted">Access Restricted</span>
                  </Col>
                );
              }
            })}
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Page;
