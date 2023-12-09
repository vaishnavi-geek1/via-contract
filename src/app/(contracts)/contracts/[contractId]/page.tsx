"use client";

import { Breadcrumb, Dropdown, ProgressBar, Tab, Tabs } from "react-bootstrap";
import styles from "./styles.module.css";
import { nunito } from "@/app/fonts";
import Link from "next/link";
import ContractSidebar from "../_components/ContractSidebar";
import ExchangeBalance from "@/components/ExchangeBalance";
import ContractNotesList from "@/components/Notes/ContractNotesList";
import ContractsDetails from "@/components/Contracts/ContractsDetails";
import { useGetConDetailsQuery, useGetExchangeBalanceQuery } from "@/store/features/api/apiSlice";
import ContractDocumentList from "@/components/Documents/ContractDocumentList";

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
  const { data: exchangeBalance } = useGetExchangeBalanceQuery(contractId);

  const tabs = [
    { 
      label: "Exchange Balance",
      eventKey: "exchange-balance",
      content: <ExchangeBalance contractId={contractId} />,
    },
    {
      label: "Documents",
      eventKey: "documents",
      content: <ContractDocumentList contractId={contractId} />,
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
      eventKey: "con-details",
      content: <ContractsDetails contractId={contractId} />,
    },
  ];

  return (
    <main className="d-flex">
        <ContractSidebar contractId={contractId} />
        <div className="container-fluid px-4 w-100 bg-light">
            <div className="mt-2 d-xl-flex d-lg-flex d-sm-flex justify-content-between">
              <div>
                <Breadcrumb className="pt-3">
                  <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
                  <Breadcrumb.Item href="/contracts">Contracts</Breadcrumb.Item>
                  <Breadcrumb.Item href="#" active>
                    {contractData?.data?.contractName}
                  </Breadcrumb.Item>
                </Breadcrumb>
                <div className="mt-4 d-xl-flex d-lg-flex d-sm-flex justify-content-start">
                  <h1 className={`${nunito.className} page-title`}>
                    Contract Overview
                  </h1>
                </div>
              </div>
              {contractData?.data?.contractType?.id !== 1 && 
                <div className="d-xl-flex d-lg-flex d-sm-flex">
                  <div className={`mx-2 ${styles.incomingBalance}`}>
                    <h6 className="mb-0">Incoming Balance
                      <p className="mb-3 mt-2">{exchangeBalance?.data?.incomingBalance}</p>
                    </h6>
                    <div className={`d-xl-flex d-lg-flex d-sm-flex justify-content-between align-items-center ${styles.progress}`}>
                      <ProgressBar now={exchangeBalance?.data?.incomingBalance} label={`${exchangeBalance?.data?.incomingBalance}%`} />
                    </div>
                  </div>
                  <div className={`mx-2 ${styles.outgoingBalance}`}>
                    <h6 className="mb-0">
                      Outgoing Balance
                      <p className="mb-3 mt-2">{exchangeBalance?.data?.outgoingBalance}</p>
                    </h6>
                    <div className={`d-xl-flex d-lg-flex d-sm-flex justify-content-between align-items-center ${styles.progress} ${styles.outgoing}`}>
                      <ProgressBar now={exchangeBalance?.data?.outgoingBalance} label={`${exchangeBalance?.data?.outgoingBalance}%`} />
                    </div>
                  </div> 
                </div>
              }
            </div>

            <div className={`${styles.tabs__container} d-none d-lg-block`}>             
              <Tabs activeKey={selectedTab} className="my-3">
                  {tabs.map((tab) => {
                  return (
                      (contractData?.data?.contractType?.id !== 1 || tab?.eventKey !== 'exchange-balance') && 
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
