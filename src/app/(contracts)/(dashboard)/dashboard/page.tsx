"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { Breadcrumb, Col, Row } from "react-bootstrap";
import Sidebar from "@/components/Sidebar";
import "ag-grid-enterprise";
import ExpiringContracts from "../_components/ExpiringContracts";
import BalanceTracker from "../_components/BalanceTracker";
import ActiveContracts from "../_components/ActiveContracts";
import RecentContracts from "../_components/RecentContracts";
import RecentOrgs from "../_components/RecentOrgs";
import Header from "@/components/Header";
import {
  useGetContractsOrgsCountQuery,
  useGetUserDetailsQuery,
} from "@/store/features/api/apiSlice";
import AccessWrapper from "@/components/AccessWrapper";
import { redirect } from "next/navigation";

const Page = () => {
  const { data: totalCount } = useGetContractsOrgsCountQuery({});
  const { data: user } = useGetUserDetailsQuery(null);

  if (user?.data?.userRole?.id === 3) {
    redirect("/restrict-access");
  }
  return (
    <>
      <title>Dashboard</title>
      <Header />
      <main className="d-flex">
        <Sidebar />
        <AccessWrapper pageName="dashboard" featureName="Dashboard">
          <div className="container-fluid px-4 w-100 bg-light">
            <Breadcrumb className="pt-3">
              <Breadcrumb.Item active>Home</Breadcrumb.Item>
              <Breadcrumb.Item active>Dashboard</Breadcrumb.Item>
            </Breadcrumb>
            <div>
              <h1 className={`${nunito.className} page-title`}>Dashboard</h1>
              {totalCount && (
                <span>
                  {totalCount?.data.totalContractsCount} Total Active Contracts
                  with {totalCount?.data.totalOrganizationsCount} Partner
                  Organizations
                </span>
              )}
            </div>
            <div>
              <Row>
                <Col md={6}>
                  <ExpiringContracts />
                </Col>
                <Col md={5}>
                  <BalanceTracker />
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <ActiveContracts />
                </Col>
                <Col md={5}>
                  <RecentContracts />
                </Col>
              </Row>
              <Row>
                <Col>
                  <RecentOrgs />
                </Col>
              </Row>
            </div>
          </div>
        </AccessWrapper>
      </main>
    </>
  );
};

export default Page;
