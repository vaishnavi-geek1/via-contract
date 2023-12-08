import Search from "@/components/common/Forms/Search";
import {
  Button,
  Dropdown,
  Form,
} from "react-bootstrap";
import styles from "./styles.module.css";
import { useState ,useMemo, useRef, useCallback} from "react";
import AgGrid from "../common/AgGrid";
import { useDeleteStudentMutation, useGetStudentQuery, useGetStudentsQuery } from "@/store/features/api/apiSlice";
import AddStudent from "../Students/AddStudent";
import { AgGridReact } from "ag-grid-react";
import ConfirmDeletion from "../common/ConfirmDeletion";

const Actions = (params: any) => {
  const { studentId, handleShowStudentSec, handleShowDelete } = params.value;
  return (
    <>
      <Button variant="" onClick={() => handleShowStudentSec(studentId)}>
        <i className="bi bi-pencil-fill pe-2"></i>
      </Button>
      <Button variant="" onClick={() => handleShowDelete(studentId)}>
        <i className="bi bi-trash-fill"></i>
      </Button>
    </>
  );
};

const ExchangeBalance = ({ contractId }: { contractId: string }) => {
  const [showAddStudent, setAddStudent] = useState(false);
  const [studentId, setStudentId] = useState<string | null>();
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [rowData, setRowData] = useState([{}]);
  const [searchText, setSearchText] = useState("");
  const gridRef = useRef<AgGridReact>(null);
  const { data: studentsData } = useGetStudentsQuery(contractId);
  const { data: student } = useGetStudentQuery({ contractId, studentId });
  console.log(student,'student')
  const [
    deleteStudent,
    { isLoading: isStudentDeleting, isSuccess: isStudentDeleted },
  ] = useDeleteStudentMutation();
  const [deleteArgs, setDeleteArgs] = useState({});

  const _mapOrgs = (data: any) => {
    let studentName =
      data?.studentInfo?.firstName +
      " " +
      data?.studentInfo?.lastName;
    let studentId =
      data?.studentInfo?.studentId
    let email = data?.studentInfo?.email;
    let date = data?.metaData?.createDate;
    let addedBy = data?.studentEntrySource?.sourceName
    let balanceType = data?.balanceType
    let guid = data?.guid
    let exchange = {
      studentName,
      studentId,
      email,
      balanceType,
      date,
      addedBy,
      guid
    };

    return exchange;
  };
  const [columnDefs, setColumnDefs] = useState([
      {
        field: "studentName",
        headerName: "Student Name",
        cellRenderer: 'First Last',
        headerCheckboxSelection: true,
        checkboxSelection: true,
        cellStyle: { textAlign: "start" },
        headerClass: "contractHead"
      },
      { 
        field: "studentId", 
        headerName: "Student ID",
        cellStyle: { textAlign: "start" },
        headerClass: "contractHead"
      },
      { field: "email", headerName: "Email",cellStyle: { textAlign: "start" },headerClass: "contractHead"},
      { field: "balanceType", headerName: "Balance Type" ,cellStyle: { textAlign: "start"},headerClass: "contractHead"},
      { field: "date", headerName: "Date Added",cellStyle: { textAlign: "start" },headerClass: "contractHead",cellRenderer: 'test'},
      { field: "addedBy", headerName: "Added By",cellStyle: { textAlign: "start" },headerClass: "contractHead",cellRenderer: 'test1'},
      {
        field: "actions",
        headerName: "Actions",
        cellRenderer: Actions,
        valueGetter: (params: any) => ({
          studentId: params.data?.guid,
          handleShowStudentSec: handleShowStudentSec,
          handleShowDelete: handleShowDelete,
        }),
      },
    ]);

  useMemo(() => {
    if (studentsData?.data) {
      setRowData(studentsData?.data?.exchangeStudentList.map((data: any) => _mapOrgs(data)));
    }
  }, [studentsData?.data]);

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
  
  const handleSearchChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const handleShowStudentSec = (id: string | null) => {
    setStudentId(id)
    setAddStudent(true);
  }

  const handleCloseStudentSec = () => {
    setStudentId(null)
    setAddStudent(false);
  }

  const handleShowDelete = (studentId: string) => {
    setDeleteArgs({ contractId, studentId });
    setShowDelete(true);
  };

  const onExport = useCallback(() => {
    gridRef.current!.api.exportDataAsCsv();
  }, []);

  return (
    <section>
      <div className="d-xl-flex d-lg-flex align-items-end justify-content-between">
        <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between">
          <Search
            placeholder="Search Balances"
            handleSearchChange={handleSearchChange}
          />
        </div>
        <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between">
          <div>
            <Button variant="link">
              {/* <span className="fw-bold">
                <i className="bi bi-plus"></i> Save View
              </span> */}
            </Button>
            <Button variant="link text-decoration-none text-dark" onClick={onExport}>
              <i className="bi bi-cloud-download-fill"></i>
            </Button>
          </div>
          {/* <div className="mx-2">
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
          </div> */}

            <AddStudent
              show={showAddStudent}
              handleClose={handleCloseStudentSec}
              contractId={contractId}
              studentId={studentId!}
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
                    <Dropdown.Item onClick={() => handleShowStudentSec(null)}>
                      Add Students
                    </Dropdown.Item>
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
        quickFilterText={searchText}
      />

      <ConfirmDeletion
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDelete={deleteStudent}
        deleteArgs={deleteArgs}
        isLoading={isStudentDeleting}
        isSuccess={isStudentDeleted}
        item="student"
        title="student"
        message="Student Deleted"
      />
    </section>
  );
};

export default ExchangeBalance;
