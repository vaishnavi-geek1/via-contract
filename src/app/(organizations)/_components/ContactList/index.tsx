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
      <Button className="py-0" variant="link" onClick={() => handleShowAddContact(contactId)}>
        <i className="bi bi-pencil-fill text-dark"></i>
      </Button>
      <Button className="py-0" variant="link" onClick={() => handleShowDelete(contactId)}>
        <i className="bi bi-trash-fill"></i>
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

  function suppressNavigation(params: SuppressKeyboardEventParams) {
  // var KEY_A = 'A';
  // var KEY_C = 'C';
  // var KEY_V = 'V';
  // var KEY_D = 'D';
  // var KEY_PAGE_UP = 'PageUp';
  // var KEY_PAGE_DOWN = 'PageDown';
  var KEY_TAB = 'Tab';
  // var KEY_LEFT = 'ArrowLeft';
  // var KEY_UP = 'ArrowUp';
  // var KEY_RIGHT = 'ArrowRight';
  // var KEY_DOWN = 'ArrowDown';
  // var KEY_F2 = 'F2';
  // var KEY_BACKSPACE = 'Backspace';
  // var KEY_ESCAPE = 'Escape';
  // var KEY_SPACE = ' ';
  // var KEY_DELETE = 'Delete';
  // var KEY_PAGE_HOME = 'Home';
  // var KEY_PAGE_END = 'End';
  var event = params.event;
  var key = event.key;
  var keysToSuppress = [
    // KEY_PAGE_UP,
    // KEY_PAGE_DOWN,
    KEY_TAB,
    // KEY_F2,
    // KEY_ESCAPE,
  ];
  // var editingKeys = [
  //   KEY_LEFT,
  //   KEY_RIGHT,
  //   KEY_UP,
  //   KEY_DOWN,
  //   KEY_BACKSPACE,
  //   KEY_DELETE,
  //   KEY_SPACE,
  //   KEY_PAGE_HOME,
  //   KEY_PAGE_END,
  // ];
  // if (event.ctrlKey || event.metaKey) {
  //   keysToSuppress.push(KEY_A);
  //   keysToSuppress.push(KEY_V);
  //   keysToSuppress.push(KEY_C);
  //   keysToSuppress.push(KEY_D);
  // }
  // if (!params.editing) {
  //   keysToSuppress = keysToSuppress.concat(editingKeys);
  // }
  // if (
  //   params.column.getId() === 'actions' &&
  //   (key === KEY_UP || key === KEY_DOWN)
  // ) {
  //   return false;
  // }
  var suppress = keysToSuppress.some(function (suppressedKey) {
    return suppressedKey === key || key.toUpperCase() === suppressedKey;
  });
  return suppress;
}

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      filter: "agTextColumnFilter",
      suppressMenu: true,
      minWidth: 100,
      headerClass: "contractHead",
      resizable: true,
      suppressKeyboardEvent: true,
    }),
    []
  );

  const [columnDefs] = useState([
    {
      field: "firstName",
      headerName: "First Name",
      sortable: true,
      floatingFilter: true,
    },
    {
      field: "lastName",
      headerName: "Last Name",
      sortable: true,
      floatingFilter: true,
    },
    {
      field: "email",
      headerName: "Email",
      sortable: true,
      floatingFilter: true,
    },
    {
      field: "jobTitle",
      headerName: "Job Title",
      sortable: true,
      floatingFilter: true,
    },
    {
      field: "department",
      headerName: "Department",
      sortable: true,
      floatingFilter: true,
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

  const onCSVExport = useCallback(() => {
    const params = {
      columnKeys: ["firstName", "lastName", "email", "jobTitle", "department"],
      fileName: "contacts.csv",
    };
    gridRef.current!.api.exportDataAsCsv(params);
  }, []);

  const onExcelExport = useCallback(() => {
    const params = {
      columnKeys: ["firstName", "lastName", "email", "jobTitle", "department"],
      fileName: "contacts.xlsx",
    };
    gridRef.current!.api.exportDataAsExcel(params);
  }, []);

  return (
    <div className="my-3">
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
                <i className="bi bi-plus pe-2"></i>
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
            paginationPageSize={15}
            quickFilterText={searchText}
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
