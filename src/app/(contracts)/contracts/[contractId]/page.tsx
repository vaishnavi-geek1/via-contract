"use client";

import { Breadcrumb, Dropdown, Tab, Tabs } from "react-bootstrap";
import styles from "./styles.module.css";
import { nunito } from "@/app/fonts";
import Link from "next/link";
import ContractSidebar from "../_components/ContractSidebar";
import ExchangeBalance from "@/components/ExchangeBalance";
import ContractNotesList from "@/components/Notes/ContractNotesList";
import ContractsDetails from "@/components/Contracts/ContractsDetails";
import { useGetConDetailsQuery } from "@/store/features/api/apiSlice";

const Page = ({
  params,
  searchParams,
}: {
  params: { contractId: string; name: string };
  searchParams: { [key: string]: string };
}) => {
  const selectedTab = searchParams.tab;
  const { contractId } = params;
  const { data: contractData } = useGetConDetailsQuery(contractId);

  const tabs = [
    {
      label: "Exchange Balance",
      eventKey: "exchange-balance",
      content: <ExchangeBalance contractId={contractId} />,
    },
    {
      label: "Documents",
      eventKey: "documents",
      content: "Tab content for Documents",
    },
    {
      label: "Activity Log",
      eventKey: "activity-log",
      content: "Tab content for Activity Log",
    },
    {
      label: "Notes",
      eventKey: "notes",
      content: <ContractNotesList contractId={contractId} />,
    },
    {
      label: "Contract Details",
      eventKey: "org-details",
      content: <ContractsDetails contractId={contractId} />,
    },
  ];


  return (
    <main className="d-flex">
        <ContractSidebar contractId={contractId} />
        <div className="container-fluid px-4 w-100 bg-light">
            <Breadcrumb className="pt-3">
                <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
                <Breadcrumb.Item href="/contracts">Contracts</Breadcrumb.Item>
                <Breadcrumb.Item href="#" active>
                    {contractData?.data?.contractName}
                </Breadcrumb.Item>
            </Breadcrumb>
            <div className="mt-4">
                <h1 className={`${nunito.className} page-title`}>
                    Contract Overview
                </h1>
            </div>
            <div className={`${styles.tabs__container} d-none d-lg-block`}>             
              <Tabs activeKey={selectedTab} className="my-3">
                  {tabs.map((tab) => {
                  return (
                      <Tab
                      key={tab.eventKey}
                      eventKey={tab.eventKey}
                      title={
                          <Link replace={true} href={`?tab=${tab.eventKey}`}>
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
        </div>
    </main>
  );
};

export default Page;
