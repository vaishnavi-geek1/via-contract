import React from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useRef } from "react";

type GridType = {
  columnDefs: any;
  defaultColDef?: any;
  rowData: any;
  paginationPageSize?: number;
  enableRangeSelection?: boolean;
  onRowClicked?: any;
};

const AgGrid = (props: GridType) => {
  const gridRef = useRef<AgGridReact>(null);

  const {
    defaultColDef,
    columnDefs,
    rowData,
    paginationPageSize,
    enableRangeSelection,
    onRowClicked
  } = props;

  return (
    <div className="pt-4 mb-4 ag-theme-alpine" style={{ height: 753 }}>
      <AgGridReact
        ref={gridRef}
        rowData={rowData}
        onRowClicked={onRowClicked}
        columnDefs={columnDefs}
        rowSelection="multiple"
        animateRows={true}
        defaultColDef={defaultColDef}
        enableRangeSelection={enableRangeSelection}
        pagination={true}
        paginationPageSize={paginationPageSize}
      />
    </div>
  );
};

export default AgGrid;
