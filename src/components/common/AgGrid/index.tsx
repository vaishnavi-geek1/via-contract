"use client"

import React, { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";

import {
  ColDef,
  ColGroupDef,
  GridOptions,
  GridReadyEvent,
  SideBarDef,
  StatusPanelDef,
} from "ag-grid-community";
import { useRef } from "react";

type GridType = {
  gridRef:any
  columnDefs: any;
  defaultColDef?: any;
  rowData: any;
  gridHeight?: any
  paginationPageSize?: number;
  enableRangeSelection?: boolean;
  onSelectionChanged?: any;
  quickFilterText?: string;
  gridType?: string;
  onCellKeyDown?: any;
  onCellFocused?: any;
  onColumnMoved?: any;
  onGridReady?: any;
  onColumnResized?: any;
  onSortChanged?: any;
  onColumnVisible?: any;
  onColumnRowGroupChanged?: any;
  onColumnPinned?: any;
  onColumnValueChanged?: any;
  onColumnPivotChanged?: any;
  onColumnPivotModeChanged?: any;
  onFilterChanged?: any;
  rowSelection?: any;
  selectionColumnDef?: any;
};

const AgGrid = (props: GridType) => {
  const {
    gridRef,
    defaultColDef,
    columnDefs,
    rowData,
    gridHeight,
    paginationPageSize,
    enableRangeSelection,
    onSelectionChanged,
    quickFilterText,
    gridType,
    onCellKeyDown,
    onCellFocused,
    onColumnMoved,
    onColumnResized,
    onSortChanged,
    onColumnVisible,
    onColumnPinned,
    onColumnRowGroupChanged,
    onColumnValueChanged,
    onColumnPivotChanged,
    onColumnPivotModeChanged,
    onFilterChanged,
    onGridReady,
    rowSelection,
    selectionColumnDef
  } = props;

  const sideBar = useMemo<
    SideBarDef | string | string[] | boolean | null
  >(() => {
    return {
      toolPanels: [
        {
          id: "columns",
          labelDefault: "Add Columns",
          labelKey: "Add Columns",
          iconKey: "columns",
          toolPanel: "agColumnsToolPanel",
          minWidth: 225,
          width: 225,
          maxWidth: 225,
        },
        {
          id: "filters",
          labelDefault: "Custom Filters",
          labelKey: "Custom Filters",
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
    <div className={`pt-4 mb-4 ag-theme-alpine`} style={{ height: gridHeight ? gridHeight : 802 }}>
      <AgGridReact
        ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        animateRows={true}
        // rowSelection="multiple"
        defaultColDef={defaultColDef}
        // enableRangeSelection={enableRangeSelection}
        onSelectionChanged={onSelectionChanged}
        pagination={gridType === "document" ? false : true}
        paginationPageSize={paginationPageSize}
        sideBar={gridType === "document" ? false : sideBar}
        statusBar={statusBar}
        quickFilterText={quickFilterText}
        // suppressRowClickSelection={true}
        rowHeight={gridType === "document" ? 80 : 42}
        className={gridType === "document" ? 'documentGrid' : ''}
        onCellKeyDown={onCellKeyDown}
        onColumnMoved={onColumnMoved}
        onSortChanged={onSortChanged}
        onColumnVisible={onColumnVisible}
        onColumnPinned={onColumnPinned}
        onColumnResized={onColumnResized}
        onColumnRowGroupChanged={onColumnRowGroupChanged}
        onColumnValueChanged={onColumnValueChanged}
        onColumnPivotChanged={onColumnPivotChanged}
        onColumnPivotModeChanged={onColumnPivotModeChanged}
        onFilterChanged={onFilterChanged}
        onGridReady={onGridReady}
        rowSelection={rowSelection}
        selectionColumnDef={selectionColumnDef}
      />
    </div>
  );
};

export default AgGrid;
