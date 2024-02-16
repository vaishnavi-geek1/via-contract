import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import React, { useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";

const ReviewCSV = (orgList:any) => {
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
    let orgName = data?.orgName;
    let assignedTo =
      data?.assignedTo;
    let website = data?.website;
    let phoneNumber = data?.primaryContactDTO?.contactNumber;
    let address1 = data?.addressDTO?.address1;
    let address2 = data?.addressDTO?.address2;
    let city = data?.addressDTO?.city;
    let state = data?.addressDTO?.state;
    let primaryContactFirstName = data?.primaryContactDTO?.firstName;
    let primaryContactLastName = data?.primaryContactDTO?.lastName;
    let primaryContactPhone = data?.primaryContactDTO?.contactNumber;
    let primaryContactEmail = data?.primaryContactDTO?.email;
    let primaryContactJobTitle = data?.primaryContactDTO?.jobTitle;
    let primaryContactDepartment = data?.primaryContactDTO?.department;
    let contract = {
      orgName,
      assignedTo,
      website,
      phoneNumber,
      address1,
      address2,
      city,
      state,
      primaryContactFirstName,
      primaryContactLastName,
      primaryContactPhone,
      primaryContactEmail,
      primaryContactJobTitle,
      primaryContactDepartment
    };

    return contract;
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "orgName",
      headerName: "Partner Organization",
      cellStyle: { textAlign: "left" },
    },
    { field: "assignedTo", headerName: "Assigned To" },
    { field: "website", headerName: "Website URL" },

    { field: "phoneNumber", headerName: "Phone Number" },
    { field: "address1", headerName: "Address 1" },
    { field: "address2", headerName: "Address 2" },

    { field: "city", headerName: "City" },
    { field: "state", headerName: "State/Region" },
    { field: "primaryContactFirstName", headerName: "Primary Contact FirstName" },
    { field: "primaryContactLastName", headerName: "Primary Contact LastName" },
    { field: "primaryContactEmail", headerName: "Primary Contact Email" },
    { field: "primaryContactPhone", headerName: "Primary Contact Phone" },
    { field: "primaryContactJobTitle", headerName: "Primary Contact Job Title" },
    { field: "primaryContactDepartment", headerName: "Primary Contact Department" },
  
  ]);

  useMemo(() => {
    if (orgList?.orgList) {
      setRowData(
        orgList?.orgList.map((data: any) => _mapOrgs(data?.createPartnerOrganizationRequest))
      );
    }
  }, [orgList?.orgList]);

  return (
    <div className={`${styles.orgTable} d-flex flex-column`}>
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
