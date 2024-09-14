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
    let orgName = data?.fieldCurrentState?.name;
    let firstName = data?.fieldCurrentState?.primaryContactDTO?.firstName;
    let lastName = data?.fieldCurrentState?.primaryContactDTO?.lastName;
    let email = data?.fieldCurrentState?.primaryContactDTO?.email;
    let contactNumber =
      data?.fieldCurrentState?.primaryContactDTO?.contactNumber;
    let jobTitle = data?.fieldCurrentState?.primaryContactDTO?.jobTitle;
    let website = data?.fieldCurrentState?.website;
    let address1 = data?.fieldCurrentState?.addressDTO?.address1;
    let address2 = data?.fieldCurrentState?.addressDTO?.address2;
    let city = data?.fieldCurrentState?.addressDTO?.city;
    let state = data?.fieldCurrentState?.addressDTO?.state;
    let country = data?.fieldCurrentState?.addressDTO?.country;
    let message = data?.fieldCurrentState?.message;
    let noteContent = data?.fieldCurrentState?.content;
    let contactPersonName = data?.fieldCurrentState?.contactPersonName;
    let contactType = data?.fieldCurrentState?.contactType;
    let contactEmail = data?.fieldCurrentState?.email;
    let contact_Number = data?.fieldCurrentState?.contactNumber;
    let job_Title = data?.fieldCurrentState?.jobTitle;
    let department = data?.fieldCurrentState?.department;
    let effectiveDate = data?.fieldCurrentState?.effectiveDate;
    let expiryDate = data?.fieldCurrentState?.expiryDate;
    let contractType = data?.fieldCurrentState?.contractType;
    let totalValue = data?.fieldCurrentState?.totalValue;
    let trackBalances = data?.fieldCurrentState?.trackBalances;

    let historyObj = {
      createDate,
      guid,
      name,
      changedBy,
      firstName,
      lastName,
      email,
      contactNumber,
      jobTitle,
      website,
      address1,
      address2,
      city,
      state,
      country,
      message,
      noteContent,
      contactPersonName,
      contactType,
      contactEmail,
      contact_Number,
      job_Title,
      department,
      effectiveDate,
      expiryDate,
      contractType,
      totalValue,
      trackBalances,
      orgName,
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
                      <div className="d-flex gap-3">
                        <span className={`${nunito.className} ${styles.title}`}>
                          Action:
                        </span>
                        {item?.message?.value}
                      </div>
                      {(item?.message?.value === "Organization created." ||
                        item?.message?.value === "Organization updated.") && (
                        <>
                          <div className="d-flex mb-1">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Partner Organization Name:
                            </span>
                            <div
                              className={`px-2 rounded ${
                                item?.orgName?.changed ? "bg-history ms-1" : ""
                              }`}
                            >
                              {item?.orgName?.value}
                            </div>
                          </div>
                          <div className="d-flex mb-1">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Website:
                            </span>
                            <div
                              className={`px-2 rounded ${
                                item?.website?.changed ? "bg-history ms-1" : ""
                              }`}
                            >
                              {item?.website?.value}
                            </div>
                          </div>
                          <div
                            className={`${nunito.className} ${styles.title} mb-1`}
                          >
                            Primary Contact:
                          </div>
                          <div className="ps-4">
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
                                  item?.email?.changed ? "bg-history ms-1" : ""
                                }`}
                              >
                                {item?.email?.value}
                              </div>
                            </div>
                            <div className="d-flex mb-1">
                              <span
                                className={`${nunito.className} ${styles.title}`}
                              >
                                Contact Number:
                              </span>
                              <div
                                className={`px-2 rounded ${
                                  item?.contactNumber?.changed
                                    ? "bg-history ms-1"
                                    : ""
                                }`}
                              >
                                {item?.contactNumber?.value}
                              </div>
                            </div>
                            <div className="d-flex mb-1">
                              <span
                                className={`${nunito.className} ${styles.title}`}
                              >
                                Job Title:
                              </span>
                              <div
                                className={`px-2 rounded ${
                                  item?.jobTitle?.changed
                                    ? "bg-history ms-1"
                                    : ""
                                }`}
                              >
                                {item?.jobTitle?.value}
                              </div>
                            </div>
                          </div>

                          <div
                            className={`${nunito.className} ${styles.title} mb-1`}
                          >
                            Address:
                          </div>
                          <div className="ps-4">
                            <div className="d-flex mb-1">
                              <span
                                className={`${nunito.className} ${styles.title}`}
                              >
                                Address 1:
                              </span>
                              <div
                                className={`px-2 rounded ${
                                  item?.address1?.changed
                                    ? "bg-history ms-1"
                                    : ""
                                }`}
                              >
                                {item?.address1?.value}
                              </div>
                            </div>

                            <div className="d-flex mb-1">
                              <span
                                className={`${nunito.className} ${styles.title}`}
                              >
                                Address 2:
                              </span>
                              <div
                                className={`px-2 rounded ${
                                  item?.address2?.changed
                                    ? "bg-history ms-1"
                                    : ""
                                }`}
                              >
                                {item?.address2?.value}
                              </div>
                            </div>

                            <div className="d-flex mb-1">
                              <span
                                className={`${nunito.className} ${styles.title}`}
                              >
                                City:
                              </span>
                              <div
                                className={`px-2 rounded ${
                                  item?.city?.changed ? "bg-history ms-1" : ""
                                }`}
                              >
                                {item?.city?.value}
                              </div>
                            </div>

                            <div className="d-flex mb-1">
                              <span
                                className={`${nunito.className} ${styles.title}`}
                              >
                                State:
                              </span>
                              <div
                                className={`px-2 rounded ${
                                  item?.state?.changed ? "bg-history ms-1" : ""
                                }`}
                              >
                                {item?.state?.value}
                              </div>
                            </div>

                            <div className="d-flex mb-1">
                              <span
                                className={`${nunito.className} ${styles.title}`}
                              >
                                Country:
                              </span>
                              <div
                                className={`px-2 rounded ${
                                  item?.country?.changed
                                    ? "bg-history ms-1"
                                    : ""
                                }`}
                              >
                                {item?.country?.value}
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                      {(item?.message?.value ===
                        "Note added for organization." ||
                        item?.message?.value ===
                          "A partner org note is modified.") && (
                        <>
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
                      {(item?.message?.value === "Primary contact added." ||
                        item?.message?.value ===
                          "Primary contact updated.") && (
                        <>
                          <div className="d-flex mb-1">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Contact Person Name:
                            </span>
                            <div
                              className={`px-2 rounded ${
                                item?.contactPersonName?.changed
                                  ? "bg-history ms-1"
                                  : ""
                              }`}
                            >
                              {item?.contactPersonName?.value}
                            </div>
                          </div>
                          <div className="d-flex mb-1">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Contact Type:
                            </span>
                            <div
                              className={`px-2 rounded ${
                                item?.contactType?.changed
                                  ? "bg-history ms-1"
                                  : ""
                              }`}
                            >
                              {item?.contactType?.value}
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
                                item?.contactEmail?.changed
                                  ? "bg-history ms-1"
                                  : ""
                              }`}
                            >
                              {item?.contactEmail?.value}
                            </div>
                          </div>
                          <div className="d-flex mb-1">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Contact Number:
                            </span>
                            <div
                              className={`px-2 rounded ${
                                item?.contact_Number?.changed
                                  ? "bg-history ms-1"
                                  : ""
                              }`}
                            >
                              {item?.contact_Number?.value}
                            </div>
                          </div>
                          <div className="d-flex mb-1">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Job Title:
                            </span>
                            <div
                              className={`px-2 rounded ${
                                item?.job_Title?.changed
                                  ? "bg-history ms-1"
                                  : ""
                              }`}
                            >
                              {item?.job_Title?.value}
                            </div>
                          </div>
                          <div className="d-flex mb-1">
                            <span
                              className={`${nunito.className} ${styles.title}`}
                            >
                              Department:
                            </span>
                            <div
                              className={`px-2 rounded ${
                                item?.department?.changed
                                  ? "bg-history ms-1"
                                  : ""
                              }`}
                            >
                              {item?.department?.value}
                            </div>
                          </div>
                        </>
                      )}
                      {(item?.message?.value === "A contract created." ||
                        item?.message?.value === "A contract updated") && (
                        <>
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
                                item?.effectiveDate?.changed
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
                                item?.expiryDate?.changed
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
                              {item?.trackBalances?.value ? "TRUE" : "FALSE"}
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
