import { nunito, open_sans } from "@/app/fonts";
import styles from "./styles.module.css";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";
import LeftInfoSidebar from "@/svg/leftInfoSidebar";
import Info from "@/svg/info";
import customTooltip from "./customTooltip";

const ReviewCSV = (orgList:any) => {
  const gridRef = useRef<AgGridReact>(null);
  const [rowData, setRowData] = useState([{}]);
  const localStorageKey="ORG-REVIEW"
  
  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      sortable: true,
      minWidth: 200,
      resizable: true,
      cellStyle: { textAlign: "center" },
      tooltipComponent: customTooltip,
      autoHeight: true,
    }),
    []
  );

  const _mapOrgs = (data: any) => {
    let orgName = data?.createPartnerOrganizationRequest?.partnerOrganizationName;
    let assignedTo =
      data?.createPartnerOrganizationRequest?.assignedTo;
    let website = data?.createPartnerOrganizationRequest?.websiteUrl;
    let phone = data?.createPartnerOrganizationRequest?.phoneNumber;
    let address1 = data?.createPartnerOrganizationRequest?.address1;
    let address2 = data?.createPartnerOrganizationRequest?.address2;
    let city = data?.createPartnerOrganizationRequest?.city;
    let state = data?.createPartnerOrganizationRequest?.state;
    let country = data?.createPartnerOrganizationRequest?.country;
    let primaryContactFirstName = data?.createPartnerOrganizationRequest?.primaryContactFirstName;
    let primaryContactLastName = data?.createPartnerOrganizationRequest?.primaryContactLastName;
    let primaryContactPhone = data?.createPartnerOrganizationRequest?.primaryContactPhone;
    let primaryContactEmail = data?.createPartnerOrganizationRequest?.primaryContactEmail;
    let primaryContactJobTitle = data?.createPartnerOrganizationRequest?.primaryContactJobTitle;
    let primaryContactDepartment = data?.createPartnerOrganizationRequest?.primaryContactDepartment;
    let errors = data?.validationErrors;
    let checkValid = data?.valid
    let contract = {
      orgName,
      assignedTo,
      website,
      phone,
      address1,
      address2,
      city,
      state,
      country,
      primaryContactFirstName,
      primaryContactLastName,
      primaryContactPhone,
      primaryContactEmail,
      primaryContactJobTitle,
      primaryContactDepartment,
      errors,
      checkValid
    };

    return contract;
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "orgName",
      headerName: "Partner Organization",
      cellStyle: { textAlign: "left" },
      tooltipField: 'orgName',
      tooltipComponentParams: { color: '#000'},
      filter: 'agMultiColumnFilter',
    },
    { field: "assignedTo", headerName: "Assigned To",tooltipField: 'assignedTo',filter: 'agMultiColumnFilter' },
    { field: "website", headerName: "Website URL",tooltipField: 'website',filter: 'agMultiColumnFilter' },
    { field: "phone", headerName: "Phone number",tooltipField: 'phone',filter: 'agMultiColumnFilter' },
    { field: "address1", headerName: "Address 1",tooltipField: 'address1',filter: 'agMultiColumnFilter' },
    { field: "address2", headerName: "Address 2",tooltipField: 'address2',filter: 'agMultiColumnFilter' },
    { field: "city", headerName: "City",tooltipField: 'city',filter: 'agMultiColumnFilter' },
    { field: "state", headerName: "State/Region",tooltipField: 'state',filter: 'agMultiColumnFilter' },
    { field: "country", headerName: "Country",tooltipField: 'country',filter: 'agMultiColumnFilter' },
    { field: "primaryContactFirstName", headerName: "Primary Contact FirstName",tooltipField: 'primaryContactFirstName',filter: 'agMultiColumnFilter' },
    { field: "primaryContactLastName", headerName: "Primary Contact LastName",tooltipField: 'primaryContactLastName',filter: 'agMultiColumnFilter' },
    { field: "primaryContactEmail", headerName: "Primary Contact Email",tooltipField: 'primaryContactEmail',filter: 'agMultiColumnFilter' },
    { field: "primaryContactPhone", headerName: "Primary Contact Phone",tooltipField: 'primaryContactPhone',filter: 'agMultiColumnFilter' },
    { field: "primaryContactJobTitle", headerName: "Primary Contact Job Title",tooltipField: 'primaryContactJobTitle',filter: 'agMultiColumnFilter' },
    { field: "primaryContactDepartment", headerName: "Primary Contact Department",tooltipField: 'primaryContactDepartment',filter: 'agMultiColumnFilter' },
  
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
    if (orgList?.orgList) {
      setRowData(
        orgList?.orgList.map((data: any) => _mapOrgs(data))
      );
    }
  }, [orgList?.orgList]);

  // set background colour on even rows again, this looks bad, should be using CSS classes
  const getRowStyle = (params:any) => {
    if (!params?.data?.checkValid) {
      return {  background: '#FFEFD4' };
    }
  };

  return (
    <div className={`${styles.orgTable} d-flex flex-column`}>
      <h6 className={`${nunito.className} ${styles.title}`}>
        Review Organization CSV Import
      </h6>
      <span className={styles.subtitle}>
        Review your CSV Field Mappings and select Import to create
        organizations.
      </span>
      <div className="mt-3 ag-theme-alpine" style={{ height: 388 }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          animateRows={true}
          defaultColDef={defaultColDef}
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
