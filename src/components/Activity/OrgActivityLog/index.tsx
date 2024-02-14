import AgGrid from "@/components/common/AgGrid";
import styles from "./styles.module.css";
import ExportGridButton from "@/components/common/ExportGridButton";
import Search from "@/components/common/Forms/Search";
import { ProcessCellForExportParams } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { useGetOrgActivitiesQuery } from "@/store/features/api/apiSlice";

const OrgActivityLog = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const { data: activity, isLoading, isError } = useGetOrgActivitiesQuery(null);
  const [searchText, setSearchText] = useState("");

  const gridRef = useRef<AgGridReact>(null);

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      sortable: true,
      filter: true,
      minWidth: 100,
      cellStyle: { textAlign: "left" },
      resizable: true,
    }),
    []
  );

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "action",
      headerName: "Action Taken",
      headerCheckboxSelection: true,
      checkboxSelection: true,
    },
    { field: "module", headerName: "Area" },
    { field: "description", headerName: "Description" },
    { field: "userId", headerName: "Administrator" },
    { field: "createDate", headerName: "Date" },
  ]);

  const handleSearchChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const onCSVExport = useCallback(() => {
    const params = {
      fileName: "activity-log.csv",
      processCellCallback: (params: ProcessCellForExportParams) => {
        const { value } = params;
        return value === undefined || null ? "" : value;
      },
    };
    gridRef.current!.api.exportDataAsCsv(params);
  }, []);

  const onExcelExport = useCallback(() => {
    const params = {
      fileName: "activity-log.xlsx",
      processCellCallback: (params: ProcessCellForExportParams) => {
        const { value } = params;
        return value === undefined || null ? "" : value;
      },
    };
    gridRef.current!.api.exportDataAsExcel(params);
  }, []);

  return (
    <div className="bg-body p-4 border-start border-end border-bottom rounded shadow">
      <div className="d-xl-flex d-lg-flex align-items-end justify-content-between">
        <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between mb-md-0 mb-3">
          <Search
            placeholder="Search Activity Log"
            handleSearchChange={handleSearchChange}
          />
        </div>
        <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between">
          <div>
            <ExportGridButton
              onCSVExport={onCSVExport}
              onExcelExport={onExcelExport}
            />
          </div>
        </div>
      </div>
      <div>
        {/* {isLoading ? (
          <div className={styles.fetch__message}>Loading. Please wait...</div>
        ) : isError ? (
          <div className={styles.fetch__message}>
            Error fetching organizations. Please try again later.
          </div>
        ) : activity?.length === 0 ? (
          <div className={styles.fetch__message}>No organizations found.</div>
        ) : ( */}
        <AgGrid
          gridRef={gridRef}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          rowData={activity}
          gridHeight={754}
          paginationPageSize={15}
          quickFilterText={searchText}
        />
        {/* )} */}
      </div>
    </div>
  );
};

export default OrgActivityLog;
