"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import Link from "next/link";
import React from "react";
import { Button } from "react-bootstrap";

const UploadCSV = () => {
  return (
    <div className="px-5 py-4 mx-3 my-4 d-flex flex-column">
      <h6 className={`${nunito.className} ${styles.title}`}>
        Upload Organization CSV
      </h6>
      <span className={styles.subtitle}>
        Select your organization CSV document and upload to bulk import
        organizations.
      </span>
      <Link
        href="#"
        className={`${nunito.className} ${styles.subtitle} fw-bold`}
      >
        Download CSV template
      </Link>
      <div
        className={`${styles.upload__area} my-4 p-3 border rounded-4 d-flex flex-column align-items-center`}
      >
        <div>
          <i
            className="bi bi-inbox text-primary"
            style={{ fontSize: "48px" }}
          ></i>
        </div>
        <span>Click or drag file to this area to upload</span>
        <div className={`${styles.sub__subtitle} d-flex flex-column pt-1`}>
          <span>Accepted File Types: .csv</span>
          <span>Maximum file size 10MB.</span>
        </div>
      </div>
    </div>
  );
};

export default UploadCSV;
