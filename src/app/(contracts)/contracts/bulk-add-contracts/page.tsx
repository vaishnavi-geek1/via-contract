"use client";

import { nunito, open_sans } from "@/app/fonts";
import styles from "./styles.module.css";
import Sidebar from "@/components/Sidebar";
import { Col, Row, Form, Button, Breadcrumb, Spinner } from "react-bootstrap";
import "react-datepicker/dist/react-datepicker.css";
import { useEffect, useState } from "react";
import { redirect, useRouter } from "next/navigation";
import Image from "next/image";
import {
  useAddConBulkFilesMutation,
  useGetUserDetailsQuery,
} from "@/store/features/api/apiSlice";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContractSchema } from "@/schema/ContractSchema";
import ToastNotification from "@/components/common/ToastNotification";
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import Link from "next/link";
import ReviewCSV from "./_components/ReviewCSV";
import Instructions from "./_components/Instructions";
import AccessWrapper from "@/components/AccessWrapper";

type PropType = {
  show: boolean;
  handleClose: () => void;
  conResponse?: any;
  conIds?: any;
};

type ContractSchema = z.infer<typeof ContractSchema>;

const Page = () => {
  const { data: user } = useGetUserDetailsQuery(null);

  if (user?.data?.userRole?.id === 3) {
    redirect("/restrict-access");
  }
  const router = useRouter();
  const [position, setPosition] = useState<string | any>("");
  const [activeStep, setActiveStep] = useState(1);
  const [showToast, setShowToast] = useState(false);
  const [showBulkCon, setShowBulkCon] = useState(false);
  const [uploadErr, setUploadErr] = useState<string | any>("");
  const [uploadFileArr, setUploadFileArr] = useState<string | any>([]);
  const [conDocumentList, setConDocumentsList] = useState<string | any>([]);
  const [error, setError] = useState<string>("");
  const [uploadbulkDocuments, { isLoading, isSuccess }] =
    useAddConBulkFilesMutation();
  const handleCloseBulkCon = () => setShowBulkCon(false);
  const handleShowBulkCon = () => setShowBulkCon(true);

  useEffect(() => {
    if (window?.innerWidth < 640) {
      setPosition("bottom");
    } else {
      setPosition("right");
    }
  }, [position]);

  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const onBackClick = () => {
    if (activeStep <= 1) {
      router.push("/contracts");
    }
    setActiveStep(activeStep - 1);
    setUploadFileArr([]);
    resetForm();
  };

  const {
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<ContractSchema>({
    resolver: zodResolver(ContractSchema),
  });

  const uploadDocuments = async () => {
    if (!uploadFileArr?.length) {
      setUploadErr("Please select .csv file for upload ");
      return;
    }

    try {
      setConDocumentsList("");
      let uploadData: any = uploadFileArr;
      let formData = new FormData();
      uploadData.forEach((file: any, i: any) => {
        formData.append(`template`, file, file.name);
      });
      const response = await uploadbulkDocuments({
        formData,
      }).unwrap();

      if (!response?.data?.areAllContractsCreated) {
        setActiveStep(activeStep + 1);
      } else {
        setActiveStep(3);
      }
      setConDocumentsList(response?.data?.uploadBulkContractResponse);
      setError(response?.message);
      toggleShowToast();
    } catch (error: any) {
      setError(error?.data?.error[0]?.message);

      toggleShowToast();
    }
  };

  const resetForm = () => {
    reset();
  };

  const onRedirect = () => {
    if (activeStep == 2) {
      setActiveStep(activeStep - 1);
      setUploadFileArr([]);
    } else {
      router.push("/contracts");
    }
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

  const renderStepOne = () => {
    return (
      <Col lg={12} className="mx-auto">
        <h6 className={`mt-5 ${nunito.className} ${styles.title}`}>
          Upload Contract CSV
        </h6>
        <p className={`${nunito.className} mb-0`}>
          Select your contract CSV document and upload.
          <Link
            href={`${process.env.NEXT_PUBLIC_API_BASEURL}/via-files/public/templates/import-contracts.csv`}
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
    );
  };

  const renderFinalStep = () => {
    return (
      <Col lg={8} className="mx-auto">
        <Image
          src="/success.png"
          fill
          alt="avatar"
          className={`${styles.successImg}`}
        />
        <div className="mx-auto w-100">
          <h5 className="mt-4 mb-2 d-flex justify-content-center">
            {conDocumentList?.length} Contracts Created!
          </h5>
        </div>
        <div
          className={`mt-5 mb-5 d-flex justify-content-center gap-4 ${styles.finalBtns}`}
        >
          <Button
            onClick={() => router.push("/contracts")}
            variant="outline-secondary"
          >
            <span className="fw-bold">Go Back to Contracts</span>
          </Button>
        </div>
      </Col>
    );
  };

  const renderStepper = () => {
    if (activeStep === 1) {
      return (
        <>
          <div className={`${styles.count}`}>2</div>
          <span>Contract Documents </span>
        </>
      );
    }
    if (activeStep === 2) {
      return (
        <>
          <div className={`${styles.count} ${styles.activeCount}`}>2</div>
          <span>CSV Review </span>
        </>
      );
    }
    if (activeStep === 3) {
      return (
        <>
          <div className={`${styles.count} ${styles.succesCount}`}>
            <span aria-hidden="true" className="bi bi-check"></span>
          </div>
          <span>Contract Documents</span>
        </>
      );
    }
  };

  return (
    <>
      <title>Bulk Add Contracts</title>
      <Header />
      <main className="d-flex">
        <Sidebar />
        <AccessWrapper pageName="bulk add contracts" featureName="Contracts">
          <div className="container-fluid px-4 bg-light">
            <Breadcrumb className="pt-3">
              <Breadcrumb.Item>
                <Link href="/">Home</Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Link href="/contracts">Contracts</Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item active>
                Bulk Add Contracts
              </Breadcrumb.Item>
            </Breadcrumb>
            <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
              <div>
                <h1 className={`${nunito.className} ${styles.page__title}`}>
                  Bulk Add Contracts
                </h1>
                <span className="d-flex">
                  Bulk upload contracts using a CSV.{"  "}
                  <div onClick={() => handleShowBulkCon()}>
                    <Link href="#" className="fw-bold mx-1">
                      Learn more about bulk adding contracts.
                    </Link>
                  </div>
                </span>
              </div>
            </div>

            <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
              <div className={`mt-5 w-100 ${styles.create_contract_con}`}>
                <div className="d-xl-flex d-lg-flex d-sm-flex">
                  <div className="d-flex">
                    {activeStep === 1 ? (
                      <div className={`${styles.count} ${styles.activeCount}`}>
                        1
                      </div>
                    ) : (
                      (activeStep === 2 || activeStep === 3) && (
                        <div
                          className={`${styles.count} ${styles.succesCount}`}
                        >
                          <span
                            aria-hidden="true"
                            className="bi bi-check"
                          ></span>
                        </div>
                      )
                    )}
                    {activeStep === 1 || activeStep === 2 ? (
                      <span>Upload CSV</span>
                    ) : (
                      <span>Contract Information</span>
                    )}
                  </div>
                  <div className={`${styles.stepperBar}`}></div>
                  <div className="d-flex">{renderStepper()}</div>
                </div>
                <hr></hr>

                <Row>
                  <Col lg={12} className="mx-auto">
                    {activeStep !== 3 && (
                      <div className={`${styles.conBtn}`}>
                        <Button
                          variant="outline-secondary"
                          onClick={onBackClick}
                          className={`mt-3 ${styles.button}`}
                        >
                          <span className="fw-bold">
                            <span
                              aria-hidden="true"
                              className="bi bi-chevron-left pe-1"
                            ></span>
                            Back
                          </span>
                        </Button>
                      </div>
                    )}

                    {activeStep === 1 ? (
                      renderStepOne()
                    ) : activeStep === 2 ? (
                      <Col lg={12} className="mx-auto">
                        <ReviewCSV conList={conDocumentList} />
                      </Col>
                    ) : (
                      renderFinalStep()
                    )}

                    {activeStep !== 3 && (
                      <div
                        className={`d-flex justify-content-end gap-4 ${styles.conBtn}`}
                      >
                        <Button
                          variant="outline-secondary"
                          onClick={() => onRedirect()}
                        >
                          <span className="fw-bold">Cancel</span>
                        </Button>
                        {activeStep === 1 ? (
                          <Button
                            onClick={() => uploadDocuments()}
                            disabled={isLoading}
                          >
                            {isLoading ? (
                              <>
                                <Spinner
                                  as="span"
                                  animation="border"
                                  size="sm"
                                  role="status"
                                  aria-hidden="true"
                                  className={styles.nextLoader}
                                />
                                <span>
                                  Next...{" "}
                                  <i className="bi bi-chevron-right"></i>
                                </span>
                              </>
                            ) : (
                              <span>
                                Next <i className="bi bi-chevron-right"></i>
                              </span>
                            )}
                          </Button>
                        ) : (
                          activeStep !== 2 && (
                            <Button
                              onClick={() => setActiveStep(activeStep + 1)}
                            >
                              <span>
                                Next <i className="bi bi-chevron-right"></i>
                              </span>
                            </Button>
                          )
                        )}
                      </div>
                    )}
                  </Col>
                </Row>
              </div>
            </div>
          </div>
        </AccessWrapper>

        <ToastNotification
          show={showToast}
          toggleShow={toggleShowToast}
          title="Upload Bulk Contract"
          message={error}
          type={isSuccess ? "success" : "danger"}
        />

        <Instructions show={showBulkCon} handleClose={handleCloseBulkCon} />
      </main>
    </>
  );
};

export default Page;
