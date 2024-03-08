import { nunito, open_sans } from "@/app/fonts";
import styles from "./styles.module.css";
import React, { useMemo, useRef, useState } from "react";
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
  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      sortable: true,
      minWidth: 100,
      resizable: true,
      cellStyle: { textAlign: "center" },
      tooltipComponent: customTooltip,
    }),
    []
  );

  const _mapOrgs = (data: any) => {
    console.log(data,'data')
    let studentFirstName = data?.studentRequest?.firstName;
    let studentLastName = data?.studentRequest?.lastName;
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
      studentFirstName,
      studentLastName,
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
      field: "studentFirstName",
      headerName: "First Name",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'studentFirstName',
    },
    {
      field: "studentLastName",
      headerName: "Last Name",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'studentLastName',
    },
    { 
      field: "studentId", 
      headerName: "Student ID",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'studentId',
    },
    { 
      field: "contractId", 
      headerName: "Contract ID",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'contractId',
    },
    { 
      field: "primaryMajor", 
      headerName: "Primary Major",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'primaryMajor',
    },
    { 
      field: "primaryMinor", 
      headerName: "Primary Minor",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'primaryMinor',
    },
    { 
      field: "gpa", 
      headerName: "GPA",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'gpa',
    },
    { 
      field: "homeCampus", 
      headerName: "Home Campus",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      tooltipField: 'homeCampus'
    },
    { field: "email", headerName: "Email",cellStyle: { textAlign: "start" },tooltipField: 'email', headerClass: "contractHead"},
    { field: "balanceType", headerName: "Balance Type" ,cellStyle: { textAlign: "start"},tooltipField: 'balanceType', headerClass: "contractHead"},
    { field: "balanceValue", headerName: "Balance Value" ,cellStyle: { textAlign: "start"},tooltipField: 'balanceValue', headerClass: "contractHead"},
  ]);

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
