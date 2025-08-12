import AgGrid from "@/components/common/AgGrid";
import styles from "./styles.module.css";
import ExportGridButton from "@/components/common/ExportGridButton";
import Search from "@/components/common/Forms/Search";
import { ProcessCellForExportParams } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { useGetConActivitiesQuery } from "@/store/features/api/apiSlice";
import { dateComparator } from "@/lib/utils/dateComparator";
import { Button } from "react-bootstrap";
import HistoryOffcanvas from "./HistoryOffcanvas";

const EmptyCell = () => {
  return <></>;
};

const Actions = (params: any) => {
  const { itemName, setItemName, handleShowHistoryOffcanvas, setUrl, url } =
    params.value;
  return (
    <div className="d-flex justify-content-center align-items-center">
      <Button
        variant=""
        aria-label="view field history"
        title="View field history"
        onClick={() => {
          setItemName(itemName);
          handleShowHistoryOffcanvas();
          setUrl(url);
        }}
      >
        <span className="bi bi-eye" />
      </Button>
    </div>
  );
};

const ConActivityLog = ({ contractId }: { contractId: string }) => {
  const {
    data: activity,
    isLoading,
    isError,
  } = useGetConActivitiesQuery(contractId);
  const [searchText, setSearchText] = useState("");
  const [rowData, setRowData] = useState([{}]);
  const [itemName, setItemName] = useState("");
  const [url, setUrl] = useState("");
  const [showHistoryOffcanvas, setShowHistoryOffcanvas] = useState(false);
  const localStorageKey = "CON-ACTIVITY-LOG";

  const gridRef = useRef<AgGridReact>(null);

  const defaultColDef = useMemo(
    () => ({
      headerClass: "contractHead",
      flex: 1,
      sortable: true,
      filter: "agTextColumnFilter",
      floatingFilter: true,
      // suppressMenu: true,
      minWidth: 200,
      autoHeight: true,
      cellStyle: { textAlign: "left" },
      resizable: true,
    }),
    []
  );

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "action",
      headerName: "Action Taken",
      cellStyle: (params: any) => {
        if (params?.value === "Item Added") {
          return { color: "#0E5B2F", fontWeight: "700" };
        }
        if (params?.value === "Item Edited") {
          return { color: "#BC8C3F", fontWeight: "700" };
        }
        if (params?.value === "Item Deleted") {
          return { color: "#8B1313", fontWeight: "700" };
        }
      },
      filter: "agMultiColumnFilter",
    },
    { field: "area", headerName: "Area", filter: "agMultiColumnFilter" },
    // { field: "description", headerName: "Description" },
    {
      field: "userId",
      headerName: "Administrator",
      filter: "agMultiColumnFilter",
    },
    {
      field: "createDate",
      headerName: "Date",
      filter: "agDateColumnFilter",
      filterParams: {
        comparator: dateComparator,
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      cellRendererSelector: (params: any) => {
        if (params?.data?.url === "null") {
          return { component: EmptyCell };
        } else {
          return { component: Actions };
        }
      },
      valueGetter: (params: any) => ({
        url: params?.data?.url,
        itemName: params?.data?.itemName,
        setUrl: setUrl,
        setItemName: setItemName,
        handleShowHistoryOffcanvas: () => setShowHistoryOffcanvas(true),
      }),
      sortable: false,
      filter: false,
    },
  ]);

  const handleSearchChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const renderActionText = (data: any) => {
    if (data?.action?.name === "ADDED") {
      return "Item Added";
    }
    if (data?.action?.name === "EDITED") {
      return "Item Edited";
    }
    if (data?.action?.name === "DELETED") {
      return "Item Deleted";
    }
  };

  const _mapActivities = (data: any) => {
    const actionText = renderActionText(data);
    let action = actionText;
    let area = data?.action?.areaName;
    // let description = data?.action?.description;
    let userId = data?.userDetails?.email;
    let createDate = data?.createDate;

    let conActivity = {
      action,
      area,
      //description,
      userId,
      createDate: createDate,
      url: data?.jsonReferenceId,
      itemName: data?.action?.itemName,
    };
    return conActivity;
  };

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
    if (activity) {
      setRowData(activity?.data.map((data: any) => _mapActivities(data)));
    }
  }, [activity]);

  const onCSVExport = useCallback(() => {
    const gridApi = gridRef.current!.api;

    const visibleColumnKeys = gridApi
      .getAllDisplayedColumns()
      .map((col) => col.getColId())
      .filter((colId) => colId !== "actions");

    const params = {
      columnKeys: visibleColumnKeys,
      fileName: "activity-log",
      processCellCallback: ({ value }: { value: any }) => value ?? "",
    };
    gridApi.exportDataAsCsv(params);
  }, []);

  const onExcelExport = useCallback(() => {
    const gridApi = gridRef.current!.api;

    const visibleColumnKeys = gridApi
      .getAllDisplayedColumns()
      .map((col) => col.getColId())
      .filter((colId) => colId !== "actions");

    const params = {
      columnKeys: visibleColumnKeys,
      fileName: "activity-log",
      sheetName: "activity-log",
      processCellCallback: ({ value }: { value: any }) => value ?? "",
    };
    gridApi.exportDataAsExcel(params);
  }, []);

  // const onCSVExport = useCallback(() => {
  //   const filteredColumnDefs = columnDefs.filter(
  //     (column) => column.field !== "actions"
  //   );
  //   const params = {
  //     fileName: "activity-log.csv",
  //     processCellCallback: (params: any) => {
  //       const { value } = params;
  //       return value === undefined || null ? "" : value;
  //     },
  //     columnKeys: filteredColumnDefs.map((column) => column.field),
  //   };
  //   gridRef.current!.api.exportDataAsCsv(params);
  // }, [columnDefs]);

  // const onExcelExport = useCallback(() => {
  //   const filteredColumnDefs = columnDefs.filter(
  //     (column) => column.field !== "actions"
  //   );
  //   const params = {
  //     fileName: "activity-log.xlsx",
  //     processCellCallback: (params: any) => {
  //       const { value } = params;
  //       return value === undefined || null ? "" : value;
  //     },
  //     columnKeys: filteredColumnDefs.map((column) => column.field),
  //   };
  //   gridRef.current!.api.exportDataAsExcel(params);
  // }, [columnDefs]);

  return (
    <div className="bg-body py-4 rounded-3 bg-white content-container p-3 shadow">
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
        {isLoading ? (
          <div className={styles.fetch__message}>Loading. Please wait...</div>
        ) : isError ? (
          <div className={styles.fetch__message}>
            Error fetching activities. Please try again later.
          </div>
        ) : activity?.length === 0 ? (
          <div className={styles.fetch__message}>No activities found.</div>
        ) : (
          <AgGrid
            gridRef={gridRef}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            rowData={rowData}
            gridHeight={754}
            paginationPageSize={20}
            quickFilterText={searchText}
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
        )}
      </div>
      {showHistoryOffcanvas && (
        <HistoryOffcanvas
          itemName={itemName}
          show={showHistoryOffcanvas}
          handleClose={() => setShowHistoryOffcanvas(false)}
          url={url}
        />
      )}
    </div>
  );
};

export default ConActivityLog;
