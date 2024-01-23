"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { Breadcrumb, Button, Col } from "react-bootstrap";
import UploadCSV from "./_components/UploadCSV";
import ReviewCSV from "./_components/ReviewCSV";

const Page = () => {
  const [activeStep, setActiveStep] = useState(1);

  const onClickNext = () => {
    if (activeStep < 3) setActiveStep(activeStep + 1);
  };

  return (
    <>
      <Header />
      <main className="d-flex">
        <Sidebar />
        <div className="container-fluid px-4 w-100 bg-light">
          <Breadcrumb className="pt-3">
            <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
            <Breadcrumb.Item href="/organizations">
              Partner Organizations
            </Breadcrumb.Item>
            <Breadcrumb.Item active>Bulk Add Organizations</Breadcrumb.Item>
          </Breadcrumb>
          <div className="mt-4">
            <h1 className={`${nunito.className} page-title`}>
              Bulk Add Organizations
            </h1>
            <span className="">
              Bulk upload partner organizations using a CSV.{" "}
              <Link href="#" className="fw-bold">
                Learn more about bulk adding organizations.
              </Link>
            </span>
          </div>
          <div className="bg-body mt-3 mb-5 rounded-4 shadow">
            <div className="border-bottom d-flex align-items-center gap-3 p-3">
              <div className={`${nunito.className} d-flex`}>
                {activeStep === 1 ? (
                  <div
                    className={`${styles.bulk__step} ${styles.step__active}`}
                  >
                    1
                  </div>
                ) : (
                  (activeStep === 2 || activeStep === 3) && (
                    <div
                      className={`${styles.bulk__step} ${styles.step__completed}`}
                    >
                      <span>
                        <i className="bi bi-check"></i>
                      </span>
                    </div>
                  )
                )}
                <span className="fw-bold ps-2">Upload CSV</span>
              </div>
              <hr className={styles.divider} />
              <div className="d-flex">
                {activeStep === 1 || activeStep === 2 ? (
                  <div
                    className={`${styles.bulk__step} ${styles.step__active}`}
                  >
                    2
                  </div>
                ) : (
                  activeStep === 3 && (
                    <div
                      className={`${styles.bulk__step} ${styles.step__completed}`}
                    >
                      <span>
                        <i className="bi bi-check"></i>
                      </span>
                    </div>
                  )
                )}
                <span className="fw-bold ps-2">CSV Review</span>
              </div>
            </div>
            <div className="d-flex justify-content-center">
              <div className="p-4 w-75">
                <div className="d-flex justify-content-start">
                  <Button
                    variant="outline-primary"
                    href={activeStep === 1 ? "/organizations" : ""}
                    onClick={
                      activeStep > 1
                        ? () => setActiveStep(activeStep - 1)
                        : () => {}
                    }
                  >
                    <i className="bi bi-chevron-left pe-1"></i>
                    <span className="fw-bold">Back</span>
                  </Button>
                </div>
                {activeStep === 1 ? (
                  <UploadCSV />
                ) : activeStep === 2 ? (
                  <ReviewCSV />
                ) : activeStep === 3 ? (
                  <Col lg={8} className="mx-auto">
                    <Image
                      src="/success.png"
                      fill
                      alt="avatar"
                      className={`${styles.successImg}`}
                    />
                    <div className="mx-auto w-100">
                      <h5 className="mt-4 mb-2 d-flex justify-content-center">
                        52 Organizations Created!
                      </h5>
                    </div>
                    <div
                      className={`mt-5 mb-5 d-flex justify-content-center gap-4 ${styles.finalBtns}`}
                    >
                      <Button variant="outline-primary" href="/organizations">
                        <span>Go Back to Organizations</span>
                      </Button>
                    </div>
                  </Col>
                ) : (
                  <></>
                )}
                <div className="d-flex justify-content-end gap-3 mb-5 pe-5 me-2">
                  <Button variant="outline-primary" href="/organizations">
                    <span>Cancle</span>
                  </Button>
                  <Button variant="primary" onClick={onClickNext}>
                    <span>Next</span>
                    <i className="bi bi-chevron-right ps-1"></i>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Page;
