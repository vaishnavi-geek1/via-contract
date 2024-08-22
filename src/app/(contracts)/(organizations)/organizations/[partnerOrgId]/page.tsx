"use client";

import { Breadcrumb, Dropdown, Tab, Tabs, Button } from "react-bootstrap";
import styles from "./styles.module.css";
import OrgSidebar from "../../_components/OrgSidebar";
import NotesList from "@/components/Notes/NotesList";
import { nunito } from "@/app/fonts";
import Link from "next/link";
import ContractsList from "@/components/Contracts/ContractsList";
import OrganizationDetails from "@/components/Organizations/OrganizationDetails";
import {
  useGetPartnerOrgDetailsQuery,
  useGetUserDetailsQuery,
} from "@/store/features/api/apiSlice";
import { redirect, usePathname, useRouter, useSearchParams } from "next/navigation";
import OrgInfoMobile from "../../_components/OrgInfoMobile";
import ContactList from "../../_components/ContactList";
import DocumentList from "@/components/Documents/DocumentList";
import Header from "@/components/Header";
import OrgActivityLog from "@/components/Activity/OrgActivityLog";
import AccessWrapper from "@/components/AccessWrapper";

const Page = ({
  params,
}: {
  params: { partnerOrgId: string; orgName: string };
}) => {
  const { data: user } = useGetUserDetailsQuery(null);

  if (user?.data?.userRole?.id === 3) {
    redirect("/restrict-access");
  }
  const searchParams = useSearchParams();
  const router = useRouter();

  const selectedTab = searchParams.get("tab") || "contracts";
  const { partnerOrgId } = params;

  const { data: partnerOrg } = useGetPartnerOrgDetailsQuery(partnerOrgId);

  const tabs = [
    {
      label: "Contracts",
      eventKey: "contracts",
      content: <ContractsList partnerOrgId={partnerOrgId} />,
    },
    {
      label: "Documents",
      eventKey: "documents",
      content: <DocumentList partnerOrgId={partnerOrgId} />,
    },
    {
      label: "Activity Log",
      eventKey: "activity-log",
      content: <OrgActivityLog partnerOrgId={partnerOrgId} />,
    },
    {
      label: "Notes",
      eventKey: "notes",
      content: <NotesList partnerOrgId={partnerOrgId} />,
    },
    {
      label: "Contacts",
      eventKey: "contacts",
      content: <ContactList partnerOrgId={partnerOrgId} />,
    },
    {
      label: "Organization Details",
      eventKey: "org-details",
      content: <OrganizationDetails partnerOrgId={partnerOrgId} />,
    },
  ];

  return (
    <>
      <title>Organization Overview</title>
      <Header />
      <AccessWrapper
        pageName="organization details"
        featureName="Partner Organizations"
      >
        <main className="d-flex">
          <OrgSidebar partnerOrgId={partnerOrgId} />
          <div className="container-fluid px-4 w-100  bg-light">
            <OrgInfoMobile partnerOrgId={partnerOrgId} />
            <Breadcrumb className="pt-3 d-none d-sm-block">
              <Breadcrumb.Item>
                <Link href="/">Home</Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Link href="/organizations">Partner Organizations</Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item active>
                {partnerOrg?.data.orgName}
              </Breadcrumb.Item>
            </Breadcrumb>
            <div className="mt-4 mb-2 d-none d-sm-block">
              <h1 className={`${nunito.className} page-title`}>
                Organization Overview
              </h1>
            </div>
            <div className={`${styles.tabs__container} d-none d-lg-block mb-3`}>
              <Tabs activeKey={selectedTab}>
                {tabs.map((tab) => {
                  return (
                    <Tab
                      key={tab.eventKey}
                      eventKey={tab.eventKey}
                      title={
                        <Link
                          replace={true}
                          href={{
                            query: { tab: tab.eventKey },
                          }}
                        >
                          {tab.label}
                        </Link>
                      }
                    >
                      {tab.content}
                    </Tab>
                  );
                })}
              </Tabs>
            </div>
            <div className={`${styles.tabs__container} d-block d-lg-none`}>
              <Dropdown className="d-flex justify-content-center my-4">
                <Dropdown.Toggle
                  variant="primary"
                  id="dropdown-toggle"
                  className="w-100 d-flex justify-content-between align-items-center px-3"
                >
                  {selectedTab.charAt(0).toUpperCase() + selectedTab.slice(1)}
                  <span
                    aria-hidden="true"
                    className="bi bi-chevron-down ps-2"
                  ></span>
                </Dropdown.Toggle>

                <Dropdown.Menu className="w-100 text-center">
                  {tabs.map((tab) => {
                    return (
                      <Dropdown.Item
                        key={tab.eventKey}
                        className={
                          selectedTab === tab.eventKey
                            ? `${styles.active__link}`
                            : "bg-body"
                        }
                      >
                        <Link
                          replace={true}
                          href={`?tab=${tab.eventKey}`}
                          className={
                            selectedTab === tab.eventKey
                              ? "text-light"
                              : "text-dark"
                          }
                        >
                          {tab.label}
                        </Link>
                      </Dropdown.Item>
                    );
                  })}
                </Dropdown.Menu>
              </Dropdown>
              {tabs.map((tab) => {
                return (
                  <div
                    className={` ${
                      tab.eventKey === selectedTab ? "d-block" : "d-none"
                    }`}
                    key={tab.eventKey}
                  >
                    {tab.content}
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </AccessWrapper>
      <div className="d-block d-lg-none p-4 bg-body shadow border-top d-flex align-items-center justify-content-center sticky-bottom">
        <Button
          variant="outline-primary"
          onClick={() => router.push("/organizations")}
        >
          <i className="bi bi-chevron-left pe-2"></i>

          <span>All Organizations</span>
        </Button>
      </div>
    </>
  );
};

export default Page;
