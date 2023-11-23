"use client";
import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { Button, Dropdown, Form, InputGroup } from "react-bootstrap";
import AgGrid from "@/components/common/AgGrid";
import { useMemo, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import CreateOrgOffCanvas from "../_components/CreateOrgOffCanvas";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import AddNoteModal from "@/components/Notes/AddNoteModal";

const PartnerOrganization = (params: any) => {
  return <Link href="#">Organization Name</Link>;
};

const Page = () => {
  const [showCreateOrg, setShowCreateOrg] = useState(false);
  const handleCloseCreateOrg = () => setShowCreateOrg(false);
  const handleShowCreateOrg = () => setShowCreateOrg(true);

  const [showConfirmDeletion, setShowConfirmDeletion] = useState(false);
  const handleCloseConfirmDeletion = () => setShowConfirmDeletion(false);
  const handleShowConfirmDeletion = () => setShowConfirmDeletion(true);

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
      field: "partnerOrganization",
      headerName: "Partner Organization",
      cellRenderer: PartnerOrganization,
      headerCheckboxSelection: true,
      checkboxSelection: true,
      cellStyle: { textAlign: "start", fontWeight: "700" },
    },
    { field: "contactType", headerName: "Contact Type" },
    { field: "primaryContact", headerName: "Primary Contact" },
    { field: "assignedTo", headerName: "Assigned To" },
    { field: "activeCotracts", headerName: "Active Contracts" },
  ]);

  const [rowData, setRowData] = useState([
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
    {
      contactType: "Exchange",
      primaryContact: "Full Name",
      assignedTo: "Full Name",
      activeCotracts: "1",
    },
  ]);

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container-fluid px-4 w-100 bg-light">
        <div className="mt-5">
          <h1 className={`${nunito.className} ${styles.page__title}`}>
            Partner Organizations
          </h1>
          <span className="">
            View, filter and manage contractual relationships with
            organizations.
          </span>
          <span className="text-primary"> Learn More</span>
        </div>
        <div className="mt-5">
          <div className="d-xl-flex d-lg-flex align-items-end justify-content-between">
            <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between">
              <Form.Group>
                <Form.Label>Search</Form.Label>
                <InputGroup>
                  <Form.Control
                    className="border-end-0"
                    placeholder="Search Organizations"
                  />
                  <InputGroup.Text
                    className={`${styles.search__icon} border-start-0 bg-body`}
                  >
                    <i className="bi bi-search"></i>
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>
              <Form.Group className="ms-lg-3">
                <Form.Label>Quick Views</Form.Label>
                <Form.Select>
                  <option>All Partner Organizations</option>
                </Form.Select>
              </Form.Group>
            </div>
            <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between">
              <div>
                <Button variant="link text-decoration-none text-dark">
                  <i className="bi bi-cloud-download-fill"></i>
                </Button>
              </div>
              <div className="mx-2">
                <Dropdown className="mb-2 mb-sm-0 mb-xxl-0">
                  <Dropdown.Toggle
                    variant="outline-primary"
                    id="dropdown-toggle"
                  >
                    <span className="fw-bold">
                      <i className="bi bi-plus-circle-fill pe-1"></i>
                      Create Organization
                    </span>
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="w-100">
                    <Dropdown.Item onClick={() => handleShowCreateOrg()}>
                      Manually Add
                    </Dropdown.Item>
                    <Dropdown.Item href="#">Bulk Import</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>

              <CreateOrgOffCanvas
                show={showCreateOrg}
                handleClose={handleCloseCreateOrg}
              />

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
                    <Dropdown.Item
                      className="text-danger"
                      onClick={handleShowConfirmDeletion}
                    >
                      <i className="bi bi-trash-fill pe-2"></i>Delete
                      Organization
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
          </div>
          <AddNoteModal
            show={showAddNoteModal}
            handleClose={handleCloseAddNoteModal}
          />
          <ConfirmDeletion
            show={showConfirmDeletion}
            handleClose={handleCloseConfirmDeletion}
          />
        </div>
      </div>
    </div>
  );
};

export default Page;
