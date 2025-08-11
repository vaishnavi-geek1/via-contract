"use client";
import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import {
  Breadcrumb,
  Col,
  Dropdown,
  OverlayTrigger,
  Row,
  Tooltip,
} from "react-bootstrap";
import AgGrid from "@/components/common/AgGrid";
import { Fragment, useCallback, useMemo, useRef, useState } from "react";
import Sidebar from "@/components/Sidebar";
import CreateOrganization from "@/components/Organizations/CreateOrganization";
import AddNoteModal from "@/components/Notes/AddNote";
import { useGetPartnerOrgsQuery } from "@/store/features/api/apiSlice";
import Search from "@/components/common/Forms/Search";
import { AgGridReact } from "ag-grid-react";
import ExportGridButton from "@/components/common/ExportGridButton";
import Header from "@/components/Header";
import { dateComparator } from "@/lib/utils/dateComparator";
import AccessWrapper from "@/components/AccessWrapper";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RowSelectionOptions } from "ag-grid-community";
import { Tag } from "@/types/tag";
import TagComponent from "@/components/Tags/TagComponent";

const PartnerOrganization = (params: any) => {
  const { orgId, orgName } = params.data;
  return <Link href={`/organizations/${orgId}`}>{orgName}</Link>;
};

const Tags = (params: any) => {
  const { tags } = params.data;
  return (
    <div className="d-flex flex-wrap gap-2 p-2">
      {tags?.map((tag: Tag) => {
        return (
          <Fragment key={tag.guid}>
            <TagComponent
              name={tag.name}
              emoji={tag.tagEmoji}
              bgHexCode={tag.tagColor.bgHexCode}
              fontHexCode={tag.tagColor.fontHexCode}
            />
          </Fragment>
        );
      })}
    </div>
  );
};

