"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { Breadcrumb, Button, Col, Spinner } from "react-bootstrap";
import ReviewCSV from "./_components/ReviewCSV";
import { useAddOrgBulkFilesMutation } from "@/store/features/api/apiSlice";
import FileUpload from "@/components/FileUpload";
import ToastNotification from "@/components/common/ToastNotification";
import { useRouter } from "next/navigation";
import Instructions from "./_components/Instructions";
import AccessWrapper from "@/components/AccessWrapper";

const Page = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [uploadErr, setUploadErr] = useState<string | any>("");
  const [showBulkOrg, setShowBulkOrg] = useState(false);
  const [uploadFileArr, setUploadFileArr] = useState<string | any>([]);
  const [orgReviewList, setOrgReviewList] = useState<string | any>([]);
  const [showToast, setShowToast] = useState(false);
  const [apiResponseMsg, setApiResponseMsg] = useState<string>("");
  const router = useRouter();
  const [uploadbulkDocuments, { isLoading, isSuccess }] =
    useAddOrgBulkFilesMutation();
  const handleCloseBulkOrg = () => setShowBulkOrg(false);
  const handleShowBulkOrg = () => setShowBulkOrg(true);

  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const handleFilesChange = (files: File[]) => {
    setUploadErr("");
    setUploadFileArr(files);
  };

  const onDelete = (item: any) => {
    setUploadFileArr([
      ...uploadFileArr.filter((data: any) => data?.name !== item?.name),
    ]);
    setUploadErr("");
  };

  const onRedirect = () => {
    if (activeStep == 2) {
      setActiveStep(activeStep - 1);
      setUploadFileArr([]);
    } else {
      router.push("/organizations");
    }
  };

  const uploadDocuments = async () => {
    if (!uploadFileArr?.length) {
      setUploadErr("Please select .csv file for upload ");
      return;
    }
    try {
      setOrgReviewList("");
      let uploadData: any = uploadFileArr;
      let formData = new FormData();
      uploadData.forEach((file: any, i: any) => {
        formData.append(`template`, file, file.name);
      });
      const response = await uploadbulkDocuments({
        formData,
      }).unwrap();
      if (!response?.data?.areAllOrganizationCreated) {
        setActiveStep(activeStep + 1);
      } else {
        setActiveStep(3);
      }
      setOrgReviewList(response?.data?.uplodBulkPartnerOrganizationResponse);
      setApiResponseMsg(response?.message);
      toggleShowToast();
    } catch (error: any) {
      setApiResponseMsg(error?.data?.error[0]?.message);
      toggleShowToast();
    }
  };

  const onBackClick = () => {
    if (activeStep <= 1) {
      router.push("/organizations");
    } else {
      setActiveStep(activeStep - 1);
    }
    setUploadFileArr([]);
  };

  return (
    <>
      <title>Bulk Add Organizations</title>
      <Header />
      <main className="d-flex">
        <Sidebar />
        <AccessWrapper
          pageName="bulk add organizations"
          featureName="Partner Organizations"
        >
          <div className="container-fluid px-4 w-100 bg-light">
            <Breadcrumb className="pt-3">
              <Breadcrumb.Item onClick={() => router.push('/')}>
                Home
              </Breadcrumb.Item>
              <Breadcrumb.Item onClick={() => router.push('/organizations')}>
                Partner Organizations
              </Breadcrumb.Item>
              <Breadcrumb.Item active>Bulk Add Organizations</Breadcrumb.Item>
            </Breadcrumb>
            <div className="mt-4">
              <h1 className={`${nunito.className} page-title`}>
                Bulk Add Organizations
              </h1>
              <span className="d-flex">
                Bulk upload partner organizations using a CSV.{"  "}
                <div onClick={() => handleShowBulkOrg()}>
                  <Link href="#" className="fw-bold mx-1">
                    Learn more about bulk adding organizations.
                  </Link>
                </div>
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
                          <span
                            aria-hidden="true"
                            className="bi bi-check"
                          ></span>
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
                          <span
                            aria-hidden="true"
                            className="bi bi-check"
                          ></span>
                        </span>
                      </div>
                    )
                  )}
                  <span className="fw-bold ps-2">CSV Review</span>
                </div>
              </div>
              <div className="d-flex justify-content-center">
                <Col lg={12}>
                  <div className="p-4">
                    {activeStep !== 3 && (
                      <div className="d-flex justify-content-start">
                        <Button variant="outline-primary" onClick={onBackClick}>
                          <span
                            aria-hidden="true"
                            className="bi bi-chevron-left pe-1"
                          ></span>
                          <span className="fw-bold">Back</span>
                        </Button>
                      </div>
                    )}
                    {activeStep === 1 ? (
                      <Col lg={12} className="mx-auto">
                        <h5 className="mt-5 mb-2">Upload Organization CSV</h5>
                        <p className={`${nunito.className} mb-0`}>
                          Select your organization CSV document and upload to
                          bulk import organizations.
                          <Link
                            href={`${process.env.NEXT_PUBLIC_API_BASEURL}/via-files/public/templates/import-partner-orgs.csv`}
                            className={`${nunito.className} ${styles.subtitle} fw-bold mx-1`}
                          >
                            Download CSV template
                          </Link>
                        </p>
                        <div className="my-4">
                          <FileUpload
                            onFilesChange={handleFilesChange}
                            onFileDelete={(item: any) => onDelete(item)}
                            error={uploadErr}
                            filesList={uploadFileArr}
                            pageType="bulkAdd"
                          />
                        </div>
                      </Col>
                    ) : activeStep === 2 ? (
                      <Col lg={12} className="mx-auto">
                        <ReviewCSV orgList={orgReviewList} />
                      </Col>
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
                            {orgReviewList?.length} Organizations Created!
                          </h5>
                        </div>
                        <div
                          className={`mt-5 mb-5 d-flex justify-content-center gap-4 ${styles.finalBtns}`}
                        >
                          <Button
                            variant="outline-primary"
                            onClick={() => router.push("/organizations")}
                          >
                            <span>Go Back to Organizations</span>
                          </Button>
                        </div>
                      </Col>
                    ) : (
                      <></>
                    )}
                    <div className="d-flex justify-content-end gap-3 mb-5 me-2">
                      {activeStep !== 3 && (
                        <>
                          <Button
                            variant="outline-primary"
                            onClick={() => onRedirect()}
                          >
                            <span>Cancel</span>
                          </Button>
                          {activeStep === 1 ? (
                            <Button
                              disabled={isLoading}
                              onClick={() => uploadDocuments()}
                            >
                              {isLoading ? (
                                <>
                                  <Spinner
                                    as="span"
                                    animation="border"
                                    size="sm"
                                    role="status"
                                    aria-hidden="true"
                                  />
                                  <span className="ps-2">
                                    Uploading...
                                  </span>
                                </>
                              ) : (
                                <span>
                                  Next{" "}
                                  <i className="bi bi-chevron-right pe-1"></i>
                                </span>
                              )}
                            </Button>
                          ) : (
                            activeStep !== 2 && (
                              <Button
                                variant="primary"
                                onClick={() => setActiveStep(activeStep + 1)}
                              >
                                <span>Next</span>
                                <i className="bi bi-chevron-right ps-1"></i>
                              </Button>
                            )
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </Col>
              </div>
            </div>
          </div>
        </AccessWrapper>
        {showToast && (
          <ToastNotification
            show={showToast}
            toggleShow={toggleShowToast}
            title="Upload Bulk Organization"
            message={apiResponseMsg}
            type={isSuccess ? "success" : "danger"}
          />
        )}

        <Instructions show={showBulkOrg} handleClose={handleCloseBulkOrg} />
      </main>
    </>
  );
};

export default Page;
