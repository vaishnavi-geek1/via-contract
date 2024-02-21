import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import React, { useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";

const ReviewCSV = (conList:any) => {
  const gridRef = useRef<AgGridReact>(null);
  const [rowData, setRowData] = useState([{}]);
  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      sortable: true,
      minWidth: 100,
      resizable: true,
      cellStyle: { textAlign: "center" },
    }),
    []
  );

  const _mapOrgs = (data: any) => {
    let conName = data?.contractName;
    let partnerOrg =
      data?.partnerOrganizationDetails?.partnerOrgName;
    let contractType = data?.contractType;
    let assignedTo = data?.assignedTo;
    let effectiveDate = data?.effectiveDate;
    let expiryDate = data?.contractExpiryDate;
    let enableBalanceTrack = data?.enableBalanceTracking;
    let incomingBalance = data?.incomingBalance;
    let outgoingBalance = data?.outgoingBalance;
    let trackBy = data?.trackBy;
    let totalValue = data?.totalValue;
    let associatedPartnerOrg = data?.associatedPartnerOrganization;
    let contractPrimaryContact = data?.contractPrimaryContact;
    let contract = {
      conName,
      partnerOrg,
      contractType,
      assignedTo,
      effectiveDate,
      expiryDate,
      enableBalanceTrack,
      incomingBalance,
      outgoingBalance,
      trackBy,
      totalValue,
      associatedPartnerOrg,
      contractPrimaryContact
    };

    return contract;
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "conName",
      headerName: "Contract Name",
      cellStyle: { textAlign: "left" },
    },
    { field: "partnerOrg", headerName: "Partner Organization" },
    { field: "contractType", headerName: "Contract Type" },
    { field: "assignedTo", headerName: "Assigned To" },
    { field: "effectiveDate", headerName: "Effective Date" },
    { field: "expiryDate", headerName: "Expiry Date" },
    { field: "enableBalanceTrack", headerName: "Enable Balance Tracking" },
    { field: "incomingBalance", headerName: "Incoming Balance" },
    { field: "outgoingBalance", headerName: "Outgoing Balance" },
    { field: "trackBy", headerName: "Track By" },
    { field: "totalValue", headerName: "Total Value" },
    { field: "associatedPartnerOrg", headerName: "Associated Partner Organization" },
    { field: "contractPrimaryContact", headerName: "Contract Primary Contact" },
  ]);

  useMemo(() => {
    if (conList?.conList) {
      setRowData(
        conList?.conList.map((data: any) => _mapOrgs(data?.contractRequest))
      );
    }
  }, [conList?.conList]);

  return (
    <div className={`${styles.contractTable} d-flex flex-column`}>
      <h6 className={`${nunito.className} ${styles.title}`}>
        Review Contract CSV Import
      </h6>
      <span className={styles.subtitle}>
        Review your CSV Field Mappings and select Import to create contracts.
      </span>
      <div className="mt-3 ag-theme-alpine" style={{ height: 388 }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          animateRows={true}
          defaultColDef={defaultColDef}
        />
      </div>
    </div>
  );
};

export default ReviewCSV;