const Page = () => {
  const router = useRouter();
  const {
    data: orgs,
    isLoading,
    isError,
    error,
  } = useGetPartnerOrgsQuery(null);

  const [partnerOrgIds, setPartnerOrgIds] = useState<string[]>();

  const [searchText, setSearchText] = useState("");

  const [showCreateOrg, setShowCreateOrg] = useState(false);
  const handleCloseCreateOrg = () => setShowCreateOrg(false);
  const handleShowCreateOrg = () => setShowCreateOrg(true);

  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const handleCloseAddNoteModal = () => setShowAddNoteModal(false);
  const handleShowAddNoteModal = () => setShowAddNoteModal(true);

  const [rowData, setRowData] = useState([{}]);

  const gridRef = useRef<AgGridReact>(null);
  const localStorageKey = "ORGANISATION-LIST";

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      sortable: true,
      filter: "agTextColumnFilter",
      floatingFilter: true,
      // suppressMenu: true,
      minWidth: 200,
      autoHeight: true,
      cellStyle: { textAlign: "center" },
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
      pinned: "left",
      lockPinned: true,
      suppressFiltersToolPanel: true,
      suppressColumnsToolPanel: true,
      cellStyle: { height: "100%" },
    };
  }, []);

  const _mapOrgs = (data: any) => {
    let contractTypeSet = new Set();
    data?.partnerOrganizationContractResponseDTO?.listOfPartnerOrganizationContracts?.map(
      (contract: any) => {
        contractTypeSet.add(contract?.contractType?.name);
      }
    );
    let activeContractTypes = Array.from(contractTypeSet).join(", ");
    let primaryContact =
    (data?.primaryContactResponse?.title ?? "") +
    " " +
    (data?.primaryContactResponse?.firstName ?? "") +
    " " +
    (data?.primaryContactResponse?.lastName ?? "");
    let assignedToName =
      data?.assigneeResponseDTO &&
      data?.assigneeResponseDTO?.firstName +
        " " +
        data?.assigneeResponseDTO?.lastName;

    let assignedTo =
      assignedToName?.length > 1
        ? `${data?.assigneeResponseDTO?.email} (${assignedToName})`
        : data?.assigneeResponseDTO?.email
        ? `${data?.assigneeResponseDTO?.email}`
        : "";

    let state = data?.addressResponseDTO?.state;
    let country = data?.addressResponseDTO?.country;
    let tags = data?.tags;
    let createdDate = data?.metaDataResponseDTO?.createDate;

    let org = {
      orgId: data?.guid,
      orgName: data?.orgName,
      activeContractTypes,
      primaryContact,
      assignedTo,
      activeContracts: data?.numberOfContract,
      state,
      country,
      tags,
      createdDate,
    };

    return org;
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "orgId",
      headerName: "Associated Organization ID",
      hide: true,
      filter: "agMultiColumnFilter",
    },
    // {
    //   headerCheckboxSelection: true,
    //   headerCheckboxSelectionFilteredOnly: true,
    //   showDisabledCheckboxes: true,
    //   checkboxSelection: (params: any) =>
    //       params.data.orgId,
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
      field: "orgName",
      headerName: "Partner Organization",
      cellRenderer: PartnerOrganization,
      getQuickFilterText: (params: any) => params.data?.orgName,
      // headerCheckboxSelection: true,
      // checkboxSelection: true,
      cellStyle: { textAlign: "start", fontWeight: "700" },
      filter: "agMultiColumnFilter",
    },
    {
      field: "activeContractTypes",
      headerName: "Active Contract Types",
      filter: "agMultiColumnFilter",
    },
    {
      field: "primaryContact",
      headerName: "Primary Contact",
      filter: "agMultiColumnFilter",
    },
    {
      field: "assignedTo",
      headerName: "Assigned To",
      filter: "agMultiColumnFilter",
    },
    {
      field: "activeContracts",
      headerName: "Active Contracts",
      //filter: "agNumberColumnFilter",
      valueFormatter: (params: any) => params.value || 0,
      filter: "agMultiColumnFilter",
    },

    {
      field: "state",
      headerName: "Organization State/Region",
      hide: true,
      filter: "agMultiColumnFilter",
    },
    {
      field: "country",
      headerName: "Organization Country",
      hide: true,
      filter: "agMultiColumnFilter",
    },
    {
      field: "tags",
      headerName: "Organization Tag(s)",
      cellRenderer: Tags,
      valueGetter: (params: any) =>
        params.data.tags?.map((tag: any) => tag.name).join(", "),
      hide: true,
      filter: "agMultiColumnFilter",
    },
    {
      field: "createdDate",
      headerName: "Created Date",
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
  ]);

  const onSelectionChanged = (event: any) => {
    const selectedOrgs = event.api
      .getSelectedRows()
      .map((row: any) => row.orgId);
    setPartnerOrgIds(selectedOrgs);
  };

  const handleSearchChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const onCSVExport = useCallback(() => {
    const params = {
      columnKeys: [
        "orgId",
        "orgName",
        "activeContractTypes",
        "primaryContact",
        "assignedTo",
        "activeContracts",
        "state",
        "country",
        "tags",
        "createdDate",
      ],
      fileName: "organizations.csv",
      processCellCallback: (params: any) => {
        const { value } = params;
        return value === undefined || null ? "" : value;
      },
    };
    gridRef.current!.api.exportDataAsCsv(params);
  }, []);

  const onExcelExport = useCallback(() => {
    const params = {
      columnKeys: [
        "orgId",
        "orgName",
        "activeContractTypes",
        "primaryContact",
        "assignedTo",
        "activeContracts",
        "state",
        "country",
        "tags",
        "createdDate",
      ],
      fileName: "organizations.xlsx",
      sheetName: "organizations",
      processCellCallback: (params: any) => {
        const { value } = params;
        return value === undefined || null ? "" : value;
      },
    };
    gridRef.current!.api.exportDataAsExcel(params);
  }, []);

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
    if (orgs) {
      setRowData(orgs?.data.map((data: any) => _mapOrgs(data)));
    }
  }, [orgs]);

  return (
    <>
      <title>Partner Organizations</title>
      <Header />
      <main className="d-flex">
        <Sidebar />
        <AccessWrapper
          pageName="organizations"
          featureName="Partner Organizations"
        >
          <div className="container-fluid px-4 w-100 bg-light">
            <Breadcrumb className="pt-3">
              <Breadcrumb.Item onClick={() => router.push("/")}>
                Home
              </Breadcrumb.Item>
              <Breadcrumb.Item active>Partner Organizations</Breadcrumb.Item>
            </Breadcrumb>
            <div className="mt-4">
              <h1 className={`${nunito.className} page-title`}>
                Partner Organizations
              </h1>
              <span className="">
                {orgs?.data.length} Total Partner Organizations
              </span>
            </div>
            <div className="my-3">
              <div className="d-xl-flex d-lg-flex align-items-end justify-content-between">
                <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between mb-md-0 mb-3">
                  <Search
                    placeholder="Search Organizations"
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
                  <div className="mx-2">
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
                        {partnerOrgIds?.length! > 0 ? (
                          <Dropdown.Item
                            className={`text-dark ${styles.menuItem}`}
                            onClick={handleShowAddNoteModal}
                            disabled={partnerOrgIds?.length! === 0}
                          >
                            <i className="bi bi-file-text pe-2"></i>Add Note
                          </Dropdown.Item>
                        ) : (
                          <OverlayTrigger
                            delay={{ show: 250, hide: 400 }}
                            overlay={
                              <Tooltip>
                                Select at least one organization
                              </Tooltip>
                            }
                          >
                            <div>
                              <Dropdown.Item
                                disabled
                                className={`text-dark ${styles.menuItem}`}
                              >
                                <i className="bi bi-file-text pe-2"></i>Add Note
                              </Dropdown.Item>
                            </div>
                          </OverlayTrigger>
                        )}
                        {/* <Dropdown.Item
                      className="text-danger"
                      onClick={handleShowConfirmDeletion}
                    >
                      <i className="bi bi-trash-fill pe-2"></i>Delete
                      Organization
                    </Dropdown.Item> */}
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>

                  <CreateOrganization
                    show={showCreateOrg}
                    handleClose={handleCloseCreateOrg}
                  />

                  <div className="mx-2">
                    <Dropdown>
                      <Dropdown.Toggle variant="primary" id="dropdown-toggle">
                        <span className="fw-bold">
                          <span
                            aria-hidden="true"
                            className="bi bi-plus pe-2"
                          ></span>
                          Add Organization
                        </span>
                      </Dropdown.Toggle>
                      <Dropdown.Menu className="w-100">
                        <Dropdown.Item
                          className={`text-dark ${styles.menuItem}`}
                          onClick={() => handleShowCreateOrg()}
                        >
                          Add Organization
                        </Dropdown.Item>
                        <Dropdown.Item
                          className={`text-dark ${styles.menuItem}`}
                          onClick={() => router.push("/organizations/bulk-add")}
                        >
                          Bulk Add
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
                    Error fetching organizations. Please try again later.
                  </div>
                ) : orgs?.data.length === 0 ? (
                  <div className={styles.fetch__message}>
                    No organizations found.
                  </div>
                ) : (
                  <AgGrid
                    gridRef={gridRef}
                    columnDefs={columnDefs}
                    defaultColDef={defaultColDef}
                    rowData={rowData}
                    gridHeight={802}
                    onSelectionChanged={onSelectionChanged}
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
                    rowSelection={rowSelection}
                    selectionColumnDef={selectionColumnDef}
                  />
                )}
              </div>
              <AddNoteModal
                show={showAddNoteModal}
                handleClose={handleCloseAddNoteModal}
                partnerOrgIds={partnerOrgIds}
              />
            </div>
          </div>
        </AccessWrapper>
      </main>
    </>
  );
};

export default Page;
