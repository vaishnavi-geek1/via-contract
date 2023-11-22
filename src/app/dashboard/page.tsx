"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { Breadcrumb } from "react-bootstrap";
import Sidebar from "@/components/Sidebar";

const Page = () => {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container-fluid px-4 w-100 bg-light">
        <Breadcrumb className="pt-3">
          <Breadcrumb.Item href="#">Level 1</Breadcrumb.Item>
          <Breadcrumb.Item href="#">Level 2</Breadcrumb.Item>
          <Breadcrumb.Item href="#" active>
            Level 3
          </Breadcrumb.Item>
        </Breadcrumb>
        <div>
          <h1 className={`${nunito.className} ${styles.page__title}`}>
            Dashboard
          </h1>
          <p>subtext</p>
        </div>
        <div className="py-5 bg-body rounded shadow-sm"></div>
        <div
          className={`${styles.content__wrapper} py-5 my-3 bg-body rounded shadow-sm`}
        ></div>
      </div>
    </div>
  );
};

export default Page;
