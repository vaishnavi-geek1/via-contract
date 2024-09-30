"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import Sidebar from "@/components/Sidebar";
import { Col, Row, Form, Button, Breadcrumb, Spinner } from "react-bootstrap";
import "react-datepicker/dist/react-datepicker.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  useAddStudentsBulkFilesMutation,
  useGetConDetailsQuery,
} from "@/store/features/api/apiSlice";
import ToastNotification from "@/components/common/ToastNotification";
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import Link from "next/link";
import ReviewCSV from "./_components/ReviewCSV";
import Instructions from "./_components/Instructions";

const Page = ({ params }: { params: { contractId: string } }) => {
  const { contractId } = params;
  const router = useRouter();
  const [position, setPosition] = useState<string | any>("");
  const [activeStep, setActiveStep] = useState(1);
  const [showToast, setShowToast] = useState(false);
  const [showBulkCon, setShowBulkCon] = useState(false);
  const [uploadErr, setUploadErr] = useState<string | any>("");
  const [uploadFileArr, setUploadFileArr] = useState<string | any>([]);
  const [studentList, setConStudentsList] = useState<string | any>([]);
  const [apiResponseMsg, setApiResponseMsg] = useState<string>("");

  const [uploadbulkStudents, { isLoading, isSuccess }] =
    useAddStudentsBulkFilesMutation();
  const { data: contractData } = useGetConDetailsQuery(contractId);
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
      router.push(`/contracts/${contractId}`);
    } else {
      setActiveStep(activeStep - 1);
    }
    setUploadFileArr([]);
  };

  const uploadDocuments = async () => {
    if (!uploadFileArr?.length) {
      setUploadErr("Please select .csv file for upload ");
      return;
    }

    try {
      setConStudentsList("");
      let uploadData: any = uploadFileArr;
      let formData = new FormData();
      uploadData.forEach((file: any, i: any) => {
        formData.append(`template`, file, file.name);
      });
      const response = await uploadbulkStudents({
        formData,
      }).unwrap();

      if (!response?.data?.areAllStudentsCreated) {
        setActiveStep(activeStep + 1);
      } else {
        setActiveStep(3);
      }
      setConStudentsList(response?.data?.uploadBulkStudentResponse);
      setApiResponseMsg(response?.message);
      toggleShowToast();
    } catch (error: any) {
      setApiResponseMsg(error?.data?.error[0]?.message);
      toggleShowToast();
    }
  };

  const onRedirect = () => {
    if (activeStep == 2) {
      setActiveStep(activeStep - 1);
      setUploadFileArr([]);
    } else {
      router.push(`/contracts/${contractId}`);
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
          Upload Record CSV
        </h6>
        <p className={`${nunito.className} mb-0`}>
          Select your completed CSV document and upload. 
          <Link
            href={`${process.env.NEXT_PUBLIC_API_BASEURL}/via-files/public/templates/import-students.csv`}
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
            {studentList?.length} Students Created!
          </h5>
        </div>
        <div
          className={`mt-5 mb-5 d-flex justify-content-center gap-4 ${styles.finalBtns}`}
        >
          <Button
            onClick={() => router.push(`/contracts/${contractId}`)}
            variant="outline-secondary"
          >
            <span className="fw-bold">Go Back to Students</span>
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
          <span>CSV Review </span>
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
          <span>CSV Review</span>
        </>
      );
    }
  };

  return (
    <>
      <title>Bulk Add Records</title>
      <Header />
      <main className="d-flex">
        <Sidebar />
        <div className="container-fluid px-4 bg-light">
          <Breadcrumb className="pt-3">
            <Breadcrumb.Item>
              <Link href="/">Home</Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <Link href={`/contracts/${contractId}`}>
                {contractData?.data?.contractName}
              </Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item active>Bulk Add Records</Breadcrumb.Item>
          </Breadcrumb>
          <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
            <div>
              <h1 className={`${nunito.className} ${styles.page__title}`}>
                Bulk Add Records
              </h1>
              <span className="d-flex">
                Bulk add Student and Scholar records by first{"  "}
                <div onClick={() => handleShowBulkCon()}>
                  <Link href="https://ms-api.via-trm-staging.com/via-files/public/templates/student-onboard-import-template.csv" className="fw-bold mx-1">
                   downloading and filling out the required CSV template
                  </Link>
                </div>
              </span>
              with required information. Once your CSV file is complete you may upload your edited file below.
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
                      <div className={`${styles.count} ${styles.succesCount}`}>
                        <span aria-hidden="true" className="bi bi-check"></span>
                      </div>
                    )
                  )}

                  <span>Upload CSV</span>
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
                        className={`${styles.button}`}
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
                      <ReviewCSV studentListing={studentList} />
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
                              <span className="ps-2">Uploading...</span>
                            </>
                          ) : (
                            <span>
                              Next <i className="bi bi-chevron-right"></i>
                            </span>
                          )}
                        </Button>
                      ) : (
                        activeStep !== 2 && (
                          <Button onClick={() => setActiveStep(activeStep + 1)}>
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

        <ToastNotification
          show={showToast}
          toggleShow={toggleShowToast}
          title="Upload Bulk Student"
          message={apiResponseMsg}
          type={isSuccess ? "success" : "danger"}
        />

        <Instructions show={showBulkCon} handleClose={handleCloseBulkCon} />
      </main>
    </>
  );
};

export default Page;
