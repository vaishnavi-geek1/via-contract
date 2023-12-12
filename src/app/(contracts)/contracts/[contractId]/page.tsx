"use client";

import { Breadcrumb, Dropdown, ProgressBar, Tab, Tabs } from "react-bootstrap";
import styles from "./styles.module.css";
import { nunito } from "@/app/fonts";
import Link from "next/link";
import ContractSidebar from "../_components/ContractSidebar";
import ExchangeBalance from "@/components/ExchangeBalance";
import ContractNotesList from "@/components/Notes/ContractNotesList";
import ContractsDetails from "@/components/Contracts/ContractsDetails";
import {
  useGetConDetailsQuery,
  useGetExchangeBalanceQuery,
} from "@/store/features/api/apiSlice";
import ContractDocumentList from "@/components/Documents/ContractDocumentList";
import Header from "@/components/Header";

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
  let exchangeTabBalance = {
    incomingBalance: exchangeBalance?.data?.incomingBalance,
    outgoingBalance: exchangeBalance?.data?.outgoingBalance,
  };
  let studentBalance = {
    incomingBalance: exchangeBalance?.data?.incomingStudent,
    outgoingBalance: exchangeBalance?.data?.outgoingStudent,
  };
  console.log(exchangeTabBalance, "exchangeTabBalance");
  console.log(studentBalance, "studentBalance");
  let progressBar =
    selectedTab === "exchange-balance" ? exchangeTabBalance : studentBalance;
  console.log(progressBar, "progressBar");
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

  const renderColors = () => {
    let inComingColor;
    if (progressBar?.incomingBalance <= 40) {
      inComingColor = "#BBB";
    } else if (progressBar?.incomingBalance >= 41) {
      inComingColor = "yellow";
    } else if (progressBar?.incomingBalance == 100) {
      inComingColor = "green";
    } else if (progressBar?.incomingBalance > 100) {
      inComingColor = "purple";
    }
    return inComingColor;
  };

  const renderBalanceCount = () => {
    let activeColor = renderColors();
    return (
      <div className="d-xl-flex d-lg-flex d-sm-flex">
        <div className={`mx-2 ${styles.incomingBalance}`}>
          <h6 className="mb-0">
            Incoming Balance
            <p className="mb-3 mt-2">{progressBar?.incomingBalance}</p>
          </h6>
          <div
            className={`d-xl-flex d-lg-flex d-sm-flex justify-content-between align-items-center ${styles.progress}`}
          >
            <ProgressBar
              now={progressBar?.incomingBalance}
              label={`${progressBar?.incomingBalance}%`}
            />
          </div>
        </div>
        <div className={`mx-2 ${styles.outgoingBalance}`}>
          <h6 className="mb-0">
            Outgoing Balance
            <p className="mb-3 mt-2">{progressBar?.outgoingBalance}</p>
          </h6>
          <div
            className={`d-xl-flex d-lg-flex d-sm-flex justify-content-between align-items-center ${styles.progress} ${styles.outgoing}`}
          >
            <ProgressBar
              now={progressBar?.outgoingBalance}
              label={`${progressBar?.outgoingBalance}%`}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <Header />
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
            {contractData?.data?.contractType?.id !== 1 && renderBalanceCount()}
          </div>

          <div className={`${styles.tabs__container} d-none d-lg-block`}>
            <Tabs activeKey={selectedTab} className="my-3">
              {tabs.map((tab) => {
                return (
                  (contractData?.data?.contractType?.id !== 1 ||
                    tab?.eventKey !== "exchange-balance") && (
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
                  )
                );
              })}
            </Tabs>
          </div>

          <div className={`${styles.tabs__container} d-block d-lg-none h-100`}>
            <Dropdown className="d-flex justify-content-center my-4">
              <Dropdown.Toggle
                variant="primary"
                id="dropdown-toggle"
                className="w-75 d-flex justify-content-between align-items-center px-3"
              >
                {selectedTab?.charAt(0).toUpperCase() + selectedTab?.slice(1)}
                <i className="bi bi-chevron-down ps-2"></i>
              </Dropdown.Toggle>

              <Dropdown.Menu className="w-75 text-center">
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
    </>
  );
};

export default Page;
