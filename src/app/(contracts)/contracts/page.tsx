"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import {
  Dropdown,
  Breadcrumb,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import AgGrid from "@/components/common/AgGrid";
import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { useRouter } from "next/navigation";
import {
  useGetContractsQuery,
  useGetContractsInsightsQuery,
} from "@/store/features/api/apiSlice";
import AddContractNoteModal from "@/components/Notes/AddContractNoteModal";
import { AgGridReact } from "ag-grid-react";
import Search from "@/components/common/Forms/Search";
import { RowSelectionOptions } from "ag-grid-community";
import ExportGridButton from "@/components/common/ExportGridButton";
import Header from "@/components/Header";
import { dateComparator } from "@/lib/utils/dateComparator";
import AccessWrapper from "@/components/AccessWrapper";

const StatusName = (params: any) => {
  const { status } = params?.data;
  return (
    <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center">
      <span
        className={
          status === "Active"
            ? `${styles.con_status_text}`
            : `${styles.exp_status_Text}`
        }
      >
        {status}
      </span>
    </div>
  );
};

const Page = () => {
  const router = useRouter();
  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const handleCloseAddNoteModal = () => setShowAddNoteModal(false);
  const handleShowAddNoteModal = () => setShowAddNoteModal(true);
  const { data: contracts, isLoading, isError } = useGetContractsQuery(null);
  const { data: conInsights } = useGetContractsInsightsQuery(null);
  const [contractsIds, setContractsIds] = useState<string[]>();
  const [searchText, setSearchText] = useState("");
  const [rowData, setRowData] = useState([{}]);
  const gridRef = useRef<AgGridReact>(null);
  const localStorageKey="CONTRACT-LIST-VIEW"

  const contractName = (params: any) => {
    const { contractName, guid } = params.data;
    return <Link href={`/contracts/${guid}`}>{contractName}</Link>;
  };

  const defaultColDef = useMemo(
    () => ({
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

  const rowSelection = useMemo<
  RowSelectionOptions | "single" | "multiple"
>(() => {
  return {
    mode: "multiRow",
    selectAll: "filtered",
  };
}, []);

  const selectionColumnDef = useMemo(() => {
    return {
      sortable: false,
      resizable: false,
      minWidth: 55,
      width: 55,
      pinned: 'left',
      lockPinned: true,
      suppressFiltersToolPanel: true,
      suppressColumnsToolPanel: true,
      cellStyle: { height: "100%" }
    };
  }, []);

  const _mapOrgs = (data: any) => {
    let contractName = data?.contractName;
    let contractType = data?.contractType?.name;
    let primaryContact =
    (data?.primaryContactResponse?.title ?? "") +
    " " +
    (data?.primaryContactResponse?.firstName ?? "") +
    " " +
    (data?.primaryContactResponse?.lastName ?? "");
    let assignedTo =
      data?.assignedTo?.firstName?.length > 1
        ? `${data?.assignedTo?.email} (${
            data?.assignedTo?.firstName + " " + data?.assignedTo?.lastName
          })`
        : `${data?.assignedTo?.email}`;
    let status = data?.contractStatus?.name;
    let partnerOrganization = data?.partnerOrg?.name;
    let guid = data?.guid;

    let effectiveDate = data?.effectiveDate;
    let expiryDate = data?.expiryDate;
    let country = data?.partnerOrg?.country;
    let incomingBalance = data?.incomingBalance;
    let outgoingBalance = data?.outgoingBalance;
    let incomingTotal = data?.totalIncomingBalance;
    let outgoingTotal = data?.totalOutgoingBalance;
    let createdDate = data?.metaDataResponse?.createDate;

    let contract = {
      contractName,
      contractType,
      partnerOrganization,
      primaryContact,
      assignedTo,
      status,
      guid,
      effectiveDate,
      expiryDate,
      country,
      incomingBalance,
      outgoingBalance,
      incomingTotal,
      outgoingTotal,
      createdDate,
    };

    return contract;
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "guid",
      headerName: "Contract ID",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      hide: true,
    },
    // {
    //   headerCheckboxSelection: true,
    //   headerCheckboxSelectionFilteredOnly: true,
    //   showDisabledCheckboxes: true,
    //   checkboxSelection: (params: any) =>
    //     params.data.guid,
    //   suppressFiltersToolPanel: true,
    //   suppressColumnsToolPanel: true,
    //   suppressMovable: true,
    //   sortable: false,
    //   // suppressFilter: true,
    //   filter: null,
    //   floatingFilter: false,
    //   pinned: 'left',
    //   lockPosition: 'left',
    //   minWidth: 55,
    //   width: 55,
    //   resizable: false,
    //   // suppressMenu: true,
    //   enablePivot: false,
    //   cellStyle: { height: "100%" },
    // },
    {
      field: "contractName",
      headerName: "Contract Name",
      cellRenderer: contractName,
      // headerCheckboxSelection: true,
      // checkboxSelection: true,
      // cellStyle: { textAlign: "start", fontWeight: "700" },
      headerClass: "contractHead",
      filter: 'agMultiColumnFilter',
      getQuickFilterText: (params: any) => params.data?.contractName,
    },
    {
      field: "partnerOrganization",
      headerName: "Partner Organization",
      headerClass: "contractHead",
      cellStyle: { textAlign: "start" },
      filter: 'agMultiColumnFilter',
    },
    {
      field: "contractType",
      headerName: "Contract Type",
      headerClass: "contractHead",
      filter: 'agMultiColumnFilter',
    },
    {
      field: "primaryContact",
      headerName: "Primary Contact",
      headerClass: "contractHead",
      filter: 'agMultiColumnFilter',
    },
    {
      field: "assignedTo",
      headerName: "Assigned To",
      headerClass: "contractHead",
      filter: 'agMultiColumnFilter',
      wrapText: true,
    },
    {
      field: "status",
      headerName: "Contract Status",
      cellRenderer: StatusName,
      headerClass: "contractHead",
      filter: 'agMultiColumnFilter',
    },

    {
      field: "effectiveDate",
      headerName: "Contract Effective Date",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      filter: "agDateColumnFilter",
      hide: true,
      filterParams: {
        comparator: dateComparator,
      },
      comparator: (valueA: string, valueB: string) => {
        const dateA = new Date(valueA);
        const dateB = new Date(valueB);

        return dateA.getTime() - dateB.getTime();
      },
    },
    {
      field: "expiryDate",
      headerName: "Contract Expiry Date",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      filter: "agDateColumnFilter",
      hide: true,
      filterParams: {
        comparator: dateComparator,
      },
      comparator: (valueA: string, valueB: string) => {
        const dateA = new Date(valueA);
        const dateB = new Date(valueB);

        return dateA.getTime() - dateB.getTime();
      },
    },
    {
      field: "country",
      headerName: "Organization Country",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      hide: true,
      filter: 'agMultiColumnFilter',
    },
    {
      field: "incomingBalance",
      headerName: "Incoming Balance",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      filter: "agNumberColumnFilter",
      hide: true,
    },
    {
      field: "outgoingBalance",
      headerName: "Outgoing Balance",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      filter: "agNumberColumnFilter",
      hide: true,
    },
    {
      field: "incomingTotal",
      headerName: "Incoming Total",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      filter: 'agMultiColumnFilter',
      hide: true,
    },
    {
      field: "outgoingTotal",
      headerName: "Outgoing Total",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      filter: 'agMultiColumnFilter',
      hide: true,
    },
    {
      field: "createdDate",
      headerName: "Created Date",
      cellStyle: { textAlign: "start" },
      headerClass: "contractHead",
      hide: true,
      filterParams: {
        comparator: dateComparator,
      },
    },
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

  const handleAddContract = (params: any) => {
    router.push("/contracts/new-contract");
  };

  const handleBulkAddContract = (params: any) => {
    router.push("/contracts/bulk-add-contracts");
  };

  const handleSearchChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const onSelectionChanged = (event: any) => {
    const selectedCons = event.api
      .getSelectedRows()
      .map((row: any) => row.guid);
    setContractsIds(selectedCons);
  };

  const onCSVExport = useCallback(() => {
    const params = {
      columnKeys: [
        "guid",
        "contractName",
        "partnerOrganization",
        "contractType",
        "primaryContact",
        "assignedTo",
        "status",
        "effectiveDate",
        "expiryDate",
        "country",
        "incomingBalance",
        "outgoingBalance",
        "incomingTotal",
        "outgoingTotal",
        "createdDate",
      ],
      fileName: "contracts.csv",
      processCellCallback: (params: any) => {
        const { value } = params;
        return value === undefined || null ? "" : value;
      },
    };
    gridRef.current!.api.exportDataAsCsv(params);
  }, []);

  const onFilterChanged = () => {
    onColumnMoved();
    gridRef?.current?.api?.refreshCells();
  };

  useMemo(() => {
    if (conInsights) {
      setRowData(
        contracts?.data?.contractsList.map((data: any) => _mapOrgs(data))
      );
    }
  }, [conInsights, contracts?.data?.contractsList]);

  const onExcelExport = useCallback(() => {
    const params = {
      columnKeys: [
        "guid",
        "contractName",
        "partnerOrganization",
        "contractType",
        "primaryContact",
        "assignedTo",
        "status",
        "effectiveDate",
        "expiryDate",
        "country",
        "incomingBalance",
        "outgoingBalance",
        "incomingTotal",
        "outgoingTotal",
        "createdDate",
      ],
      fileName: "contracts.xlsx",
      sheetName: "contracts",
      processCellCallback: (params: any) => {
        const { value } = params;
        return value === undefined || null ? "" : value;
      },
    };
    gridRef.current!.api.exportDataAsExcel(params);
  }, []);

  const onCellKeyDown = useCallback((params: any) => {
    if (
      params.event.key === "Enter" &&
      params.colDef.field === "contractName"
    ) {
      const id = params.data.guid;
      window.location.href = `/contracts/${id}`;
    }
  }, []);

  return (
    <>
      <title>Contract</title>
      <Header />
      <main className="d-flex">
        <Sidebar />
        <AccessWrapper pageName="contracts" featureName="Contracts">
          <div className="container-fluid px-4 bg-light">
            <Breadcrumb className="pt-3">
              <Breadcrumb.Item aria-label="Contract Home" onClick={() => router.push('/')}>
                Home
              </Breadcrumb.Item>
              <Breadcrumb.Item active>Contracts</Breadcrumb.Item>
            </Breadcrumb>
            <div className="d-xl-flex d-lg-flex justify-content-between">
              <div>
                <h1
                  className={`mb-0 ${nunito.className} ${styles.page__title}`}
                >
                  Contracts
                </h1>
                <p className="mx-1">
                  {/* {(conInsights?.data?.newContracts ||
                    conInsights?.data?.expiringContracts) &&
                    conInsights?.data?.newContracts +
                      conInsights?.data?.expiringContracts}{" "} */}
                  {rowData?.length} Total Contracts
                </p>
              </div>

              {conInsights && (
                <div className="d-xl-flex d-lg-flex d-sm-flex">
                  <div className={`mx-2 ${styles.expire_contract}`}>
                    {/* remove h6 replaced with div */}
                    <div className="mb-0">
                      Expiring Contracts
                      <p className="mb-0">Next 90 Days</p>
                    </div>
                    <div className="d-xl-flex d-lg-flex justify-content-between align-items-center">
                      <div className="px-0">
                        <span
                          aria-hidden="true"
                          className="bi bi-graph-up-arrow"
                        ></span>
                      </div>
                      <span className={`${styles.con_txt}`}>
                        {conInsights?.data?.expiringContracts}
                      </span>
                    </div>
                  </div>
                  <div className={`mx-2 ${styles.new_contract}`}>
                    {/* h6 replaced with div */}
                    <div className="mb-0">
                      New Contracts
                      <p className="mb-0">Last 30 Days</p>
                    </div>

                    <div className="d-xl-flex d-lg-flex justify-content-between align-items-center">
                      <div className="px-0">
                        <span
                          aria-hidden="true"
                          className="bi bi-graph-up-arrow"
                        ></span>
                      </div>
                      <span className={`${styles.con_txt}`}>
                        {conInsights?.data?.newContracts}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5">
              <div className="d-xl-flex d-lg-flex  justify-content-between">
                <Search
                  placeholder="Search Contracts"
                  handleSearchChange={handleSearchChange}
                />
                <div className="d-xl-flex d-lg-flex justify-content-between flex-grow-1 align-items-center">
                  <div>
                    {/* <span className="fw-bold">
                  <i className="bi bi-plus"></i> Save View
                </span> */}
                  </div>
                  <ExportGridButton
                    onCSVExport={onCSVExport}
                    onExcelExport={onExcelExport}
                  />
                </div>
                <div className="d-xl-flex d-lg-flex align-items-center justify-content-evenly">
                  <div className={`mx-2 ${styles.actionsCon}`}>
                    <Dropdown className="mb-2 mb-sm-0 mb-xxl-0">
                      <Dropdown.Toggle
                        variant="outline-primary"
                        id="dropdown-toggle"
                      >
                        <span className="fw-bold mx-4">
                          Actions
                          <span
                            aria-hidden="true"
                            className="bi bi-chevron-down ps-2"
                          ></span>
                        </span>
                      </Dropdown.Toggle>

                      <Dropdown.Menu className="w-100">
                        {contractsIds?.length! > 0 ? (
                          <Dropdown.Item
                            className={`text-dark ${styles.menuItem}`}
                            onClick={handleShowAddNoteModal}
                            disabled={contractsIds?.length! === 0}
                          >
                            <span>
                              <i className="bi bi-file-text pe-2"></i>Add Note
                            </span>
                          </Dropdown.Item>
                        ) : (
                          <OverlayTrigger
                            placement={"auto"}
                            delay={{ show: 250, hide: 400 }}
                            overlay={
                              <Tooltip>Select at least one contract</Tooltip>
                            }
                          >
                            <div>
                              <Dropdown.Item
                                className={`text-dark ${styles.menuItem}`}
                                disabled
                              >
                                <i className="bi bi-file-text pe-2"></i>Add Note
                              </Dropdown.Item>
                            </div>
                          </OverlayTrigger>
                        )}
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>

                  <div className="mx-2">
                    <Dropdown>
                      <Dropdown.Toggle variant="primary" id="dropdown-toggle">
                        <span className="fw-bold">
                          <span
                            aria-hidden="true"
                            className="bi bi-plus pe-2"
                          ></span>
                          Add Contracts
                        </span>
                      </Dropdown.Toggle>
                      <Dropdown.Menu className="w-100">
                        <Dropdown.Item
                          className={`text-dark ${styles.menuItem}`}
                          onClick={handleAddContract}
                        >
                          <span>Add Contracts</span>
                        </Dropdown.Item>
                        <Dropdown.Item
                          className={`text-dark ${styles.menuItem}`}
                          onClick={handleBulkAddContract}
                        >
                          <span>Bulk Add</span>
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </div>
              </div>
              <div>
                {isLoading ? (
                  <div className={styles.fetch__message}>
                    Loading. Please wait...
                  </div>
                ) : isError ? (
                  <div className={styles.fetch__message}>
                    Error fetching contracts. Please try again later.
                  </div>
                ) : contracts?.data.length === 0 ? (
                  <div className={styles.fetch__message}>
                    No Contracts found.
                  </div>
                ) : (
                  <AgGrid
                    gridRef={gridRef}
                    columnDefs={columnDefs}
                    defaultColDef={defaultColDef}
                    rowData={rowData}
                    gridHeight={754}
                    enableRangeSelection={true}
                    paginationPageSize={20}
                    onSelectionChanged={onSelectionChanged}
                    quickFilterText={searchText}
                    onCellKeyDown={onCellKeyDown}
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
                    rowSelection={rowSelection}
                    selectionColumnDef={selectionColumnDef}
                  />
                )}
                
                  <AddContractNoteModal
                    show={showAddNoteModal}
                    handleClose={handleCloseAddNoteModal}
                    contractsIds={contractsIds}
                    pageType="contracts"
                  />
                
              </div>
            </div>
          </div>
        </AccessWrapper>
      </main>
    </>
  );
};

export default Page;
