import Search from "@/components/common/Forms/Search";
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  Dropdown,
  Form,
} from "react-bootstrap";
import styles from "./styles.module.css";
import { useState ,useMemo, useRef} from "react";
import AgGrid from "../common/AgGrid";
import Link from "next/link";
import { useGetConDetailsQuery } from "@/store/features/api/apiSlice";
import AddStudent from "../Students/AddStudent";
import { AgGridReact } from "ag-grid-react";

const ExchangeBalance = ({ contractId }: { contractId: string }) => {
  const { data: contractData } = useGetConDetailsQuery(contractId);
  const [showAddStudent, setAddStudent] = useState(false);
  const handleCloseStudentSec = () => setAddStudent(false);
  const handleShowStudentSec = () => setAddStudent(true);

  const [columnDefs, setColumnDefs] = useState([
      {
        field: "contractName",
        headerName: "Student Name",
        cellRenderer: 'First Last',
        headerCheckboxSelection: true,
        checkboxSelection: true,
        cellStyle: { textAlign: "start", fontWeight: "700" },
        headerClass: "contractHead"
      },
      { 
        field: "partnerOrganization", 
        headerName: "Student ID",
        cellRenderer: '2132',
        cellStyle: { textAlign: "start", fontWeight: "700" },
        headerClass: "contractHead"
      },
      { field: "contactType", headerName: "Email",cellStyle: { textAlign: "start" },headerClass: "contractHead"},
      { field: "assignedTo", headerName: "Balance Type" ,cellStyle: { textAlign: "start"},headerClass: "contractHead"},
      { field: "status", headerName: "Date Added",cellStyle: { textAlign: "start" },headerClass: "contractHead",cellRenderer: 'test'},
      { field: "status", headerName: "Added By",cellStyle: { textAlign: "start" },headerClass: "contractHead",cellRenderer: 'test1'}
  ]);

  const gridRef = useRef<AgGridReact>(null);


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

  
  const handleSearchChange = (e: any) => {
    console.log('213')
  };

  const handleFilterChange = (e: any) => {
    console.log('select')
  };

  const handleShowAddNoteModal = () => {

  }

  const handleAddContract = () => {

  }

  return (
    <section>
      <div className="d-xl-flex d-lg-flex align-items-end justify-content-between">
        <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between">
          <Search
            placeholder="Search Balances"
            handleSearchChange={handleSearchChange}
          />
          <Form.Group
            className={`${styles.contract__type__container} mb-0 d-none d-sm-block`}
          >
            <Form.Label>Quick Views</Form.Label>
            <Form.Select defaultValue={"all"} onChange={handleFilterChange}>
              <option value="all">Current Tracking Period</option>
            </Form.Select>
          </Form.Group>
        </div>
        <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between">
          <div>
            <Button variant="link">
              {/* <span className="fw-bold">
                <i className="bi bi-plus"></i> Save View
              </span> */}
            </Button>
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
                  <Dropdown.Item
                    onClick={handleShowAddNoteModal}
                    
                  >
                    <i className="bi bi-file-text pe-2"></i>Add Note
                  </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            </div>

            <AddStudent
              show={showAddStudent}
              handleClose={handleCloseStudentSec}
            />
              <div className="mx-2">
                <Dropdown>
                  <Dropdown.Toggle variant="primary" id="dropdown-toggle">
                    <span className="fw-bold">
                      <i className="bi bi-plus pe-2"></i>
                        Add Students
                    </span>
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="w-100">
                    <Dropdown.Item onClick={() => handleShowStudentSec()}>
                      Add Students
                    </Dropdown.Item>
                    <Dropdown.Item href="#">Bulk Add</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
          </div>
      </div>
      <AgGrid
        gridRef={gridRef}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        rowData={rowData}
        enableRangeSelection={true}
        paginationPageSize={15}
      />
    </section>
  );
};

export default ExchangeBalance;
