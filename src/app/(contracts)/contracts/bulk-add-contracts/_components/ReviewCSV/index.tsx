import { nunito, open_sans } from "@/app/fonts";
import styles from "./styles.module.css";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";
import LeftInfoSidebar from "@/svg/leftInfoSidebar";
import Info from "@/svg/info";
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import customTooltip from "./customTooltip";

const ReviewCSV = (conList:any) => {
  const gridRef = useRef<AgGridReact>(null);
  const [rowData, setRowData] = useState([{}]);
   const localStorageKey="CONTRACT-REVIEW-CSV"
  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      sortable: true,
      minWidth: 200,
      autoHeight: true,
      resizable: true,
      cellStyle: { textAlign: "center" },
      tooltipComponent: customTooltip,
    }),
    []
  );

  const _mapOrgs = (data: any) => {
    let conName = data?.contractRequest?.contractName;
    let contractType = data?.contractRequest?.contractType;
    let assignedTo = data?.contractRequest?.assignedTo;
    let effectiveDate = data?.contractRequest?.contractEffectiveDate;
    let expiryDate = data?.contractRequest?.contractExpiryDate;
    let enableBalanceTrack = data?.contractRequest?.enableBalanceTracking ? 'true' : 'false';
    let incomingBalance = data?.contractRequest?.incomingBalance;
    let outgoingBalance = data?.contractRequest?.outgoingBalance;
    let trackBy = data?.contractRequest?.trackBy;
    let totalValue = data?.contractRequest?.totalValue;
    let associatedPartnerOrg = data?.contractRequest?.associatedPartnerOrganization;
    let contractPrimaryContact = data?.contractRequest?.contractPrimaryContact;
    let checkValid = data?.valid
    let errors = data?.validationErrors;
    let contract = {
      conName,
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
      checkValid,
      errors
    };

    return contract;
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "conName",
      headerName: "Contract Name",
      cellStyle: { textAlign: "left" },
      tooltipField: 'conName',
      tooltipComponentParams: { color: '#FFF'},
      filter: 'agMultiColumnFilter',
    },
    { field: "contractType", headerName: "Contract Type",tooltipField: 'contractType',filter: 'agMultiColumnFilter' },
    { field: "assignedTo", headerName: "Assigned To",tooltipField: 'assignedTo',filter: 'agMultiColumnFilter' },
    { field: "effectiveDate", headerName: "Effective Date",tooltipField: 'effectiveDate',filter: 'agMultiColumnFilter' },
    { field: "expiryDate", headerName: "Expiry Date",tooltipField: 'expiryDate',filter: 'agMultiColumnFilter' },
    { field: "enableBalanceTrack", headerName: "Enable Balance Tracking",tooltipField: 'enableBalanceTrack',filter: 'agMultiColumnFilter' },
    { field: "incomingBalance", headerName: "Incoming Balance",tooltipField: 'incomingBalance',filter: 'agMultiColumnFilter' },
    { field: "outgoingBalance", headerName: "Outgoing Balance",tooltipField: 'outgoingBalance',filter: 'agMultiColumnFilter' },
    { field: "trackBy", headerName: "Track By",tooltipField: 'trackBy',filter: 'agMultiColumnFilter' },
    { field: "totalValue", headerName: "Total Value",tooltipField: 'totalValue',filter: 'agMultiColumnFilter' },
    { field: "associatedPartnerOrg", headerName: "Associated Partner Organization",tooltipField: 'associatedPartnerOrg',filter: 'agMultiColumnFilter' },
    { field: "contractPrimaryContact", headerName: "Contract Primary Contact",tooltipField: 'contractPrimaryContact',filter: 'agMultiColumnFilter' },
  ]);

  const onColumnMoved = useCallback(() => {
    const columnState = gridRef.current?.api?.getColumnState();
    const filterState = gridRef.current?.api?.getFilterModel();

    const combinedState = {
        columnState,
        filterState,
    };

    localStorage.setItem(localStorageKey, JSON.stringify(combinedState));
  }, []);

  const onGridReady = useCallback((params: any) => {
    const savedState = localStorage.getItem(localStorageKey);
    if (savedState) {
      const { columnState, filterState } = JSON.parse(savedState);

      // Apply column state
      if (columnState) {
          params.api.applyColumnState({
              state: columnState,
              applyOrder: true, // Ensures column sequence is applied
          });
      }

      // Apply filter state
      if (filterState) {
          params.api.setFilterModel(filterState);
      }
  }
  }, []);

  const onFilterChanged = () => {
    onColumnMoved();
    gridRef?.current?.api?.refreshCells();
  };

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
      return {  background: '#FFEFD4' };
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
          defaultColDef={defaultColDef}
          animateRows={true}
          getRowStyle={getRowStyle}
          tooltipShowDelay={0}
          tooltipHideDelay={4000}
          onGridReady={onGridReady}
          onSortChanged={onColumnMoved}
          onColumnVisible={onColumnMoved}
          onColumnPinned={onColumnMoved}
          onColumnResized={onColumnMoved}
          onColumnMoved={onColumnMoved}
          onColumnRowGroupChanged={onColumnMoved}
          onColumnValueChanged={onColumnMoved}
          onColumnPivotChanged={onColumnMoved}
          onColumnPivotModeChanged={onColumnMoved}
          onFilterChanged={onFilterChanged}
        />
        <div className={`my-3 d-flex align-items-center ${styles.BottomSection}`}>
          <LeftInfoSidebar width="24" height="64" />
          <Info width="45" height="45" />
          <div className={`py-2 px-2`}>
            <span className={`${open_sans.className} ${styles.span1}`}>Unmatched fields detected</span>
            <p className={`mb-0 ${styles.p}`}>We are failed to upload the current template as it has error. Please hover on records to see the errors and re-upload the template.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCSV;
