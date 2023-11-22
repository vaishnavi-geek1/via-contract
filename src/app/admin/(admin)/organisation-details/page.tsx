"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { Button, Dropdown, Form } from "react-bootstrap";
import AgGrid from "@/components/common/AgGrid";
import { useMemo, useState } from "react";
import Link from "next/link";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

const Page = () => {

  return (
    <div className="container-fluid px-4">
      <div className="mt-5">
        <h1 className={`${nunito.className} ${styles.page__title}`}>
          Organization Overview
        </h1>
      </div>

      <div className="mt-5">
        <Tabs
          defaultActiveKey="contacts"
          id="contacts"
        >
          <Tab eventKey="contracts" title="Contracts" className="bg-white shadow mt-0">
            Contracts
          </Tab>
          <Tab eventKey="documents" title="Documents" className="bg-white shadow mt-0">
            Documents
          </Tab>
          <Tab eventKey="activitylogs" title="Activity Log" className="bg-white shadow mt-0">
            Activity Log
          </Tab>
          <Tab eventKey="notes" title="Notes" className="bg-white shadow mt-0">
            Notes
          </Tab>
          <Tab eventKey="contacts" title="Contacts" className="bg-white shadow mt-0">
            Contacts
          </Tab>
          <Tab eventKey="organizationdetails" title="Organization Details" className="bg-white shadow mt-0">
            Organization Details
          </Tab>

        </Tabs>
        
      </div>
    </div>
  );
};

export default Page;
