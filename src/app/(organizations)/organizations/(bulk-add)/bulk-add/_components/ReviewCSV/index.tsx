import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import React, { useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";

const ReviewCSV = () => {
  const gridRef = useRef<AgGridReact>(null);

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

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "orgName",
      headerName: "Partner Organization",
      cellStyle: { textAlign: "left" },
    },
    { field: "assignedTo", headerName: "Assigned To" },
    { field: "website", headerName: "Website URL" },
    { field: "address1", headerName: "Address 1" },
    { field: "address2", headerName: "Address 2" },
  ]);

  const [rowData, setRowData] = useState([
    {
      orgName: "Org Name",
      assignedTo: "Assigned To",
      website: "Website",
      address1: "Address 1",
      address2: "Address 2",
    },
    {
      orgName: "Org Name",
      assignedTo: "Assigned To",
      website: "Website",
      address1: "Address 1",
      address2: "Address 2",
    },
    {
      assignedTo: "Assigned To",
    },
    {
      orgName: "Org Name",
      assignedTo: "Assigned To",
      website: "Website",
      address1: "Address 1",
      address2: "Address 2",
    },
    {
      orgName: "Org Name",
      assignedTo: "Assigned To",
      website: "Website",
      address1: "Address 1",
      address2: "Address 2",
    },
    {
      orgName: "Org Name",
      assignedTo: "Assigned To",
      website: "Website",
      address1: "Address 1",
      address2: "Address 2",
    },
    {
      orgName: "Org Name",
      assignedTo: "Assigned To",
      website: "Website",
      address1: "Address 1",
      address2: "Address 2",
    },
    {
      orgName: "Org Name",
      assignedTo: "Assigned To",
      website: "Website",
      address1: "Address 1",
      address2: "Address 2",
    },
  ]);
  return (
    <div className="px-5 py-4 mx-3 my-4 d-flex flex-column">
      <h6 className={`${nunito.className} ${styles.title}`}>
        Review Organization CSV Import
      </h6>
      <span className={styles.subtitle}>
        Review your CSV Field Mappings and select ‘Import’ to create
        organizations.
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
