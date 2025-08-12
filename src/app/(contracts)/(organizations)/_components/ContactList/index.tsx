import Search from "@/components/common/Forms/Search";
import styles from "./styles.module.css";
import { useCallback, useMemo, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import AddContact from "../AddContact";
import AgGrid from "@/components/common/AgGrid";
import {
  useDeleteContactMutation,
  useGetAllContactsQuery,
} from "@/store/features/api/apiSlice";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import { AgGridReact } from "ag-grid-react";
import ExportGridButton from "@/components/common/ExportGridButton";
import { SuppressKeyboardEventParams } from "ag-grid-community";

const Actions = (params: any) => {
  const { contactId, handleShowAddContact, handleShowDelete } = params.value;
  return (
    <>
      <Button
        id={`action-edit`}
        aria-label="Edit"
        className="py-0"
        variant="link"
        onClick={() => handleShowAddContact(contactId)}
      >
        <span aria-hidden="true" className="bi bi-pencil-fill text-dark"></span>
      </Button>
      <Button
        id={`action-delete`}
        aria-label="Delete"
        className="py-0"
        variant="link"
        onClick={() => handleShowDelete(contactId)}
      >
        <span aria-hidden="true" className="bi bi-trash-fill"></span>
      </Button>
    </>
  );
};

const ContactList = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const {
    data: contacts,
    isLoading,
    isError,
  } = useGetAllContactsQuery(partnerOrgId);
  const [deleteContact, { isLoading: isDeleting, isSuccess: isDeleted }] =
    useDeleteContactMutation();

  const [contactId, setContactId] = useState<string | null>();
  const [deleteArgs, setDeleteArgs] = useState({});

  const [searchText, setSearchText] = useState("");

  const [showAddContact, setShowAddContact] = useState(false);
  const handleCloseAddContact = () => {
    setContactId(null);
    setShowAddContact(false);
  };
  const handleShowAddContact = (id: string | null) => {
    setContactId(id);
    setShowAddContact(true);
  };

  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (contactId: string) => {
    setDeleteArgs({ partnerOrgId, contactId });
    setShowDelete(true);
  };

  const gridRef = useRef<AgGridReact>(null);
  const localStorageKey = "CONTACT-LIST";

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      filter: "agTextColumnFilter",
      // suppressMenu: true,
      minWidth: 200,
      headerClass: "contractHead",
      resizable: true,
      autoHeight: true,
      //suppressKeyboardEvent: true,
    }),
    []
  );

  const [columnDefs] = useState([
    {
      field: "title",
      headerName: "Title",
      hide: true, // This makes the column unchecked/hidden by default
      sortable: true,
      floatingFilter: true,
      filter: "agMultiColumnFilter",
    },
    {
      field: "firstName",
      headerName: "First Name",
      sortable: true,
      floatingFilter: true,
      filter: "agMultiColumnFilter",
    },
    {
      field: "lastName",
      headerName: "Last Name",
      sortable: true,
      floatingFilter: true,
      filter: "agMultiColumnFilter",
    },
    {
      field: "email",
      headerName: "Email",
      sortable: true,
      floatingFilter: true,
      filter: "agMultiColumnFilter",
    },
    {
      field: "jobTitle",
      headerName: "Job Title",
      sortable: true,
      floatingFilter: true,
      filter: "agMultiColumnFilter",
    },
    {
      field: "department",
      headerName: "Department",
      sortable: true,
      floatingFilter: true,
      filter: "agMultiColumnFilter",
    },
    {
      field: "actions",
      headerName: "Actions",
      cellRenderer: Actions,
      valueGetter: (params: any) => ({
        contactId: params.data?.guid,
        handleShowAddContact: handleShowAddContact,
        handleShowDelete: handleShowDelete,
      }),
      minWidth: 130,
    },
  ]);

  const handleSearchChange = (e: any) => {
    setSearchText(e.target.value);
  };

  const onColumnMoved = useCallback(() => {
    const columnState = gridRef.current?.api?.getColumnState();
    const filterState = gridRef.current?.api?.getFilterModel();

    const combinedState = {
      columnState,
      filterState,
    };

    localStorage.setItem(localStorageKey, JSON.stringify(combinedState));
  }, []);

  const onGridReady = useCallback((params: any) => {
    const savedState = localStorage.getItem(localStorageKey);
    if (savedState) {
      const { columnState, filterState } = JSON.parse(savedState);

      // Apply column state
      if (columnState) {
        params.api.applyColumnState({
          state: columnState,
          applyOrder: true, // Ensures column sequence is applied
        });
      }

      // Apply filter state
      if (filterState) {
        params.api.setFilterModel(filterState);
      }
    }
  }, []);

  const onFilterChanged = () => {
    onColumnMoved();
    gridRef?.current?.api?.refreshCells();
  };

  const onCSVExport = useCallback(() => {
    const gridApi = gridRef.current!.api;

    const visibleColumnKeys = gridApi
      .getAllDisplayedColumns()
      .map((col) => col.getColId())
      .filter((colId) => colId !== "actions");

    const params = {
      columnKeys: visibleColumnKeys,
      fileName: "contacts",
      processCellCallback: ({ value }: { value: any }) => value ?? "",
    };
    gridApi.exportDataAsCsv(params);
  }, []);

  const onExcelExport = useCallback(() => {
    const gridApi = gridRef.current!.api;

    const visibleColumnKeys = gridApi
      .getAllDisplayedColumns()
      .map((col) => col.getColId())
      .filter((colId) => colId !== "actions");

    const params = {
      columnKeys: visibleColumnKeys,
      fileName: "contacts",
      sheetName: "contacts",
      processCellCallback: ({ value }: { value: any }) => value ?? "",
    };
    gridApi.exportDataAsExcel(params);
  }, []);

  const onCellKeyDown = useCallback((params: any) => {
    if (params.event.key === "Tab" && params.colDef.field === "actions") {
      const buttons = params.eventPath[0].querySelectorAll(
        "button[id^='action']"
      );
      if (buttons.length > 0) {
        buttons[0].classList.add("focus-ring");
        buttons[0].tabIndex = 1;
        buttons[0].focus();
        buttons[0].addEventListener("keydown", (event: KeyboardEvent) => {
          if (event.key === "ArrowRight") {
            if (buttons[1]) {
              buttons[1].classList.add("focus-ring");
              buttons[1].tabIndex = 1;
              buttons[1].focus();
            } else if (buttons[0]) {
              buttons[0].classList.add("focus-ring");
              buttons[0].tabIndex = 1;
              buttons[0].focus();
            }
          } else if (event.key === "ArrowLeft") {
            if (buttons[1]) {
              buttons[1].classList.add("focus-ring");
              buttons[1].tabIndex = 1;
              buttons[1].focus();
            } else if (buttons[0]) {
              buttons[0].classList.add("focus-ring");
              buttons[0].tabIndex = 1;
              buttons[0].focus();
            }
          }
        });
      }
    }
  }, []);

  return (
    <div className="bg-body p-4 border-start border-end border-bottom rounded shadow">
      <div className="d-block d-sm-flex align-items-end justify-content-between">
        <div className="d-block d-sm-flex align-items-center justify-content-between mb-sm-0 mb-3">
          <Search
            placeholder="Search Contacts"
            handleSearchChange={handleSearchChange}
          />
        </div>
        <div className="d-flex align-items-center gap-2">
          <div>
            <ExportGridButton
              onCSVExport={onCSVExport}
              onExcelExport={onExcelExport}
            />
          </div>

          <div className="mx-2">
            <Button onClick={() => handleShowAddContact(null)}>
              <span className="fw-bold">
                <span aria-hidden="true" className="bi bi-plus pe-2"></span>
                Add Contact
              </span>
            </Button>
          </div>
        </div>
      </div>
      <div>
        {isLoading ? (
          <div className={styles.fetch__message}>Loading. Please wait...</div>
        ) : isError ? (
          <div className={styles.fetch__message}>
            Error fetching contacts. Please try again later.
          </div>
        ) : contacts?.data.length === 0 ? (
          <div className={styles.fetch__message}>No contacts found.</div>
        ) : (
          <AgGrid
            gridRef={gridRef}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            rowData={contacts?.data}
            paginationPageSize={20}
            quickFilterText={searchText}
            onCellKeyDown={onCellKeyDown}
            onGridReady={onGridReady}
            onSortChanged={onColumnMoved}
            onColumnVisible={onColumnMoved}
            onColumnPinned={onColumnMoved}
            onColumnResized={onColumnMoved}
            onColumnMoved={onColumnMoved}
            onColumnRowGroupChanged={onColumnMoved}
            onColumnValueChanged={onColumnMoved}
            onColumnPivotChanged={onColumnMoved}
            onColumnPivotModeChanged={onColumnMoved}
            onFilterChanged={onFilterChanged}
          />
        )}
      </div>
      <AddContact
        show={showAddContact}
        handleClose={handleCloseAddContact}
        partnerOrgId={partnerOrgId}
        contactId={contactId!}
      />
      <ConfirmDeletion
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDelete={deleteContact}
        deleteArgs={deleteArgs}
        isLoading={isDeleting}
        isSuccess={isDeleted}
        item="contact"
        title="Contacts"
        message="Contact Deleted"
        type="Contact"
      />
    </div>
  );
};

export default ContactList;
