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

const ReviewCSV = (studentListing:any) => {
  const gridRef = useRef<AgGridReact>(null);
  const [rowData, setRowData] = useState([{}]);
  const localStorageKey="STUDENT-REVIEW-CSV"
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
    let studentName = data?.studentRequest?.firstName +' '+data?.studentRequest?.lastName;
    let studentId = data?.studentRequest?.studentId;
    let contractId = data?.studentRequest?.contractId;
    let primaryMajor = data?.studentRequest?.primaryMajor;
    let primaryMinor = data?.studentRequest?.primaryMinor;
    let gpa = data?.studentRequest?.gpa;
    let homeCampus = data?.studentRequest?.homeCampus;
    let email = data?.studentRequest?.email;
    let balanceType = data?.studentRequest?.balanceType;
    let balanceValue = data?.studentRequest?.balanceValue;
    let checkValid = data?.valid
    let errors = data?.validationErrors;
    let student = {
      studentName,
      studentId,
      contractId,
      primaryMajor,
      primaryMinor,
      gpa,
      homeCampus,
      email,
      balanceType,
      balanceValue,
      checkValid,
      errors
    };

    return student;
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "studentName",
      headerName: "Student Name",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'studentName',
      filter: 'agMultiColumnFilter',
    },
    { 
      field: "studentId", 
      headerName: "Student ID",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'studentId',
      filter: 'agMultiColumnFilter',
    },
    { 
      field: "contractId", 
      headerName: "Contract ID",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'contractId',
      filter: 'agMultiColumnFilter',
    },
    { 
      field: "primaryMajor", 
      headerName: "Primary Major",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'primaryMajor',
      filter: 'agMultiColumnFilter',
    },
    { 
      field: "primaryMinor", 
      headerName: "Primary Minor",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'primaryMinor',
      filter: 'agMultiColumnFilter',
    },
    { 
      field: "gpa", 
      headerName: "GPA",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'gpa',
      filter: 'agMultiColumnFilter',
    },
    { 
      field: "homeCampus", 
      headerName: "Home Campus",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'homeCampus',
      filter: 'agMultiColumnFilter',
    },
    { field: "email", headerName: "Email",cellStyle: { textAlign: "start" },tooltipField: 'email', headerClass: "contractHead",filter: 'agMultiColumnFilter'},
    { field: "balanceType", headerName: "Balance Type" ,cellStyle: { textAlign: "start"},tooltipField: 'balanceType', headerClass: "contractHead",filter: 'agMultiColumnFilter'},
    { field: "balanceValue", headerName: "Balance Value" ,cellStyle: { textAlign: "start"},tooltipField: 'balanceValue', headerClass: "contractHead",filter: 'agMultiColumnFilter'},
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
    if (studentListing?.studentListing) {
      setRowData(
        studentListing?.studentListing.map((data: any) => _mapOrgs(data))
      );
    }
  }, [studentListing?.studentListing]);

  // set background colour on even rows again, this looks bad, should be using CSS classes
  const getRowStyle = (params:any) => {
    if (!params?.data?.checkValid) {
      return {  background: '#FFEFD4' };
    }
  };

  return (
    <div className={`${styles.contractTable} d-flex flex-column`}>
      <h6 className={`${nunito.className} ${styles.title}`}>
        Review Student CSV Import
      </h6>
      <span className={styles.subtitle}>
        Review your CSV Field Mappings and select Import to create students.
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
