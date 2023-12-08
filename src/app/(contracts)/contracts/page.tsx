"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import {
  Button,
  Dropdown,
  Form,
  InputGroup,
  Breadcrumb,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import AgGrid from "@/components/common/AgGrid";
import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { useRouter } from "next/navigation";
import AddNoteModal from "@/components/Notes/AddNote";
import {
  useGetContractsQuery,
  useGetContractsInsightsQuery,
} from "@/store/features/api/apiSlice";
import AddContractNoteModal from "@/components/Notes/AddContractNoteModal";
import { AgGridReact } from "ag-grid-react";
import Search from "@/components/common/Forms/Search";

const StatusName = (params: any) => {
  const { contractStatus } = params?.data;
  return (
    <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center">
      <span className={contractStatus?.name === 'Active' ? `${styles.con_status_text}` : `${styles.exp_status_Text}`}>{contractStatus?.name}</span>
    </div>
  );
};

const Page = () => {
  const router = useRouter();
  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const handleCloseAddNoteModal = () => setShowAddNoteModal(false);
  const handleShowAddNoteModal = () => setShowAddNoteModal(true);
  const { data: contracts } = useGetContractsQuery(null);
  const { data: conInsights } = useGetContractsInsightsQuery(null);
  const [contractsIds, setContractsIds] = useState<string[]>();
  const [searchText, setSearchText] = useState("");
  const [rowData, setRowData] = useState([{}]);

  const contractName = (params: any) => {
    // const { contractName, guid } = params.data;
    // return (
    //   <Link
    //     href={{
    //       pathname: `/contracts/${guid}`,
    //     }}
    //   >
    //     {contractName}
    //   </Link>
    // );
  };

  const OrganizationName = (params: any) => {
    const { partnerOrg } = params.data;
    return <span className={`${styles.fieldStyle}`}>
      {partnerOrg?.name}
    </span>
  };

  const PrimaryContact = (params: any) => {
    const { primaryContactResponse } = params.data;
    return <span className={`${styles.fieldStyle}`}>{primaryContactResponse?.firstName +' '+primaryContactResponse?.lastName}</span>;
  };

  const contractType = (params: any) => {
    const { contractType } = params?.data;
    return <span className={`${styles.fieldStyle}`}>{contractType?.name}</span>;
  };

  const assignedTo = (params: any) => {
    const { assignedTo } = params?.data;
    return <span className={`${styles.fieldStyle}`}>{assignedTo?.firstName + " " + assignedTo?.lastName}</span>;
  };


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
    console.log(data,'data')
    let contractName = data?.contractName
    let contractType = data?.contractType?.name
    let primaryContact =
      data?.primaryContactResponse?.firstName +
      " " +
      data?.primaryContactResponse?.lastName;
    let assignedTo =
      data?.assignedTo?.firstName +
      " " +
      data?.assignedTo?.lastName;
    let status = data?.contractStatus?.name;
    let partnerOrganization = data?.partnerOrg?.name
    let contract = {
      contractName,
      contractType,
      partnerOrganization,
      primaryContact,
      assignedTo,
      status
    };

    return contract;
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field:"contractName",
      headerName: "Contract Name",
      cellRenderer: contractName,
      valueGetter: (params: any) => ({
        orgId: params.data?.guid,
        orgName: params.data,
      }),
      headerCheckboxSelection: true,
      checkboxSelection: true,
      cellStyle: { textAlign: "start", fontWeight: "700" },
      headerClass: "contractHead",
      getQuickFilterText: (params: any) => params.data?.contractName,
    },
    { field: "partnerOrganization", headerName: "Partner Organization",headerClass: "contractHead",cellStyle: { textAlign: "start", fontWeight: "700" }},
    { field: "contractType", headerName: "Contract Type" },
    { field: "primaryContact", headerName: "Primary Contact" },
    { field: "assignedTo", headerName: "Assigned To" },
    { field: "status", headerName: "Contract Status" },
  ]);

  useMemo(() => {
    if (conInsights) {
      setRowData(contracts?.data?.contractsList.map((data: any) => _mapOrgs(data)));
    }
  }, [conInsights]);

  // const [columnDefs, setColumnDefs] = useState([
  //   {
  //     field: "contractName",
  //     headerName: "Contract Name",
  //     cellRenderer: name,
  //     valueGetter: (params: any) => ({
  //       orgId: params.data?.guid,
  //       orgName: params.data,
  //     }),
  //     headerCheckboxSelection: true,
  //     checkboxSelection: true,
  //     cellStyle: { textAlign: "start", fontWeight: "700" },
  //     headerClass: "contractHead",
  //     getQuickFilterText: (params: any) => params.data?.orgName,
  //   },
  //   {
  //     field: "partnerOrganization",
  //     headerName: "Partner Organization",
  //     cellRenderer: OrganizationName,
  //     valueGetter: (params: any) => ({
  //       orgId: params.data?.guid,
  //       orgName: params.data,
  //     }),
  //     cellStyle: { textAlign: "start", fontWeight: "700" },
  //     headerClass: "contractHead",
  //   },
  //   {
  //     field: "contractType",
  //     headerName: "Contract Type",
  //     cellStyle: { textAlign: "start" },
  //     headerClass: "contractHead",
  //     cellRenderer: contractType,
  //   },
  //   {
  //     field: "primaryContact",
  //     headerName: "Primary Contact",
  //     cellRenderer: PrimaryContact,
  //     cellStyle: { textAlign: "start", fontWeight: "700" },
  //     headerClass: "contractHead",
  //   },
  //   {
  //     field: "assignedTo",
  //     headerName: "Assigned To",
  //     cellStyle: { textAlign: "start" },
  //     headerClass: "contractHead",
  //     cellRenderer: assignedTo,
  //   },
  //   {
  //     field: "status",
  //     headerName: "Contract Status",
  //     cellStyle: { textAlign: "start" },
  //     headerClass: "contractHead",
  //     cellRenderer: StatusName,
  //   },
  // ]);

  const onExport = useCallback(() => {
    gridRef.current!.api.exportDataAsCsv();
  }, []);

  const handleAddContract = (params: any) => {
    router.push("/contracts/new-contract");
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

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container-fluid px-4 bg-light">
        <Breadcrumb className="pt-3">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item active>Contracts</Breadcrumb.Item>
        </Breadcrumb>
        <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
          <div>
            <h1 className={`mb-0 ${nunito.className} ${styles.page__title}`}>
              Contracts
            </h1>
            <p className="mx-1">
              {conInsights?.data?.newContracts} Total Contracts
            </p>
          </div>

          {conInsights && (
            <div className="d-xl-flex d-lg-flex d-sm-flex">
              <div className={`mx-2 ${styles.expire_contract}`}>
                <h6 className="mb-0">
                  Expiring Contracts
                  <p className="mb-0">Next 90 Days</p>
                </h6>
                <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between align-items-center">
                  <div className="px-0">
                    <i className="bi bi-graph-up-arrow"></i>
                  </div>
                  <span className={`${styles.con_txt}`}>
                    {conInsights?.data?.expiringContracts}
                  </span>
                </div>
              </div>
              <div className={`mx-2 ${styles.new_contract}`}>
                <h6 className="mb-0">
                  New Contracts
                  <p className="mb-0">Last 30 Days</p>
                </h6>

                <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between align-items-center">
                  <div className="px-0">
                    <i className="bi bi-graph-up-arrow"></i>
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
              placeholder="Search Balances"
              handleSearchChange={handleSearchChange}
            />
            <div className="d-flex justify-content-between flex-grow-1">
              <Button variant="link">
                {/* <span className="fw-bold">
                  <i className="bi bi-plus"></i> Save View
                </span> */}
              </Button>
              <Button variant="link text-decoration-none text-dark" onClick={onExport}>
                <i className="bi bi-cloud-download-fill"></i>
              </Button>
            </div>
            <div className="d-xl-flex d-lg-flex d-sm-flex  align-items-center justify-content-evenly">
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
                    {contractsIds ? (
                      <Dropdown.Item
                        onClick={handleShowAddNoteModal}
                        disabled={!contractsIds}
                      >
                        <i className="bi bi-file-text pe-2"></i>Add Note
                      </Dropdown.Item>
                    ) : (
                      <OverlayTrigger
                        placement="left"
                        delay={{ show: 250, hide: 400 }}
                        overlay={
                          <Tooltip>Select at least one contract</Tooltip>
                        }
                      >
                        <div>
                          <Dropdown.Item disabled>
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
                      <i className="bi bi-plus pe-2"></i>
                      Add Contracts
                    </span>
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="w-100">
                    <Dropdown.Item onClick={handleAddContract}>
                      Add Contracts
                    </Dropdown.Item>
                    <Dropdown.Item href="#">Bulk Add</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>
          </div>
          <div>
            <AgGrid
              gridRef={gridRef}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              rowData={rowData}
              gridHeight={754}
              enableRangeSelection={true}
              paginationPageSize={15}
              onSelectionChanged={onSelectionChanged}
              quickFilterText={searchText}
            />
            <AddContractNoteModal
              show={showAddNoteModal}
              handleClose={handleCloseAddNoteModal}
              contractsIds={contractsIds}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
