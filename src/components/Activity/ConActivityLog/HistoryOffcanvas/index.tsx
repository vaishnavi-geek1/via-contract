import React, { useEffect, useMemo, useState } from "react";
import { Card, Offcanvas } from "react-bootstrap";
import styles from "./styles.module.css";
import { nunito } from "@/app/fonts";
import { getFieldHistory } from "@/lib/utils/getFieldHistory";
import { useGetDocumentLogDetailQuery } from "@/store/features/api/activity-logs/documentsLogsSlice";

type PropType = {
  itemName: string;
  show: boolean;
  handleClose: () => void;
  url: any;
};

const HistoryOffcanvas = ({ itemName, show, url, handleClose }: PropType) => {
  const [arrayOfObjects, setArrayOfObjects] = useState([{}]);

  const {
    data: history,
    isLoading,
    isFetching,
  } = useGetDocumentLogDetailQuery(url) as any;

  const _mapHistory = (data: any) => {
    let createDate = `${data?.createDate} @${data?.createTime}`;
    let guid = data?.fieldCurrentState?.guid;
    let name = data?.fieldCurrentState?.name;
    let changedBy = `${data?.userDetails?.email} (${data?.userDetails?.firstName} ${data?.userDetails?.lastName})`;
    let effectiveDate = data?.fieldCurrentState?.effectiveDate;
    let expiryDate = data?.fieldCurrentState?.expiryDate;
    let contractType = data?.fieldCurrentState?.contractType;
    let formattedEffectiveDate = effectiveDate
      ? effectiveDate.split(",")[0]
      : null;
    let formattedExpiryDate = expiryDate ? expiryDate.split(",")[0] : null;
    let totalValue = data?.fieldCurrentState?.totalValue;
    let trackBalances = data?.fieldCurrentState?.trackBalance;
    let trackBy = data?.fieldCurrentState?.trackBy;
    let isStudent;
    let balanceType = data?.fieldCurrentState?.balanceType;
    let balanceValue = data?.fieldCurrentState?.balanceValue;
    let firstName = data?.fieldCurrentState?.studentInfo?.firstName;
    let lastName = data?.fieldCurrentState?.studentInfo?.lastName;
    let email = data?.fieldCurrentState?.studentInfo?.email;
    let studentId = data?.fieldCurrentState?.studentInfo?.studentId;
    let primaryMajor = data?.fieldCurrentState?.studentInfo?.primaryMajor;
    let primaryMinor = data?.fieldCurrentState?.studentInfo?.primaryMinor;
    let gpa = data?.fieldCurrentState?.studentInfo?.gpa;
    let homeCampus = data?.fieldCurrentState?.studentInfo?.homeCampus;
    let message = data?.fieldCurrentState?.message;
    let noteContent = data?.fieldCurrentState?.content;
    let DocName = data?.fieldCurrentState?.name;
    let incomingBalance = data?.fieldCurrentState?.balance?.incomingBalance;
    let outgoingBalance = data?.fieldCurrentState?.balance?.outgoingBalance;

    if (data && data.fieldCurrentState && data.fieldCurrentState.studentInfo) {
      isStudent = true;
    } else {
      isStudent = false;
    }

    let historyObj = {
      createDate,
      guid,
      name,
      changedBy,
      effectiveDate,
      expiryDate,
      contractType,
      totalValue,
      trackBalances,
      trackBy,
      isStudent,
      balanceType,
      balanceValue,
      firstName,
      lastName,
      email,
      primaryMajor,
      primaryMinor,
      gpa,
      homeCampus,
      studentId,
      message,
      noteContent,
      DocName,
      formattedEffectiveDate,
      formattedExpiryDate,
      incomingBalance,
      outgoingBalance,
    };

    return historyObj;
  };

  useMemo(() => {
    if (history) {
      setArrayOfObjects(history?.map((data: any) => _mapHistory(data)));
    }
  }, [history]);

  const modifiedArray = getFieldHistory(arrayOfObjects);

  return (
    <>
      <Offcanvas
        placement="end"
        show={show}
        onHide={handleClose}
        backdrop={false}
        style={{ width: "580px" }}
      >
        <Offcanvas.Header className="border-bottom" closeButton>
          <Offcanvas.Title>History</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="mb-3">
            <span className={`${nunito.className} fw-bold`}>{itemName}</span>
          </div>
          {isLoading || isFetching ? (
            <div className="d-flex align-items-center justify-content-center vh-75">
              Loading...
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {modifiedArray?.map((item: any) => {
                return (
                  <Card key={item.guid}>
                    {/* <div
                    key={item.guid}
                    className={`${styles.history__container} border rounded px-3 py-2 mb-3`}
                  > */}
                    <Card.Header>
                      <div className="d-flex gap-3">
                        <span className={`${nunito.className} ${styles.title}`}>
                          Changes made on:{" "}
                        </span>
                        {item?.createDate?.value}
                      </div>
                      <div className="d-flex gap-3">
                        <span className={`${nunito.className} ${styles.title}`}>
                          Changes made by:{" "}
                        </span>
                        {item?.changedBy?.value}
                      </div>
                    </Card.Header>
                    <Card.Body>
                      {item?.message?.value !== "A Note added ." &&
                        item?.message?.value !== "Document uploaded." &&
                        item?.message?.value !==
                          "A note is updated for a contract." && (
                          <>
                            {!item?.isStudent?.value && (
                              <>
                                <div className="d-flex mb-1">
                                  <span
                                    className={`${nunito.className} ${styles.title}`}
                                  >
                                    Contract Name:
                                  </span>
                                  <div
                                    className={`px-2 rounded ${
                                      item?.name?.changed
                                        ? "bg-history ms-1"
                                        : ""
                                    }`}
                                  >
                                    {item?.name?.value}
                                  </div>
                                </div>
                                <div className="d-flex mb-1">
                                  <span
                                    className={`${nunito.className} ${styles.title}`}
                                  >
                                    Contract Type:
                                  </span>
                                  <div
                                    className={`px-2 rounded ${
                                      item?.contractType?.changed
                                        ? "bg-history ms-1"
                                        : ""
                                    }`}
                                  >
                                    {item?.contractType?.value}
                                  </div>
                                </div>
                                <div className="d-flex mb-1">
                                  <span
                                    className={`${nunito.className} ${styles.title}`}
                                  >
                                    Effective Date:
                                  </span>
                                  <div
                                    className={`px-2 rounded ${
                                      item?.formattedEffectiveDate?.changed
                                        ? "bg-history ms-1"
                                        : ""
                                    }`}
                                  >
                                    {item?.effectiveDate?.value}
                                  </div>
                                </div>
                                <div className="d-flex mb-1">
                                  <span
                                    className={`${nunito.className} ${styles.title}`}
                                  >
                                    Expiry Date:
                                  </span>
                                  <div
                                    className={`px-2 rounded ${
                                      item?.formattedExpiryDate?.changed
                                        ? "bg-history ms-1"
                                        : ""
                                    }`}
                                  >
                                    {item?.expiryDate?.value}
                                  </div>
                                </div>
                                <div className="d-flex mb-1">
                                  <span
                                    className={`${nunito.className} ${styles.title}`}
                                  >
                                    Total Value:
                                  </span>
                                  <div
                                    className={`px-2 rounded ${
                                      item?.totalValue?.changed
                                        ? "bg-history ms-1"
                                        : ""
                                    }`}
                                  >
                                    {item?.totalValue?.value}
                                  </div>
                                </div>
                                <div className="d-flex">
                                  <span
                                    className={`${nunito.className} ${styles.title}`}
                                  >
                                    Track Balances:
                                  </span>
                                  <div
                                    className={`px-2 rounded ${
                                      item?.trackBalances?.changed
                                        ? "bg-history ms-1"
                                        : ""
                                    }`}
                                  >
                                    {item?.trackBalances?.value
                                      ? "TRUE"
                                      : "FALSE"}
                                  </div>
                                </div>
                                {item?.trackBalances?.value === true && (
                                  <>
                                    <div className="d-flex">
                                      <span
                                        className={`${nunito.className} ${styles.title}`}
                                      >
                                        Incoming Balance:
                                      </span>
                                      <div
                                        className={`px-2 rounded ${
                                          item?.incomingBalance?.changed
                                            ? "bg-history ms-1"
                                            : ""
                                        }`}
                                      >
                                        {item?.incomingBalance?.value}
                                      </div>
                                    </div>{" "}
                                    <div className="d-flex">
                                      <span
                                        className={`${nunito.className} ${styles.title}`}
                                      >
                                        Outgoing Balance:
                                      </span>
                                      <div
                                        className={`px-2 rounded ${
                                          item?.outgoingBalance?.changed
                                            ? "bg-history ms-1"
                                            : ""
                                        }`}
                                      >
                                        {item?.outgoingBalance?.value}
                                      </div>
                                    </div>
                                  </>
                                )}
                                <div className="d-flex">
                                  <span
                                    className={`${nunito.className} ${styles.title}`}
                                  >
                                    Track By:
                                  </span>
                                  <div
                                    className={`px-2 rounded ${
                                      item?.trackBy?.changed
                                        ? "bg-history ms-1"
                                        : ""
                                    }`}
                                  >
                                    {item?.trackBy?.value}
                                  </div>
                                </div>
                              </>
                            )}
                            {item?.isStudent?.value && (
                              <>
                                <div className="d-flex mb-1">
                                  <span
                                    className={`${nunito.className} ${styles.title}`}
                                  >
                                    Balance Type:
                                  </span>
                                  <div
                                    className={`px-2 rounded ${
                                      item?.balanceType?.changed
                                        ? "bg-history ms-1"
                                        : ""
                                    }`}
                                  >
                                    {item?.balanceType?.value}
                                  </div>
                                </div>
                                <div className="d-flex mb-1">
                                  <span
                                    className={`${nunito.className} ${styles.title}`}
                                  >
                                    Balance Value:
                                  </span>
                                  <div
                                    className={`px-2 rounded ${
                                      item?.balanceValue?.changed
                                        ? "bg-history ms-1"
                                        : ""
                                    }`}
                                  >
                                    {item?.balanceValue?.value}
                                  </div>
                                </div>
                                <div
                                  className={`${nunito.className} ${styles.title}`}
                                >
                                  Student Information:
                                </div>
                                <div className="ps-3">
                                  <div className="d-flex mb-1">
                                    <span
                                      className={`${nunito.className} ${styles.title}`}
                                    >
                                      First Name:
                                    </span>
                                    <div
                                      className={`px-2 rounded ${
                                        item?.firstName?.changed
                                          ? "bg-history ms-1"
                                          : ""
                                      }`}
                                    >
                                      {item?.firstName?.value}
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <span
                                      className={`${nunito.className} ${styles.title}`}
                                    >
                                      Last Name:
                                    </span>
                                    <div
                                      className={`px-2 rounded ${
                                        item?.lastName?.changed
                                          ? "bg-history ms-1"
                                          : ""
                                      }`}
                                    >
                                      {item?.lastName?.value}
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <span
                                      className={`${nunito.className} ${styles.title}`}
                                    >
                                      Email:
                                    </span>
                                    <div
                                      className={`px-2 rounded ${
                                        item?.email?.changed
                                          ? "bg-history ms-1"
                                          : ""
                                      }`}
                                    >
                                      {item?.email?.value}
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <span
                                      className={`${nunito.className} ${styles.title}`}
                                    >
                                      Student ID:
                                    </span>
                                    <div
                                      className={`px-2 rounded ${
                                        item?.studentId?.changed
                                          ? "bg-history ms-1"
                                          : ""
                                      }`}
                                    >
                                      {item?.studentId?.value}
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <span
                                      className={`${nunito.className} ${styles.title}`}
                                    >
                                      Primary Major:
                                    </span>
                                    <div
                                      className={`px-2 rounded ${
                                        item?.primaryMajor?.changed
                                          ? "bg-history ms-1"
                                          : ""
                                      }`}
                                    >
                                      {item?.primaryMajor?.value}
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <span
                                      className={`${nunito.className} ${styles.title}`}
                                    >
                                      Primary Minor:
                                    </span>
                                    <div
                                      className={`px-2 rounded ${
                                        item?.primaryMinor?.changed
                                          ? "bg-history ms-1"
                                          : ""
                                      }`}
                                    >
                                      {item?.primaryMinor?.value}
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <span
                                      className={`${nunito.className} ${styles.title}`}
                                    >
                                      GPA:
                                    </span>
                                    <div
                                      className={`px-2 rounded ${
                                        item?.gpa?.changed
                                          ? "bg-history ms-1"
                                          : ""
                                      }`}
                                    >
                                      {item?.gpa?.value}
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <span
                                      className={`${nunito.className} ${styles.title}`}
                                    >
                                      Home Campus:
                                    </span>
                                    <div
                                      className={`px-2 rounded ${
                                        item?.homeCampus?.changed
                                          ? "bg-history ms-1"
                                          : ""
                                      }`}
                                    >
                                      {item?.homeCampus?.value}
                                    </div>
                                  </div>
                                </div>
                              </>
                            )}
                          </>
                        )}
                      {(item?.message?.value === "A Note added ." ||
                        item?.message?.value ===
                          "A note is updated for a contract.") && (
                        <>
                          <div className="d-flex gap-3">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Action:
                            </span>
                            {item?.message?.value}
                          </div>
                          <div className="d-flex mb-1">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Content:
                            </span>
                            <div
                              className={`px-2 rounded ${
                                item?.noteContent?.changed
                                  ? "bg-history ms-1"
                                  : ""
                              }`}
                            >
                              {item?.noteContent?.value}
                            </div>
                          </div>
                        </>
                      )}
                      {item?.message?.value === "Document uploaded." && (
                        <>
                          <div className="d-flex gap-3">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Action:
                            </span>
                            {item?.message?.value}
                          </div>
                          <div className="d-flex mb-1">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Name:
                            </span>
                            <div
                              className={`px-2 rounded ${
                                item?.noteContent?.changed
                                  ? "bg-history ms-1"
                                  : ""
                              }`}
                            >
                              {item?.DocName?.value}
                            </div>
                          </div>
                        </>
                      )}
                    </Card.Body>
                  </Card>
                );
              })}
            </div>
          )}
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default HistoryOffcanvas;
