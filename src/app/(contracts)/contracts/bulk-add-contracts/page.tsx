"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import Sidebar from "@/components/Sidebar";
import { Col, Row, Form, Button, Breadcrumb, Spinner } from "react-bootstrap";
import "react-datepicker/dist/react-datepicker.css";
import Header from "@/components/Header";

const Page = () => {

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
              test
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
