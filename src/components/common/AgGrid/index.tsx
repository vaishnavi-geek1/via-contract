import React from "react";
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

  return (
    <div className="pt-4 mb-4 ag-theme-alpine" style={{ height: 753 }}>
      <AgGridReact
        ref={gridRef}
        rowData={
          rowData?.contractsList?.length ? rowData?.contractsList : rowData
        }
        columnDefs={columnDefs}
        animateRows={true}
        rowSelection="multiple"
        defaultColDef={defaultColDef}
        enableRangeSelection={enableRangeSelection}
        onSelectionChanged={onSelectionChanged}
        pagination={true}
        paginationPageSize={paginationPageSize}
        sideBar={true}
      />
    </div>
  );
};

export default AgGrid;
