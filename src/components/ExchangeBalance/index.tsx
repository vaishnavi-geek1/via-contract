import Search from "@/components/common/Forms/Search";
import {
  Button,
  Dropdown,
  Form,
} from "react-bootstrap";
import styles from "./styles.module.css";
import { useState ,useMemo, useRef, useCallback, useEffect} from "react";
import AgGrid from "../common/AgGrid";
import { useDeleteStudentMutation, useGetStudentQuery, useGetStudentsQuery } from "@/store/features/api/apiSlice";
import AddStudent from "../Students/AddStudent";
import { AgGridReact } from "ag-grid-react";
import ConfirmDeletion from "../common/ConfirmDeletion";
import ExportGridButton from "../common/ExportGridButton";
import { ProcessCellForExportParams } from "ag-grid-community";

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
      data?.studentInfo?.studentId
    let email = data?.studentInfo?.email;
    let date = data?.metaData?.createDate;
    let addedBy = data?.studentEntrySource?.sourceName
    let balanceType = data?.balanceType?.name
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
    setStudentId(studentId)
    const data = {
      guid: [studentId]
    }
    setDeleteArgs({ contractId, data });
    setShowDelete(true);
  };

  const onCSVExport = useCallback(() => {
    gridRef.current!.api.exportDataAsCsv({
      processCellCallback: (params: ProcessCellForExportParams) => {
        const { value, column } = params;
        const finalValue =
          column.getColDef().headerName !== "Actions"
            ? value
            : '';
        return finalValue === undefined || null ? "" : finalValue;
      },
    });
  }, []);

  const onExcelExport = useCallback(() => {
    gridRef.current!.api.exportDataAsExcel({
      processCellCallback: (params: ProcessCellForExportParams) => {
        const { value, column } = params;
        const finalValue =
          column.getColDef().headerName !== "Actions"
            ? value
            : '';
        return finalValue === undefined || null ? "" : finalValue;
      },
    });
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
                  <Dropdown.Toggle variant="primary" id="dropdown-toggle" onClick={() => handleShowStudentSec(null)}>
                    <span className="fw-bold">
                      <i className="bi bi-plus pe-2"></i>
                        Add Students
                    </span>
                  </Dropdown.Toggle>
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
            paginationPageSize={15}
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
      />
    </section>
  );
};

export default ExchangeBalance;
