import Search from "@/components/common/Forms/Search";
import {
  Button,
  Dropdown,
  Form,
} from "react-bootstrap";
import styles from "./styles.module.css";
import { useState ,useMemo, useRef, useCallback} from "react";
import AgGrid from "../common/AgGrid";
import { useDeleteStudentMutation, useGetStudentsQuery } from "@/store/features/api/apiSlice";
import AddStudent from "../Students/AddStudent";
import { AgGridReact } from "ag-grid-react";
import ConfirmDeletion from "../common/ConfirmDeletion";
import ExportGridButton from "../common/ExportGridButton";
import { useRouter } from "next/navigation";

const Actions = (params: any) => {
  const { studentId, handleShowStudentSec, handleShowDelete } = params.value;
  return (
    <>
      <Button className={`${styles.icons} px-0`} variant="" onClick={() => handleShowStudentSec(studentId)}>
        <span aria-hidden="true" className="bi bi-pencil-fill"></span>
      </Button>
      <Button className={`${styles.icons}`} variant="" onClick={() => handleShowDelete(studentId)}>
        <span aria-hidden="true" className="bi bi-trash-fill"></span>
      </Button>
    </>
  );
};

const ExchangeBalance = ({ contractId }: { contractId: string }) => {
  const router = useRouter();
  const [showAddStudent, setAddStudent] = useState(false);
  const [studentId, setStudentId] = useState<string | null>();
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const [rowData, setRowData] = useState([{}]);
  const [searchText, setSearchText] = useState("");
  const gridRef = useRef<AgGridReact>(null);
  const { data: studentsData, isLoading, isError } = useGetStudentsQuery(contractId);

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
      data?.studentInfo?.studentId;
    let primaryMajor = data?.studentInfo?.primaryMajor;
    let primaryMinor = data?.studentInfo?.primaryMinor;
    let gpa = data?.studentInfo?.gpa;
    let homeCampus = data?.studentInfo?.homeCampus;
    let email = data?.studentInfo?.email;
    let date = data?.metaData?.createDate;
    let addedBy = data?.studentEntrySource?.sourceName
    let balanceType = data?.balanceType?.name
    let balanceValue = data?.balanceValue?.value
    let guid = data?.guid
    let exchange = {
      studentName,
      studentId,
      primaryMajor,
      primaryMinor,
      gpa,
      homeCampus,
      email,
      balanceType,
      balanceValue,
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
      cellStyle: { textAlign: "start" },
      floatingFilter: true,
      headerClass: "contractHead"
    },
    { 
      field: "studentId", 
      headerName: "Student ID",
      cellStyle: { textAlign: "start" },
      floatingFilter: true,
      hide: true,
      headerClass: "contractHead"
    },
    { 
      field: "guid", 
      headerName: "Contract ID",
      cellStyle: { textAlign: "start" },
      floatingFilter: true,
      hide: true,
      headerClass: "contractHead"
    },
    { 
      field: "primaryMajor", 
      headerName: "Primary Major",
      cellStyle: { textAlign: "start" },
      floatingFilter: true,
      hide: true,
      headerClass: "contractHead"
    },
    { 
      field: "primaryMinor", 
      headerName: "Primary Minor",
      cellStyle: { textAlign: "start" },
      floatingFilter: true,
      hide: true,
      headerClass: "contractHead"
    },
    { 
      field: "gpa", 
      headerName: "GPA",
      cellStyle: { textAlign: "start" },
      floatingFilter: true,
      hide: true,
      headerClass: "contractHead"
    },
    { 
      field: "homeCampus", 
      headerName: "Home Campus",
      cellStyle: { textAlign: "start" },
      floatingFilter: true,
      hide: true,
      headerClass: "contractHead"
    },
    { field: "email", headerName: "Email",cellStyle: { textAlign: "start" },floatingFilter: true, headerClass: "contractHead"},
    { field: "balanceType", headerName: "Balance Type" ,cellStyle: { textAlign: "start"},floatingFilter: true, headerClass: "contractHead"},
    { field: "balanceValue", headerName: "Balance Value" ,cellStyle: { textAlign: "start"},floatingFilter: true, headerClass: "contractHead"},
    { field: "date", headerName: "Date Added",cellStyle: { textAlign: "start" },floatingFilter: true, headerClass: "contractHead",cellRenderer: 'test'},
    { field: "addedBy", headerName: "Added By",cellStyle: { textAlign: "start" },floatingFilter: true, headerClass: "contractHead",cellRenderer: 'test1'},
    {
      field: "actions",
      headerName: "Actions",
      cellRenderer: Actions,
      floatingFilter: false,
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
      suppressMenu: true,
      minWidth: 100,
      cellStyle: { textAlign: "center" },
      resizable: true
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
    setStudentId(studentId)
    const data = {
      guid: [studentId]
    }
    setDeleteArgs({ contractId, data });
    setShowDelete(true);
  };

  const onCSVExport = useCallback(() => {
    const params = {
      fileName: "students.csv",
      columnKeys: ["studentName", "studentId", "guid", "primaryMajor", "primaryMinor", "gpa", "homeCampus", "email", "balanceType", "balanceValue", "date","addedBy"],
    };
    gridRef.current!.api.exportDataAsCsv(params);
  }, []);

  const onExcelExport = useCallback(() => {
    const documentName = "Your Document Name";
    const params = {
      fileName: `${documentName}.xlsx`,
      columnKeys: ["studentName", "studentId", "guid", "primaryMajor", "primaryMinor", "gpa", "homeCampus", "email", "balanceType", "balanceValue", "date","addedBy"],
    };
    gridRef.current!.api.exportDataAsExcel(params);
  }, []);

  const handleBulkAddStudents = () => {
    router.push(`/contracts/${contractId}/bulk-add-students`);
  };

  return (
    <section className="bg-body py-4 rounded-3 bg-white content-container p-3 shadow">
      <div className="d-xl-flex d-lg-flex align-items-end justify-content-between">
        <div className="d-xl-flex d-lg-flex align-items-center justify-content-between">
          <Search
            placeholder="Search Balances"
            handleSearchChange={handleSearchChange}
          />
        </div>
        <div className="d-xl-flex d-lg-flex align-items-center justify-content-between">
            <ExportGridButton
              onCSVExport={onCSVExport}
              onExcelExport={onExcelExport}
            />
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
                      <span aria-hidden="true" className="bi bi-plus pe-2"></span>
                        Add Student
                    </span>
                  </Dropdown.Toggle>
                  <Dropdown.Menu className="w-100">
                    <Dropdown.Item className={`text-dark ${styles.menuItem}`} onClick={() => handleShowStudentSec(null)}>
                      <span>Add Student</span>
                    </Dropdown.Item>
                    <Dropdown.Item className={`text-dark ${styles.menuItem}`} onClick={handleBulkAddStudents}><span>Bulk Add</span></Dropdown.Item>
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
            Error fetching students. Please try again later.
          </div>
        ) : studentsData?.data.length === 0 ? (
          <div className={styles.fetch__message}>
            No Students found.
          </div>
        ) : (
          <AgGrid
            gridRef={gridRef}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            rowData={rowData}
            enableRangeSelection={true}
            paginationPageSize={20}
            quickFilterText={searchText}
          />
        )}
        </div>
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
        type="Student"
      />
    </section>
  );
};

export default ExchangeBalance;
