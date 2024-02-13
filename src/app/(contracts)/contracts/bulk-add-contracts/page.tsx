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
  useAddConBulkFilesMutation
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
import ReviewCSV from "./_components/ReviewCSV";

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
  const [conDocumentList, setConDocumentsList] = useState<string | any>([]);

  const [
    uploadbulkDocuments,{ isLoading, isSuccess }
  ] = useAddConBulkFilesMutation();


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
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<ContractSchema>({
    resolver: zodResolver(ContractSchema),
  });

  const uploadDocuments = async () => {
    let uploadData: any = uploadFileArr;
    let formData = new FormData();
    uploadData.forEach((file: any, i: any) => {
      formData.append(`template`, file, file.name);
    });

    const response = await uploadbulkDocuments({
      formData,
    }).unwrap();
    setConDocumentsList(response?.data?.uploadBulkContractResponse)
    toggleShowToast();
    if(response?.data){
      setActiveStep(activeStep + 1);
    }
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
        "The file you choose is not valid, kindly choose File Types: .csv "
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
          {/* <p className={`${styles.finalText} ${open_sans.className}`}>
            The following lines of data failed to import: 3,5.
          </p> */}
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
                    ? <ReviewCSV conList={conDocumentList} />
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
                          onClick={() => uploadDocuments()}
                        >
                          <span>
                            Next <i className="bi bi-arrow-right-short"></i>
                          </span>
                        </Button>
                      ):
                      (
                        <Button
                          onClick={() => setActiveStep(activeStep + 1)}
                        >
                          <span>
                            Next <i className="bi bi-arrow-right-short"></i>
                          </span>
                        </Button>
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
          title="Upload Bulk Contract"
          message={isSuccess ? "Template uploaded." : "Error Creating"}
          type={isSuccess ? "success" : "danger"}
        />
      </main>
    </>
  );
};

export default Page;
