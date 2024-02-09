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
import ContractInfoMobile from "../_components/ContractInfoMobile";
import ConActivityLog from "@/components/Activity/ConActivityLog";

const Page = ({
  params,
  searchParams,
}: {
  params: { contractId: string; name: string };
  searchParams: { [key: string]: string };
}) => {
  const { contractId } = params;
  const { data: contractData } = useGetConDetailsQuery(contractId);
  const selectedTab = searchParams.tab ? searchParams.tab : (contractData?.data?.contractType?.id === 1 ? "documents" : "exchange-balance");
  const { data: balanceList } = useGetExchangeBalanceQuery(contractId);
  console.log(balanceList,'balanceList')
  let tabBalance = {
    incomingBal: balanceList?.data?.incomingStudent,
    outgoingBal: balanceList?.data?.outgoingStudent,
  };
  let totalBalance:any = {
    totalIncoming : balanceList?.data?.incomingBalance,
    totalOutgoing : balanceList?.data?.outgoingBalance
  }
  const inComingPer = totalBalance?.totalIncoming > 0 ? 
                      Math.round(tabBalance?.incomingBal * 100 / (totalBalance?.totalIncoming)) : Math.round(tabBalance?.incomingBal * 100)
  const outGoingPer = totalBalance?.totalOutgoing > 0 ?
                      Math.round(tabBalance?.outgoingBal * 100 / (totalBalance?.totalOutgoing)) : Math.round(tabBalance?.outgoingBal * 100)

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
      content: <ConActivityLog contractId={contractId} />,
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

  const renderIncomingColors = () => {
    let activeColor;
    if(totalBalance?.totalIncoming === 0 && tabBalance?.incomingBal > 0){
      return 'activePurple'
    }else if( totalBalance?.totalIncoming === 0 && tabBalance?.incomingBal === 0){
      return 'activeGrey'
    }
    else{
      if (inComingPer <= 40) {
        return 'activeGrey'
      } else if (inComingPer >= 41 && inComingPer <= 99) {
        return 'warningLight'
      } else if (inComingPer == 100) {
        return 'activeGreen'
      } else if (inComingPer > 100) {
        return 'activePurple'
      }
    }
    return activeColor;
  };

  const renderOutgoingColors = () => {
    let activeColor;
    if(totalBalance?.totalOutgoing === 0 && tabBalance?.outgoingBal > 0){
      return 'activePurple'
    }else if( totalBalance?.totalOutgoing === 0 && tabBalance?.outgoingBal === 0){
      return 'activeGrey'
    }else{
      if (outGoingPer <= 40) {
        return 'activeGrey'
      } else if (outGoingPer >= 41 && outGoingPer <= 99) {
        return 'warningLight'
      } else if (outGoingPer == 100) {
        return 'activeGreen'
      } else if (outGoingPer > 100) {
        return 'activePurple'
      }
    }
    return activeColor;
  };

  const renderBalanceCount = () => {
    let incomingColor = renderIncomingColors();
    let outgoingColor = renderOutgoingColors()
    return (
      balanceList?.data && contractData?.data?.enableTrackBalance ?
        <div className="d-xl-flex d-lg-flex d-sm-flex">
          <div className={`mx-2 ${styles.incomingBalance} ${incomingColor}`}>
            <h6 className="mb-0">
              Incoming Balance
              <p className="mb-3 mt-2">{`${tabBalance?.incomingBal} of ${totalBalance?.totalIncoming}`}</p>
            </h6>
            <div
              className={`d-xl-flex d-lg-flex d-sm-flex justify-content-between align-items-center`}
            >
              <ProgressBar
                now={inComingPer}
                label={`${inComingPer}%`}
                style={{width:'100%'}}
              />
            </div>
          </div>
          <div className={`mx-2 ${styles.outgoingBalance} ${outgoingColor}`}>
            <h6 className="mb-0">
              Outgoing Balance
              <p className="mb-3 mt-2">{`${tabBalance?.outgoingBal} of ${totalBalance?.totalOutgoing}`}</p>
            </h6>
            <div
              className={`d-xl-flex d-lg-flex d-sm-flex justify-content-between align-items-center`}
            >
              <ProgressBar
                now={outGoingPer}
                label={`${outGoingPer}%`}
                style={{width:'100%'}}
              />
            </div>
          </div>
        </div>
        :''
    );
  };

  return (
    <>
      <Header />
      <main className="d-flex">
        <ContractSidebar contractId={contractId} />
        <div className="container-fluid px-4 w-100 bg-light">
          <ContractInfoMobile contractId={contractId} />
          <div className="mt-2 d-xl-flex d-lg-flex d-sm-flex justify-content-between">
            <div>
              <Breadcrumb className="pt-3 d-none d-sm-block">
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

          <div className={`${styles.tabs__container} d-block d-lg-none`}>
            <Dropdown className="d-flex justify-content-center my-4">
              <Dropdown.Toggle
                variant="primary"
                id="dropdown-toggle"
                className="w-100 d-flex justify-content-between align-items-center px-3"
              >
                {selectedTab?.charAt(0).toUpperCase() + selectedTab?.slice(1)}
                <i className="bi bi-chevron-down ps-2"></i>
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
    </>
  );
};

export default Page;
