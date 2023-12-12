"use client";
import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import {
  Breadcrumb,
  Button,
  Dropdown,
  DropdownButton,
  Form,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import AgGrid from "@/components/common/AgGrid";
import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import CreateOrganization from "@/components/Organizations/CreateOrganization";
import AddNoteModal from "@/components/Notes/AddNote";
import { useGetPartnerOrgsQuery } from "@/store/features/api/apiSlice";
import Search from "@/components/common/Forms/Search";
import { AgGridReact } from "ag-grid-react";
import { ProcessCellForExportParams } from "ag-grid-community";
import ExportGridButton from "@/components/common/ExportGridButton";
import Header from "@/components/Header";

const PartnerOrganization = (params: any) => {
  const { orgId, orgName } = params.value;
  return <Link href={`/organizations/${orgId}`}>{orgName}</Link>;
};

const Page = () => {
  const { data: orgs, isLoading, isError } = useGetPartnerOrgsQuery(null);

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

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      sortable: true,
      filter: "agTextColumnFilter",
      floatingFilter: true,
      suppressMenu: true,
      minWidth: 100,
      cellStyle: { textAlign: "center" },
    }),
    []
  );

  const _mapOrgs = (data: any) => {
    let contractTypeSet = new Set();
    data?.partnerOrganizationContractResponseDTO.listOfPartnerOrganizationContracts.map(
      (contract: any) => {
        contractTypeSet.add(contract.contractType.name);
      }
    );
    let activeContractTypes = Array.from(contractTypeSet).join(", ");
    let primaryContact =
      data?.primaryContactResponse?.firstName +
      " " +
      data?.primaryContactResponse?.lastName;
    let assignedTo =
      data?.assigneeResponseDTO?.firstName +
      " " +
      data?.assigneeResponseDTO?.lastName;
    let org = {
      orgId: data?.guid,
      orgName: data?.orgName,
      activeContractTypes,
      primaryContact,
      assignedTo,
      activeContracts: data?.numberOfContract,
    };

    return org;
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      headerName: "Partner Organization",
      cellRenderer: PartnerOrganization,
      valueGetter: (params: any) => ({
        orgId: params.data?.orgId,
        orgName: params.data?.orgName,
      }),
      getQuickFilterText: (params: any) => params.data?.orgName,
      headerCheckboxSelection: true,
      checkboxSelection: true,
      cellStyle: { textAlign: "start", fontWeight: "700" },
    },
    { field: "activeContractTypes", headerName: "Active Contract Types" },
    { field: "primaryContact", headerName: "Primary Contact" },
    { field: "assignedTo", headerName: "Assigned To" },
    { field: "activeContracts", headerName: "Active Contracts" },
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
    gridRef.current!.api.exportDataAsCsv({
      processCellCallback: (params: ProcessCellForExportParams) => {
        const { value, column } = params;
        const finalValue =
          column.getColDef().headerName === "Partner Organization"
            ? value.orgName
            : value;
        return finalValue === undefined || null ? "" : finalValue;
      },
    });
  }, []);

  const onExcelExport = useCallback(() => {
    gridRef.current!.api.exportDataAsExcel({
      processCellCallback: (params: ProcessCellForExportParams) => {
        const { value, column } = params;
        const finalValue =
          column.getColDef().headerName === "Partner Organization"
            ? value.orgName
            : value;
        return finalValue === undefined || null ? "" : finalValue;
      },
    });
  }, []);

  useMemo(() => {
    if (orgs) {
      setRowData(orgs?.data.map((data: any) => _mapOrgs(data)));
    }
  }, [orgs]);

  return (
    <>
      <Header />
      <main className="d-flex">
        <Sidebar />
        <div className="container-fluid px-4 w-100 bg-light">
          <Breadcrumb className="pt-3">
            <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
            <Breadcrumb.Item active>Organizations</Breadcrumb.Item>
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
              <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between">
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
                        <i className="bi bi-chevron-down pe-2"></i>Actions
                      </span>
                    </Dropdown.Toggle>
                    <Dropdown.Menu className="w-100">
                      {partnerOrgIds?.length! > 0 ? (
                        <Dropdown.Item
                          onClick={handleShowAddNoteModal}
                          disabled={partnerOrgIds?.length! === 0}
                        >
                          <i className="bi bi-file-text pe-2"></i>Add Note
                        </Dropdown.Item>
                      ) : (
                        <OverlayTrigger
                          placement="left"
                          delay={{ show: 250, hide: 400 }}
                          overlay={
                            <Tooltip>Select at least one organization</Tooltip>
                          }
                        >
                          <div>
                            <Dropdown.Item disabled>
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
                        <i className="bi bi-plus pe-2"></i>
                        Add Organization
                      </span>
                    </Dropdown.Toggle>
                    <Dropdown.Menu className="w-100">
                      <Dropdown.Item onClick={() => handleShowCreateOrg()}>
                        Add Organization
                      </Dropdown.Item>
                      <Dropdown.Item href="#">Bulk Add</Dropdown.Item>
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
                  paginationPageSize={15}
                  quickFilterText={searchText}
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
      </main>
    </>
  );
};

export default Page;
