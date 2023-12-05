import React, { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import {
  ColDef,
  ColGroupDef,
  Grid,
  GridOptions,
  GridReadyEvent,
  SideBarDef,
  StatusPanelDef,
} from "ag-grid-community";
import { useRef } from "react";

type GridType = {
  columnDefs: any;
  defaultColDef?: any;
  rowData: any;
  paginationPageSize?: number;
  enableRangeSelection?: boolean;
  onSelectionChanged?: any;
};

const AgGrid = (props: GridType) => {
  const gridRef = useRef<AgGridReact>(null);
  const {
    defaultColDef,
    columnDefs,
    rowData,
    paginationPageSize,
    enableRangeSelection,
    onSelectionChanged,
  } = props;

  const sideBar = useMemo<
    SideBarDef | string | string[] | boolean | null
  >(() => {
    return {
      toolPanels: [
        {
          id: "columns",
          labelDefault: "Columns",
          labelKey: "columns",
          iconKey: "columns",
          toolPanel: "agColumnsToolPanel",
          minWidth: 225,
          width: 225,
          maxWidth: 225,
        },
        {
          id: "filters",
          labelDefault: "Filters",
          labelKey: "filters",
          iconKey: "filter",
          toolPanel: "agFiltersToolPanel",
          minWidth: 180,
          maxWidth: 400,
          width: 250,
        },
      ],
      position: "right",
      defaultToolPanel: "",
    };
  }, []);

  const statusBar = useMemo<{
    statusPanels: StatusPanelDef[];
  }>(() => {
    return {
      statusPanels: [
        {
          statusPanel: "agAggregationComponent",
          statusPanelParams: {
            // possible values are: 'count', 'sum', 'min', 'max', 'avg'
            aggFuncs: ["sum", "avg"],
          },
        },
      ],
    };
  }, []);

  return (
    <div className="pt-4 mb-4 ag-theme-alpine" style={{ height: 753 }}>
      <AgGridReact
        ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        animateRows={true}
        rowSelection="multiple"
        defaultColDef={defaultColDef}
        enableRangeSelection={enableRangeSelection}
        onSelectionChanged={onSelectionChanged}
        pagination={true}
        paginationPageSize={paginationPageSize}
        sideBar={sideBar}
        statusBar={statusBar}
      />
    </div>
  );
};

export default AgGrid;
