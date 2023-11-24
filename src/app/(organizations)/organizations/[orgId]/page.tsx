"use client";

import { Breadcrumb, Dropdown, Tab, Tabs } from "react-bootstrap";
import styles from "./styles.module.css";
import OrgSidebar from "../../_components/OrgSidebar";
import { nunito } from "@/app/fonts";
import Notes from "../../_components/Notes";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const Page = ({
  searchParams,
}: {
  searchParams: { [key: string]: string };
}) => {
  const selectedTab = searchParams.tab;
  // const [key, setKey] = useState("contracts");
  return (
    <div className="d-flex">
      <OrgSidebar />
      <div className="container-fluid px-4 w-100 bg-light">
        <Breadcrumb className="pt-3">
          <Breadcrumb.Item href="/node_modules">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/organizations">Organizations</Breadcrumb.Item>
          <Breadcrumb.Item href="#" active>
            {"{{Org Name}}"}
          </Breadcrumb.Item>
        </Breadcrumb>
        <div className="mt-4">
          <h1 className={`${nunito.className} page-title`}>
            Organization Overview
          </h1>
        </div>
        <div className={`${styles.tabs__container} d-none d-lg-block`}>
          <Tabs
            id="controlled-tab-example"
            activeKey={selectedTab}
            defaultActiveKey={"contracts"}
            className="my-3"
          >
            <Tab
              eventKey="contracts"
              title={
                <Link replace={true} href={`?tab=contracts`}>
                  Contracts
                </Link>
              }
            >
              Tab content for Contracts
            </Tab>
            <Tab
              eventKey="documents"
              title={
                <Link replace={true} href={`?tab=documents`}>
                  Documents
                </Link>
              }
            >
              Tab content for Documents
            </Tab>
            <Tab
              eventKey="activity-log"
              title={
                <Link replace={true} href={`?tab=activity-log`}>
                  Activity Log
                </Link>
              }
            >
              Tab content for Activity Log
            </Tab>
            <Tab
              eventKey="notes"
              title={
                <Link replace={true} href={`?tab=notes`}>
                  Notes
                </Link>
              }
            >
              <Notes />
            </Tab>
            <Tab
              eventKey="contacts"
              title={
                <Link replace={true} href={`?tab=contacts`}>
                  Contacts
                </Link>
              }
            >
              Tab content for Contacts
            </Tab>
            <Tab
              eventKey="org-details"
              title={
                <Link replace={true} href={`?tab=org-details`}>
                  Organization Details
                </Link>
              }
            >
              Tab content for Organization Details
            </Tab>
          </Tabs>
        </div>
        {/* <div className={`${styles.tabs__container} "d-flex d-sm-none"`}>
          <Dropdown>
            <Dropdown.Toggle variant="primary" id="dropdown-toggle">
              {selectedTab}
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
              <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
              <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div> */}
      </div>
    </div>
  );
};

export default Page;
