"use client";

import { nunito, open_sans } from "@/app/fonts";
import styles from "./styles.module.css";
import Sidebar from "@/components/Sidebar";
import { Col, Row, Form, Button, Breadcrumb, Spinner, ListGroup } from "react-bootstrap";
import "react-datepicker/dist/react-datepicker.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  useUploadConDocumentsMutation,
} from "@/store/features/api/apiSlice";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContractSchema } from "@/schema/ContractSchema";
import ToastNotification from "@/components/common/ToastNotification";
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import { ViewData } from "./data";
import Info from "@/svg/info";
import LeftInfoSidebar from "@/svg/leftInfoSidebar";
import Link from "next/link";

type PropType = {
  show: boolean;
  handleClose: () => void;
  conResponse?: any;
  conIds?: any;
};

type ContractSchema = z.infer<typeof ContractSchema>;

const Page = () => {
  const router = useRouter();
  const [position, setPosition] = useState<string | any>("");
  const [activeStep, setActiveStep] = useState(1);
  const [showToast, setShowToast] = useState(false);
  const [uploadErr, setUploadErr] = useState<string | any>("");
  const [uploadFileArr, setUploadFileArr] = useState<string | any>([]);
  const [
    uploadConDocuments,
    { isLoading: isUploading, isSuccess: isUploaded },
  ] = useUploadConDocumentsMutation();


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
    resetForm();
  };

  const {
    control,
    formState: { errors, isSubmitSuccessful },
    handleSubmit,
    reset,
    watch,
  } = useForm<ContractSchema>({
    resolver: zodResolver(ContractSchema),
  });

  const onSubmit = () => {
    setActiveStep(activeStep + 1);
  };

  const handleUploadSubmit = async () => {
    uploadDocuments();
    setActiveStep(activeStep + 1);
  };

  const uploadDocuments = async () => {
    let uploadData: any = uploadFileArr;
    let formData = new FormData();
    uploadData.forEach((file: any, i: any) => {
      formData.append(`document`, file, file.name);
    });

    const response = await uploadConDocuments({
      formData,
    }).unwrap();
  };

  const resetForm = () => {
    reset();
  };

  const onRedirection = () => {
    router.push("/contracts");
  };

  const handleFilesChange = (files: File[]) => {
    if (files?.length === 0) {
      setUploadErr(
        "The file you choose is not valid, kindly choose File Types: .doc, .docx, .pdf, .xls, .xlsx, .csv, .png, .jpeg"
      );
    }
    for (let i = 0; i < files.length; i++) {
      let checkFileSize = files[i].size / 1024 / 1024;
      if (checkFileSize <= 10) {
        uploadFileArr.push(files[i]);
      }
      if (checkFileSize > 10) {
        setUploadErr("File size is greater than maximum limit");
      }
    }
    setUploadFileArr(uploadFileArr);
  };

  const onDelete = (item: any) => {
    setUploadFileArr([
      ...uploadFileArr.filter((data: any) => data?.name !== item?.name),
    ]);
    setUploadErr("");
  };

  const renderContractsView = (item: any) => {
    return (
      <ListGroup.Item
        className="border-start-0 border-end-0 "
      >
        <Row className="bg-body px-2">
          <Col
            className={`${styles.contract__name} d-flex align-items-start justify-content-start`}
          >
            <span>{item.label}</span>
          </Col>
          <Col
            className={`${styles.contract__name} d-flex align-items-start justify-content-start`}
          >
            <span>{item.org}</span>
          </Col>
          <Col
            className={`${styles.contract__name} d-flex align-items-start justify-content-start`}
          >
            <span>{item.type}</span>
          </Col>
          <Col
            className={`${styles.contract__name} d-flex align-items-start justify-content-start`}
          >
            <span>{item.assignedTo}</span>
          </Col>
          <Col
            className={`${styles.contract__name} d-flex align-items-start justify-content-start`}
          >
            <span>{item.effectiveDate}</span>
          </Col>
        </Row>
      </ListGroup.Item>
    )
  };

  const renderContractsMobView = (item: any) => {
    return (
      <div className="my-4 d-block d-md-none">
        <ListGroup>
          <ListGroup.Item
            className="rounded mb-3"
          >
          <Row className="bg-body px-2 py-1 mb-1">
            <div
              className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body`}
            >
              <div className="d-flex align-items-center justify-content-start">
                <span>Contract Name</span>
              </div>
            </div>
            <Col
              className={`${styles.contract__name} d-flex align-items-center justify-content-start`}
            >
              <span>{item?.label}</span>
            </Col>
          </Row>
          <Row className="bg-body px-2 py-1 mb-1">
            <div
              className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body`}
            >
              <div className="d-flex align-items-center justify-content-start">
                <span>Partner Organization</span>
              </div>
            </div>
            <Col
              className={`${styles.contract__name} d-flex align-items-center justify-content-start`}
            >
              <span>{item?.org}</span>
            </Col>
          </Row>
          <Row className="bg-body px-2 py-1 mb-1">
            <div
              className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body`}
            >
              <div className="d-flex align-items-center justify-content-start">
                <span>Contract Type</span>
              </div>
            </div>
            <Col
              className={`${styles.contract__name} d-flex align-items-center justify-content-start`}
            >
              <span>{item?.type}</span>
            </Col>
          </Row>
          <Row className="bg-body px-2 py-1 mb-1">
            <div
              className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body`}
            >
              <div className="d-flex align-items-center justify-content-start">
                <span>Assigned To</span>
              </div>
            </div>
            <Col
              className={`${styles.contract__name} d-flex align-items-center justify-content-start`}
            >
              <span>{item?.assignedTo}</span>
            </Col>
          </Row>
          <Row className="bg-body px-2 py-1 mb-1">
            <div
              className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body`}
            >
              <div className="d-flex align-items-center justify-content-start">
                <span>Effective Date</span>
              </div>
            </div>
            <Col
              className={`${styles.contract__name} d-flex align-items-center justify-content-start`}
            >
              <span>{item?.effectiveDate}</span>
            </Col>
          </Row>
        </ListGroup.Item>
        </ListGroup>
      </div>
    )
  }

  const renderStepOne = () => {
    return (
      <Col lg={10} className="mx-auto">
        <h6 className={`mt-5 ${nunito.className} ${styles.title}`}>Upload Contract CSV</h6>
        <p className={`${nunito.className} mb-0`}>
          Select your contract CSV document and upload. 
          <Link
            href="#"
            className={`${nunito.className} ${styles.subtitle} fw-bold`}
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

  const renderStepTwo = () => {
    return (
      <Col lg={10} className="mx-auto">
        <h6 className={`mt-5 ${nunito.className} ${styles.title}`}>Review Contract CSV Import</h6>
        <p className={`${nunito.className} mb-0`}>
          Review your CSV Field Mappings and select ‘Import’ to create contracts.
        </p>
        <div className={`my-4 d-none d-md-block ${styles.table}`}>
          <ListGroup>
            <ListGroup.Item className="border-top-0 border-start-0 border-end-0">
              <Row
                className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2`}
              >
                <Col className={`d-flex align-items-center justify-content-start ${styles.column}`}>
                  <span>Contract Name</span>
                </Col>
                <Col className={`d-flex align-items-center justify-content-start ${styles.column}`}>
                  <span>Partner Organization</span>
                </Col>
                <Col className={`d-flex align-items-center justify-content-start ${styles.column}`}>
                  <span>Contract Type</span>
                </Col>
                <Col className={`d-flex align-items-center justify-content-start ${styles.column}`}>
                  <span>Assigned To</span>
                </Col>
                <Col className={`d-flex align-items-center justify-content-start`}>
                  <span>Effective Date</span>
                </Col>
              </Row>
            </ListGroup.Item>
            {ViewData?.map((document: any) => {
              return <>{renderContractsView(document)}</>;
            })}
          </ListGroup>

          <div className={`my-3 d-flex align-items-center ${styles.BottomSection} ${styles.BottomSections}`}>
            <LeftInfoSidebar width="24" height="64" />
            <Info width="45" height="45" />
            <div className={`py-2 px-2`}>
              <span className={`${open_sans.className}`}>2 unmatched fields detected</span>
              <p className="mb-0">Please review to ensure all neccessary columns or rows are matched correctly.</p>
            </div>
          </div>
        </div>
        {ViewData?.map((document: any) => {
          return <>{renderContractsMobView(document)}</>;
        })}            
      </Col>
    )
  }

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
            52 Contracts Created!
          </h5>
          <p className={`${styles.finalText} ${open_sans.className}`}>
            The following lines of data failed to import: 3,5.
          </p>
        </div>
        <div
          className={`mt-5 mb-5 d-flex justify-content-center gap-4 ${styles.finalBtns}`}
        >
          <Button onClick={() => onRedirection()} variant="outline-secondary">
            <span className="fw-bold">Go Back to Contracts</span>
          </Button>
        </div>
      </Col>
    );
  };

  const renderStepper = () => {
    if(activeStep === 1){
      return <>
        <div className={`${styles.count}`}>
          2
        </div>
        <span>Contract Documents </span>
      </>
    }
    if(activeStep === 2){
      return <>
        <div className={`${styles.count} ${styles.activeCount}`}>
          2
        </div>
        <span>CSV Review </span>
      </>
    }
    if(activeStep === 3){
      return <>
        <div className={`${styles.count} ${styles.succesCount}`}>
          <i className="bi bi-check"></i>
        </div>
        <span>Contract Documents</span>
      </>
    }
  }

  return (
    <>
      <Header />
      <main className="d-flex">
        <Sidebar />
        <div className="container-fluid px-4 bg-light">
          <Breadcrumb className="pt-3">
            <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
            <Breadcrumb.Item href="/contracts">Contracts</Breadcrumb.Item>
            <Breadcrumb.Item href="#" active>
              Bulk Add Contracts
            </Breadcrumb.Item>
          </Breadcrumb>
          <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
            <div>
              <h1 className={`${nunito.className} ${styles.page__title}`}>
                Bulk Add Contracts
              </h1>
              <span className="">
                Bulk upload contracts using a CSV. Learn more about bulk adding contracts. 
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
                      <div className={`${styles.count} ${styles.succesCount}`}>
                        <i className="bi bi-check"></i>
                      </div>
                    )
                  )}
                  {activeStep === 1 || activeStep === 2 ? <span>Upload CSV</span> : <span>Contract Information</span>}
                </div>
                <div className={`${styles.stepperBar}`}></div>
                <div className="d-flex">
                  {renderStepper()}
                </div>
              </div>
              <hr></hr>

              <Row>
                <Col lg={10} className="mx-auto">
                  {activeStep !== 3 && (
                    <div className={`${styles.conBtn}`}>
                      <Button
                        variant="outline-secondary"
                        onClick={onBackClick}
                        className={`mt-3 ${styles.button}`}
                      >
                        <span className="fw-bold">
                          <i className="bi bi-arrow-left-short"></i>Back
                        </span>
                      </Button>
                    </div>
                  )}

                  {activeStep === 1
                    ? renderStepOne()
                    : activeStep === 2
                    ? renderStepTwo()
                    : renderFinalStep()}

                  {activeStep !== 3 && (
                    <div
                      className={`mt-5 d-flex justify-content-end gap-4 ${styles.conBtn}`}
                    >
                      <Button
                        variant="outline-secondary"
                        onClick={() => router.push("/contracts")}
                      >
                        <span className="fw-bold">Cancel</span>
                      </Button>
                      {activeStep === 1 ? (
                        <Button
                          onClick={onSubmit}
                          //disabled={isLoading}
                        >
                          {/* {isLoading ? (
                            <>
                              <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                              />
                              <span className="ps-2">
                                Next <i className="bi bi-arrow-right-short"></i>
                              </span>
                            </>
                          ) : (
                            <span>
                              Next <i className="bi bi-arrow-right-short"></i>
                            </span>
                          )} */}
                            <span>
                              Next <i className="bi bi-arrow-right-short"></i>
                            </span>
                        </Button>
                      ) : (
                        <Button
                          onClick={() => handleUploadSubmit()}
                          disabled={isUploading}
                        >
                          {isUploading ? (
                            <>
                              <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                              />
                              <span className="ps-2">
                                Next <i className="bi bi-arrow-right-short"></i>
                              </span>
                            </>
                          ) : (
                            <span>
                              Next <i className="bi bi-arrow-right-short"></i>
                            </span>
                          )}
                        </Button>
                      )}
                    </div>
                  )}
                </Col>
              </Row>
            </div>
          </div>
        </div>

        {/* <ToastNotification
          show={showToast}
          toggleShow={toggleShowToast}
          title="Create Contract"
          message={isSuccess ? "Contract Created" : "Error Creating"}
          type={isSuccess ? "success" : "danger"}
        /> */}
      </main>
    </>
  );
};

export default Page;
