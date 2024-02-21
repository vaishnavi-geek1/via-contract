import { nunito, open_sans } from "@/app/fonts";
import styles from "./styles.module.css";
import React, { useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";
import LeftInfoSidebar from "@/svg/leftInfoSidebar";
import Info from "@/svg/info";
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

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
    let conName = data?.contractRequest?.contractName;
    let partnerOrg =
      data?.contractRequest?.partnerOrganizationDetails?.partnerOrgName;
    let contractType = data?.contractRequest?.contractType;
    let assignedTo = data?.contractRequest?.assignedTo;
    let effectiveDate = data?.contractRequest?.effectiveDate;
    let expiryDate = data?.contractRequest?.contractExpiryDate;
    let enableBalanceTrack = data?.contractRequest?.enableBalanceTracking;
    let incomingBalance = data?.contractRequest?.incomingBalance;
    let outgoingBalance = data?.contractRequest?.outgoingBalance;
    let trackBy = data?.contractRequest?.trackBy;
    let totalValue = data?.contractRequest?.totalValue;
    let associatedPartnerOrg = data?.contractRequest?.associatedPartnerOrganization;
    let contractPrimaryContact = data?.contractRequest?.contractPrimaryContact;
    let checkValid = data?.valid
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
      contractPrimaryContact,
      checkValid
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
        conList?.conList.map((data: any) => _mapOrgs(data))
      );
    }
  }, [conList?.conList]);

  // set background colour on even rows again, this looks bad, should be using CSS classes
  const getRowStyle = (params:any) => {
    if (!params?.data?.checkValid) {
      return {  background: '#FFEFD4','data-tooltip': 'Your tooltip message here' };
    }
  };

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
          getRowStyle={getRowStyle}
          tooltipShowDelay={0}
          tooltipHideDelay={4000}
        />
        {/* <div className={`my-1 d-flex align-items-center ${styles.BottomSection} ${styles.BottomSections}`}>
          <LeftInfoSidebar width="24" height="64" />
          <Info width="45" height="45" />
          <div className={`py-2 px-2`}>
            <span className={`${open_sans.className} ${styles.span1}`}>Unmatched fields detected</span>
            <p className={`mb-0 ${styles.p}`}>Please review to ensure all neccessary columns or rows are matched correctly.</p>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default ReviewCSV;
