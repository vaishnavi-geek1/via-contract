"use client";
import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import {
  Button,
  Dropdown,
  Form,
  InputGroup,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import AgGrid from "@/components/common/AgGrid";
import { useMemo, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import CreateOrgOffCanvas from "../_components/CreateOrgOffCanvas";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import AddNoteModal from "@/components/Notes/AddNoteModal";
import { useGetPartnerOrgsQuery } from "@/store/features/api/apiSlice";
import Search from "@/components/common/Forms/Search";

const PartnerOrganization = (params: any) => {
  const { orgId, orgName } = params.value;
  return <Link href={`/organizations/${orgId}`}>{orgName}</Link>;
};

const Page = () => {
  const { data: orgs, isError } = useGetPartnerOrgsQuery(null);

  const [orgResponse, setOrgResponse] = useState();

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
      field: "orgName",
      headerName: "Partner Organization",
      cellRenderer: PartnerOrganization,
      valueGetter: (params: any) => ({
        orgId: params.data?.guid,
        orgName: params.data?.orgName,
      }),
      headerCheckboxSelection: true,
      checkboxSelection: true,
      cellStyle: { textAlign: "start", fontWeight: "700" },
    },
    { field: "contractType" },
    { field: "primaryContact", headerName: "Primary Contact" },
    { field: "assignedTo", headerName: "Assigned To" },
    { field: "activeCotracts", headerName: "Active Contracts" },
  ]);

  const onSelectionChanged = (event: any) => {
    setOrgResponse(event.api.getSelectedRows());
  };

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
              <Search placeholder="Search Organizations"/>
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
                    {orgResponse ? (
                      <Dropdown.Item
                        onClick={handleShowAddNoteModal}
                        disabled={!orgResponse}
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
              rowData={orgs?.data}
              enableRangeSelection={true}
              onSelectionChanged={onSelectionChanged}
              paginationPageSize={15}
            />
          </div>
          <AddNoteModal
            show={showAddNoteModal}
            handleClose={handleCloseAddNoteModal}
            orgResponse={orgResponse}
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
