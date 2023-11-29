"use client";
import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import {
  Breadcrumb,
  Button,
  Dropdown,
  Form,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import AgGrid from "@/components/common/AgGrid";
import { useMemo, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import CreateOrganization from "@/components/Organizations/CreateOrganization";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import AddNoteModal from "@/components/Notes/AddNoteModal";
import { useGetPartnerOrgsQuery } from "@/store/features/api/apiSlice";
import Search from "@/components/common/Forms/Search";

const PartnerOrganization = (params: any) => {
  const { orgId, orgName } = params.value;
  console.log(orgId, orgName)
  return (
    <Link
      href={{
        pathname: `/organizations/${orgId}`,
        query: { tab: "contracts" },
      }}
    >
      {orgName}
    </Link>
  );
};

const Page = () => {
  const { data: orgs } = useGetPartnerOrgsQuery(null);

  const [orgResponse, setOrgResponse] = useState();

  const [showCreateOrg, setShowCreateOrg] = useState(false);
  const handleCloseCreateOrg = () => setShowCreateOrg(false);
  const handleShowCreateOrg = () => setShowCreateOrg(true);

  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const handleCloseAddNoteModal = () => setShowAddNoteModal(false);
  const handleShowAddNoteModal = () => setShowAddNoteModal(true);

  const [searchTerm, setSearchTerm] = useState("");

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

  const _mapOrgs = (data: any) => {
    let contractTypeSet = new Set();
    data?.partnerOrganizationContractResponseDTO.listOfPartnerOrganizationContracts.map(
      (contract: any) => {
        contractTypeSet.add(contract.contractType);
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

  console.log(orgs?.data.map((data: any) => _mapOrgs(data)))

  const columnDefs = useMemo(() => {
    return [
      {
        field: "orgName",
        headerName: "Partner Organization",
        cellRenderer: PartnerOrganization,
        valueGetter: (params: any) => ({
          orgId: params.data?.orgId,
          orgName: params.data?.orgName,
        }),
        headerCheckboxSelection: true,
        checkboxSelection: true,
        cellStyle: { textAlign: "start", fontWeight: "700" },
      },
      { field: "activeContractTypes", headerName: "Active Contract Types" },
      { field: "primaryContact", headerName: "Primary Contact" },
      { field: "assignedTo", headerName: "Assigned To" },
      { field: "activeContracts", headerName: "Active Contracts" },
    ];
  }, []);

  const onSelectionChanged = (event: any) => {
    const selectedOrgs = event.api.getSelectedRows();
    setOrgResponse(selectedOrgs);
  };

  return (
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
                setSearchTerm={setSearchTerm}
              />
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
                    <span className="fw-bold mx-4">
                      <i className="bi bi-chevron-down pe-2"></i>Actions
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
            <AgGrid
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              rowData={orgs?.data.map((data: any) => _mapOrgs(data))}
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
        </div>
      </div>
    </main>
  );
};

export default Page;
