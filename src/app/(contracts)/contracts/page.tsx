"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { Button, Dropdown, Form, InputGroup,Breadcrumb } from "react-bootstrap";
import AgGrid from "@/components/common/AgGrid";
import { useMemo, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { useRouter } from "next/navigation";
import AddNoteModal from "@/components/Notes/AddNoteModal";

// const ContractName = (params: any) => {
//   return <Link href="#">Contract Name</Link>;
// };

const ContractName = (params: any) => {
  console.log(params.value,'paramsparams')
  const { orgId, orgName } = params.value;
  return (
    <Link
      href={{
        pathname: `/contracts/contractDetails`
      }}
    >
      Contract Name
    </Link>
  );
};

const OrganizationName = (params: any) => {
  return <Link href="#">Organization Name</Link>;
};

const StatusName = (params: any) => {
  return <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center">
      <div className={`${styles.con_status}`}></div>
      <span className={`${styles.con_status_text}`}>Active</span>
    </div>;
};

const Page = () => {
  const router = useRouter();
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const handleCloseAddNoteModal = () => setShowAddNoteModal(false);
  const handleShowAddNoteModal = () => setShowAddNoteModal(true);

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      sortable: true,
      filter: true,
      minWidth: 100,
      cellStyle: { textAlign: "center" },
    }),
    []
  );

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "contractName",
      headerName: "Contract Name",
      cellRenderer: ContractName,
      valueGetter: (params: any) => ({
        orgId: params.data?.guid,
        orgName: params.data?.contractName,
      }),
      headerCheckboxSelection: true,
      checkboxSelection: true,
      cellStyle: { textAlign: "start", fontWeight: "700" },
      headerClass: "contractHead"
    },
    { 
      field: "partnerOrganization", 
      headerName: "Partner Organization",
      cellRenderer: OrganizationName,
      cellStyle: { textAlign: "start", fontWeight: "700" },
      headerClass: "contractHead"
    },
    { field: "contactType", headerName: "Contact Type",cellStyle: { textAlign: "start" },headerClass: "contractHead"},
    { field: "assignedTo", headerName: "Assigned To" ,cellStyle: { textAlign: "start"},headerClass: "contractHead"},
    { field: "status", headerName: "Status",cellStyle: { textAlign: "start" },headerClass: "contractHead",cellRenderer: StatusName},
  ]);

  const [rowData, setRowData] = useState([
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Expired"
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Expired"
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Expired"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Expired"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Expired"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Expired"
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Expired"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Expired"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Expired"
    },
    {
      contactType: "General",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
      status:"Active"
    },
  ]);

  const handleAddContract = (params: any) => {
    router.push('/contracts/new-contract');
  };

  return (
    <div className="d-flex">
      <Sidebar/>
      <div className="container-fluid px-4 bg-light">
        <Breadcrumb className="pt-3">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item active>Contracts</Breadcrumb.Item>
        </Breadcrumb>
        <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
          <div>
            <h1 className={`${nunito.className} ${styles.page__title}`}>
              Contracts
            </h1>
            <span className="">
              View, filter and manage all of your contracts.
            </span>
            <span className="text-primary"> Learn More</span>
          </div>

          <div className="d-xl-flex d-lg-flex d-sm-flex">
            <div className={`mx-2 ${styles.expire_contract}`}>
              <h6 className="mb-0">Expiring Contracts<p className="mb-0">Next 90 Days</p></h6>
              <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between align-items-center">
                <div className="px-0">
                  <i className="bi bi-clock-fill"></i>
                </div>
                <span className={`${styles.con_txt}`}>100</span>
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
                <span className={`${styles.con_txt}`}>100</span>
              </div>
          
            </div> 
          </div>
        </div>
        
        <div className="mt-5">
          <div className="d-xl-flex d-lg-flex  justify-content-between">
            <Form.Group>
                <Form.Label>Search</Form.Label>
                <InputGroup>
                  <Form.Control
                    className="border-end-0"
                    placeholder="Search Contracts"
                  />
                  <InputGroup.Text
                    className={`${styles.search__icon} border-start-0 bg-body`}
                  >
                    <i className="bi bi-search"></i>
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>
            <div className="d-flex justify-content-between flex-grow-1">
              <Button variant="link">
                {/* <span className="fw-bold">
                  <i className="bi bi-plus"></i> Save View
                </span> */}
              </Button>
              <Button variant="link text-decoration-none text-dark">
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
                    <span className="fw-bold">
                      <i className="bi bi-plus-circle-fill pe-1"></i>
                        Add Contracts
                    </span>
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="w-100">
                    <Dropdown.Item onClick={handleAddContract}>
                      Manually Add
                    </Dropdown.Item>
                    <Dropdown.Item href="#">Bulk Import</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>

              <div className="mx-2">
                <Dropdown>
                  <Dropdown.Toggle variant="primary" id="dropdown-toggle">
                    <span className="fw-bold mx-5">
                      Actions
                      <i className="bi bi-caret-down-fill ps-2"></i>
                    </span>
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="w-100">
                    <Dropdown.Item onClick={handleShowAddNoteModal}>
                      <i className="bi bi-file-text pe-2"></i>Add Note
                    </Dropdown.Item>
                    <Dropdown.Item href="#" className="text-danger">
                      <i className="bi bi-trash-fill pe-2"></i>Delete Organization
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>
          </div>
          <div>
            <AgGrid
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              rowData={rowData}
              enableRangeSelection={true}
              paginationPageSize={15}
            />
            <AddNoteModal
              show={showAddNoteModal}
              handleClose={handleCloseAddNoteModal}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
