import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { Button } from "react-bootstrap";
import ExportGridButton from "@/components/common/ExportGridButton";
import { ExpContracts } from "@/components/svgs";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";
import { useCallback, useMemo, useRef, useState } from "react";
import { useGetExpiringContractsQuery } from "@/store/features/api/apiSlice";
import { ProcessCellForExportParams } from "ag-grid-enterprise";
import Link from "next/link";

const ExpiringContracts = () => {
  const {
    data: expiringContracts,
    isLoading,
    isError,
  } = useGetExpiringContractsQuery([]);
  const localStorageKey = "EXPIRING-CONTRACT-LIST-VIEW";

  const gridRef = useRef<AgGridReact>(null);

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      minWidth: 200,
      autoHeight: true,
    }),
    []
  );

  const renderContractName = (params: any) => {
    const { contractName, guid } = params.data;
    return <Link href={`/contracts/${guid}`}>{contractName}</Link>;
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "contractName",
      headerName: "Contract Name",
      cellRenderer: renderContractName,
      getQuickFilterText: (params: any) => params.data?.contractName,
    },
    {
      field: "expiryDate",
      headerName: "Expiry Date",
      cellStyle: { textAlign: "center" },
      comparator: (valueA: string, valueB: string) => {
        const dateA = new Date(valueA);
        const dateB = new Date(valueB);

        return dateA.getTime() - dateB.getTime();
      },
    },
    {
      field: "contractType",
      headerName: "Contract Type",
      cellStyle: { textAlign: "center" },
    },
  ]);

  const [rowData, setRowData] = useState([{}]);

  // useMemo(() => {
  //   if (expiringContracts) {
  //     setRowData(
  //       expiringContracts?.data.contracts.map((contract: any) => {
  //         return {
  //           contractName: contract.contractName,
  //           expiryDate: contract.expiryDate,
  //           contractType: contract.contractType.name,
  //           guid: contract?.guid,
  //         };
  //       })
  //     );
  //   }
  // }, [expiringContracts]);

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
    if (expiringContracts) {
      setRowData(
        expiringContracts?.data.contracts.map((contract: any) => {
          return {
            contractName: contract.contractName,
            expiryDate: contract.expiryDate,
            contractType: contract.contractType.name,
            guid: contract?.guid,
          };
        })
      );
    }
  }, [expiringContracts]);

  const onCSVExport = useCallback(() => {
    const gridApi = gridRef.current!.api;
    const params = {
      fileName: "expiring-contracts",
      processCellCallback: ({ value }: { value: any }) => value ?? "",
    };
    gridApi.exportDataAsCsv(params);
  }, []);

  const onExcelExport = useCallback(() => {
    const gridApi = gridRef.current!.api;
    const params = {
      fileName: "expiring-contracts",
      sheetName: "expiring-contracts",
      processCellCallback: ({ value }: { value: any }) => value ?? "",
    };
    gridApi.exportDataAsExcel(params);
  }, []);

  return (
    <div className="bg-body rounded-4 shadow mt-4">
      <div className="border-bottom px-3 py-2 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div className={styles.icon__container}>
            <ExpContracts />
          </div>
          <h6 className={`${nunito.className} ${styles.card__heading} mt-2`}>
            Contracts Expiring Soon (
            {expiringContracts?.data.contractExpiringSoonCount})
          </h6>
        </div>
        <div className="d-flex align-items-center">
          <span className={styles.card__subhead}>
            Next {expiringContracts?.data.numberOfDaysConsidered} Days
          </span>
          <ExportGridButton
            onCSVExport={onCSVExport}
            onExcelExport={onExcelExport}
          />
        </div>
      </div>
      <div className="px-3 py-2 ag-theme-alpine" style={{ height: 275 }}>
        {isError ? (
          <div className="d-flex justify-content-center align-items-center h-100">
            Error fetching contracts. Please try again later.
          </div>
        ) : rowData?.length === 0 ? (
          <div className="d-flex justify-content-center align-items-center h-100">
            No contracts found.
          </div>
        ) : (
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            defaultColDef={defaultColDef}
            columnDefs={columnDefs}
            animateRows={true}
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
      <div>
        {(!isError || rowData?.length !== 0) && (
          <Button href="/contracts" variant="link" className="px-4 pb-2">
            <span className={nunito.className}>
              View All
              <span
                aria-hidden="true"
                className="bi bi-chevron-right ps-2"
              ></span>
            </span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default ExpiringContracts;
