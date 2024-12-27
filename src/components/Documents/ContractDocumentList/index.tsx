import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./styles.module.css";
import Search from "@/components/common/Forms/Search";
import {
  useDeleteConDocumentMutation,
  useGetConDocumentsQuery,
} from "@/store/features/api/apiSlice";
import { Button, Col, Dropdown, ListGroup, OverlayTrigger, Row, Tooltip } from "react-bootstrap";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import AddDocument from "../AddDocument";
import cookie from "@/lib/cookie";
import AgGrid from "@/components/common/AgGrid";
import { AgGridReact } from "ag-grid-react";
import { RowSelectionOptions } from "ag-grid-community";

const ContractDocumentList = ({ contractId }: { contractId: string }) => {
  const { orgId, userId, jwtToken } = cookie;
  const {
    data: documents,
    isLoading,
    isError,
  } = useGetConDocumentsQuery(contractId);
  const [rowData, setRowData] = useState<string | any>([{}]);
  const [searchText, setSearchText] = useState("");
  const [documentsIds, setDocumentsIds] = useState<string[]>();
  const [selectedDocument, setSelectedDocument] = useState<string | any>("");
  const [selectedDocumentRecord, setSelectedDocumentRecord] = useState<string | any>("");
  const [deleteDocument, { isLoading: isDeleting, isSuccess: isDeleted }] =
    useDeleteConDocumentMutation();
  const [searchResults, setSearchResults] = useState([]);
  const [deleteArgs, setDeleteArgs] = useState({});
  const [showDelete, setShowDelete] = useState(false);
  const [showAddDocument, setShowAddDocument] = useState(false);
  const gridRef = useRef<AgGridReact>(null);
  const handleCloseDelete = () => setShowDelete(false);
  const localStorageKey="CON-DOCUMENT-LIST"
  const handleShowDelete = (
    partnerOrgId: string,
    contractId: string,
    documentId: string
  ) => {
    setDeleteArgs({ partnerOrgId, contractId, documentId });
    setShowDelete(true);
  };

  useEffect(() => {
    if (documents) {
      setSearchResults(documents?.data.documents);
    }
  }, [documents]);

  useEffect(() => {
    if(selectedDocument){
      renderDocDownload(selectedDocument)
    }
  }, [selectedDocument]);

  const renderDocDownload = (selectedDocument:any) => {
    const fetchData = async () => {
      if (selectedDocument) {
        fetch(
          `${process.env.NEXT_PUBLIC_API_BASEURL}/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${selectedDocument?.partnerOrg?.guid}/contract/${selectedDocument?.contract?.guid}/documents/${selectedDocument?.guid}/download`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${jwtToken}`,
              orgId: orgId,
              userId: userId,
            },
          }
        )
          .then((response) => {
            if (!response.ok) {
              throw new Error("Network response was not ok");
            }
            return response.blob();
          })
          .then((blob) => {
            const fileType = blob.type.split("/");
            const downloadFileExt = fileType[1]; // Get the file extension
            const fileName = selectedDocument.name || `file.${downloadFileExt}`; // Get the file name from selectedDocument
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = fileName; // Use the actual file name
            document.body.appendChild(a);
            a.click(); // Trigger the download
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url); // Clean up the object URL
  
            setSelectedDocument(""); // Clear the selected document if necessary
          });
      }
    };
    fetchData();
  }

  const _mapOrgs = (data: any) => {
    let fileDownload = data?.name;
    let fileSize = data?.documentSize + " " + data?.documentSizetype;
    let associatedContract = data?.contract?.name;
    let dateUploaded = data?.metaData?.createDate;
    let guid = data?.guid;
    let selectedDocument = data;
    let document = {
      fileDownload,
      fileSize,
      associatedContract,
      dateUploaded,
      guid,
      selectedDocument,
    };
    return document;
  };

  const rowSelection = useMemo<
    RowSelectionOptions | "single" | "multiple"
  >(() => {
    return {
      mode: "multiRow",
      enableClickSelection:true,
    };
  }, []);
  
  const selectionColumnDef = useMemo(() => {
    return {
      sortable: false,
      resizable: false,
      minWidth: 55,
      width: 55,
      pinned: 'left',
      lockPinned: true,
      suppressFiltersToolPanel: true,
      suppressColumnsToolPanel: true,
      cellStyle: { height: "100%" }
    };
  }, []);


  const fileDownload = (params: any) => {
    const { fileDownload, fileSize } = params.data;
    let document: any = params?.data?.selectedDocument;

    const downloadDoc = (item:any) => {
      renderDocDownload(item)
    }
    return (
      <div className="d-flex align-items-center justify-content-start">
        <div className={`${styles.icon__container} me-2`}>
          <span>
            <span
              aria-hidden="true"
              className="bi bi-file-earmark-text-fill"
            ></span>
          </span>
        </div>
        <div className="d-flex flex-column justify-content-center lh-sm">
          <a
            onClick={() => downloadDoc(document)}
            rel="noreferrer"
            className={`${styles.file__name} me-2 mb-2`}
          >
            <span className="text-truncate">{fileDownload}</span>
            <span
              aria-hidden="true"
              className="bi bi-file-earmark-arrow-down-fill ps-2"
            ></span>
          </a>
          <span className={`${styles.file__size}`}>{fileSize}</span>
        </div>
      </div>
    );
  };

  const Actions = (params: any) => {
    let document = params?.data?.selectedDocument;
    return (
      <Button
        variant="outline-danger"
        onClick={() =>
          handleShowDelete(
            document.partnerOrg.guid,
            document?.contract?.guid,
            document.guid
          )
        }
        aria-label="delete document"
      >
        <span aria-hidden="true" className="bi bi-trash-fill"></span>
      </Button>
    );
  };

  const [columnDefs, setColumnDefs] = useState([
    // {
    //   headerCheckboxSelection: true,
    //   headerCheckboxSelectionFilteredOnly: true,
    //   showDisabledCheckboxes: true,
    //   checkboxSelection: (params: any) =>
    //       params.data.guid,
    //   suppressFiltersToolPanel: true,
    //   suppressColumnsToolPanel: true,
    //   suppressMovable: true,
    //   sortable: false,
    //   // suppressFilter: true,
    //   filter: null,
    //   floatingFilter: false,
    //   pinned: 'left',
    //   lockPosition: 'left',
    //   minWidth: 55,
    //   width: 55,
    //   resizable: false,
    //   // suppressMenu: true,
    //   enablePivot: false,
    //   cellStyle: { height: "100%" },
    // },
    {
      field: "fileDownload",
      headerName: "File Download",
      cellRenderer: fileDownload,
      // headerCheckboxSelection: true,
      // checkboxSelection: true,
      flex: 1,
      minWidth: 220,
      cellStyle: { justifyContent: "flex-start", fontWeight: "700" },
      getQuickFilterText: (params: any) => params.data.fileDownload,
      filter: 'agMultiColumnFilter'
    },
    {
      field: "associatedContract",
      headerName: "Associated Contract",
      cellStyle: { justifyContent: "flex-start" },
      filter: 'agMultiColumnFilter'
    },
    {
      field: "dateUploaded",
      headerName: "Date Uploaded",
      cellStyle: { justifyContent: "flex-start" },
      filter: 'agMultiColumnFilter'
    },
    {
      field: "actions",
      headerName: "Delete",
      cellRenderer: Actions,
      floatingFilter: false,
      cellStyle: { justifyContent: "flex-start" },
      valueGetter: (params: any) => ({
        documentId: params.data?.guid,
        documentContractId: params.data?.guid,
        handleShowDelete: handleShowDelete,
      }),
    }
  ])


  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      sortable: true,
      filter: "agTextColumnFilter",
      floatingFilter: true,
      // suppressMenu: true,
      minWidth: 200,
      autoHeight: true,
      cellStyle: { textAlign: "left" },
      resizable: true,
      headerClass: "contractHead"
    }), []
  );

  const onSelectionChanged = (event: any) => {
    const selectedDocs = event.api
      .getSelectedRows()
      .map((row: any) => row.guid);
    const selectedDocRecord = event.api
       .getSelectedRows()
       .map((row: any) => row)
    setDocumentsIds(selectedDocs);
    setSelectedDocumentRecord(selectedDocRecord)
  };

  const handleSearchChange = (e: any) => {
    if (!e.target.value) return setSearchResults(documents?.data.documents);
    const result = documents?.data.documents.filter((document: any) =>
      document.name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setSearchResults(result);
    setSearchText(e?.target?.value)
  };

  const handleShowAddDocument = () => {
    setShowAddDocument(true);
  };

  const handleCloseDocumentModal = () => {
    setShowAddDocument(!showAddDocument);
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

  useMemo(() => {
    if (documents?.data.documents) {
      setRowData(documents?.data.documents.map((data: any) => _mapOrgs(data)));
    }
  }, [documents?.data.documents]);

  const handleBulkDownload = () => {
    const fetchData = async () => {
      if (selectedDocumentRecord) {
        const documentBulkDownloadRequests = selectedDocumentRecord.map((document:any) => ({
          contractGuid: document?.selectedDocument?.contract.guid,
          documentGuid: document?.selectedDocument?.guid
        }));
        let partnerOrgId = selectedDocumentRecord?.[0]?.selectedDocument?.partnerOrg?.guid
        const requestBody = {
          "documentBulkDownloadRequests": documentBulkDownloadRequests
        };

        fetch(
          `${process.env.NEXT_PUBLIC_API_BASEURL}/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${partnerOrgId}/contract-documents/bulk-download`,
          {
            method: "POST",
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${jwtToken}`,
              orgId: orgId,
              userId: userId,
            },
            body: JSON.stringify(requestBody)
          }
        )
          .then((response) => {
            if (!response.ok) {
              throw new Error("Network response was not ok");
            }
            return response.blob();
          })
          .then((blob) => {
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "documents.zip"; // specify the filename you want for the zip file

            // Append the link to the body and trigger the download
            document.body.appendChild(a);
            a.click();

            // Clean up
            window.URL.revokeObjectURL(url);
        
            // Clear selected document
            setSelectedDocument("");
          });
      }
    };
    fetchData();
  }

  return (
    <section className="bg-body p-4 border-start border-end border-bottom rounded shadow">
      <div className="mb-4 d-xl-flex d-lg-flex d-sm-flex align-items-end justify-content-between">
        <Search
          placeholder="Search Documents"
          handleSearchChange={handleSearchChange}
        />
        <div className="d-xl-flex d-lg-flex d-sm-flex  align-items-center justify-content-evenly">
          <Dropdown className={`${styles.documentMenu}`}>
            <Dropdown.Toggle
              variant="outline-primary"
              id="dropdown-toggle"
            >
              <span className="fw-bold mx-4">
                Actions<span aria-hidden="true" className="bi bi-chevron-down ps-2"></span>
              </span>
            </Dropdown.Toggle>

            <Dropdown.Menu>
              {documentsIds?.length! > 1 ? (
                <Dropdown.Item
                  className={`text-dark ${styles.menuItem}`}
                  onClick={handleBulkDownload}
                  disabled={documentsIds?.length! <= 1}
                >
                  <span aria-hidden="true" className="bi bi-box-arrow-down pe-2"></span>Download
                </Dropdown.Item>
              ) : (
                <OverlayTrigger
                  delay={{ show: 250, hide: 400 }}
                  overlay={
                    <Tooltip>Select at least two document</Tooltip>
                  }
                >
                  <div>
                    <Dropdown.Item disabled className={`text-dark ${styles.menuItem}`}>
                      <span aria-hidden="true" className="bi bi-box-arrow-down pe-2"></span>Download
                    </Dropdown.Item>
                  </div>
                </OverlayTrigger>
              )}
            </Dropdown.Menu>
          </Dropdown>
          <Button onClick={() => handleShowAddDocument()}>
            <span className="fw-bold">
              <span aria-hidden="true" className="bi bi-plus pe-2"></span>
              Add Documents
            </span>
          </Button>
        </div>
      </div>
      {isLoading ? (
        <div className={styles.fetch__message}>Loading. Please wait...</div>
      ) : isError ? (
        <div className={styles.fetch__message}>
          Error fetching documents. Please try again later.
        </div>
      ) : documents?.data.documents.length === 0 ? (
        <div className={styles.fetch__message}>No documents found.</div>
      ) : (
        <>
          <AgGrid
            gridRef={gridRef}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            rowData={rowData}
            gridHeight={754}
            gridType="document"
            onSelectionChanged={onSelectionChanged}
            quickFilterText={searchText}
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
            rowSelection={rowSelection}
            selectionColumnDef={selectionColumnDef}
          />
        </>
      )}
      <ConfirmDeletion
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDelete={deleteDocument}
        deleteArgs={deleteArgs}
        isLoading={isDeleting}
        isSuccess={isDeleted}
        item="document"
        title="Documents"
        message="Document Deleted"
        type="Document"
      />
      <AddDocument
        show={showAddDocument}
        handleClose={handleCloseDocumentModal}
        contractId={contractId}
      />
    </section>
  );
};

export default ContractDocumentList;
