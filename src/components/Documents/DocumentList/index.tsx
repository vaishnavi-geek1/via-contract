import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import Search from "@/components/common/Forms/Search";
import {
  useDeleteOrgDocumentMutation,
  useGetOrgDocumentsQuery,
} from "@/store/features/api/apiSlice";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Button, Col, Dropdown, ListGroup, Row } from "react-bootstrap";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import AddDocument from "../AddDocument";
import { Document } from "@/types/document";
import cookie from "@/lib/cookie";
import AgGrid from "@/components/common/AgGrid";
import { AgGridReact } from "ag-grid-react";

const DocumentList = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const {
    data: documents,
    isLoading,
    isError,
  } = useGetOrgDocumentsQuery(partnerOrgId);
  const { orgId, userId, jwtToken } = cookie;
  const [selectedDocument, setSelectedDocument] = useState<string | any>("");
  const [deleteDocument, { isLoading: isDeleting, isSuccess: isDeleted }] =
    useDeleteOrgDocumentMutation();

  const [searchResults, setSearchResults] = useState([]);

  const [deleteArgs, setDeleteArgs] = useState({});

  const [showDelete, setShowDelete] = useState(false);
  const [showAddDocument, setShowAddDocument] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (contractId: string, documentId: string) => {
    setDeleteArgs({ partnerOrgId, contractId, documentId });
    setShowDelete(true);
  };
  const [rowData, setRowData] = useState<string | any>([{}]);
  const gridRef = useRef<AgGridReact>(null);
  const [searchText, setSearchText] = useState("");
  

  useEffect(() => {
    if (documents) {
      setSearchResults(documents?.data.documents);
    }
  }, [documents]);

  useEffect(() => {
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
            let fileType = blob?.type?.split("/");
            let downloadFileExt = fileType?.[0] + "." + fileType?.[1];
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = downloadFileExt; // specify the filename you want
            document.body.appendChild(a);
            window.open(url);
            a.click();
            window.URL.revokeObjectURL(url);
            setSelectedDocument("");
          });
      }
    };
    fetchData();
  }, [selectedDocument]);

  const handleSearchChange = (e: any) => {
    if (!e.target.value) return setSearchResults(documents?.data.documents);
    const result = documents?.data.documents.filter((document: any) =>
      document.name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setSearchResults(result);
  };

  const handleCloseDocumentModal = () => {
    setShowAddDocument(!showAddDocument);
  };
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

  useMemo(() => {
    if (documents?.data.documents) {
      setRowData(documents?.data.documents.map((data: any) => _mapOrgs(data)));
    }
  }, [documents?.data.documents]);

  const fileDownload = (params: any) => {
    const { fileDownload, fileSize } = params.data;
    let document: any = params?.data?.selectedDocument;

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
            onClick={() => setSelectedDocument(document)}
            rel="noreferrer"
            //className={`${styles.file__name} me-2`}
            download
          >
            <span className="">{fileDownload}</span>
            <span
              aria-hidden="true"
              className="bi bi-file-earmark-arrow-down-fill ps-2"
            ></span>
          </a>
          {/* <div > */}
          <span>{fileSize}</span>
          {/* </div> */}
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
            // document.guid
          )
        }
        aria-label="delete document"
      >
        <i className="bi bi-trash-fill"></i>
      </Button>
    );
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "fileDownload",
      headerName: "File Download",
      cellRenderer: fileDownload,
      headerCheckboxSelection: true,
      checkboxSelection: true,
      cellStyle: { textAlign: "start", fontWeight: "700" },
      getQuickFilterText: (params: any) => params.data,
    },
    {
      field: "associatedContract",
      headerName: "Associated Contract",
      cellStyle: { textAlign: "center" },
    },
    {
      field: "dateUploaded",
      headerName: "Date Uploaded",
      cellStyle: { textAlign: "center" },
    },
    {
      field: "actions",
      headerName: "Delete",
      cellRenderer: Actions,
      cellStyle: { textAlign: "center" },
      valueGetter: (params: any) => ({
        documentId: params.data?.guid,
        documentContractId: params.data?.guid,
        handleShowDelete: handleShowDelete,
      }),
    },
  ]);

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      sortable: true,
      minWidth: 100,
      cellStyle: { textAlign: "left" },
      resizable: true,
    }),
    []
  );

  const onSelectionChanged = (event: any) => {
    const selectedDocs = event.api
      .getSelectedRows()
      .map((row: any) => row.guid);
    // setDocumentsIds(selectedDocs);
  };

  // const renderDocumentsView = (document: Document) => {
  //   return (
  //     <ListGroup.Item
  //       className="border-start-0 border-end-0"
  //       key={document.guid}
  //     >
  //       <Row className="bg-body px-2 py-1 mb-1">
  //         <Col className="d-flex align-items-center justify-content-start">
  //           <div className={`${styles.icon__container} me-2`}>
  //             <span>
  //               <i className="bi bi-file-earmark-text-fill"></i>
  //             </span>
  //           </div>
  //           <div>
  //             <a
  //               onClick={() => setSelectedDocument(document)}
  //               rel="noreferrer"
  //               className={`${styles.file__name} me-2 my-1`}
  //               download
  //             >
  //               <span className="">{document.name}</span>
  //               <span
  //                 aria-hidden="true"
  //                 className="bi bi-file-earmark-arrow-down-fill ps-2"
  //               ></span>
  //             </a>
  //             <div className={`${styles.file__size} mx-2 my-1`}>
  //               <span>
  //                 {document.documentSize} {document.documentSizetype}
  //               </span>
  //             </div>
  //           </div>
  //         </Col>
  //         <Col
  //           className={`${styles.contract__name} d-flex align-items-center justify-content-center`}
  //         >
  //           <span>{document.contract.name}</span>
  //         </Col>
  //         <Col
  //           className={`${styles.contract__name} d-flex align-items-center justify-content-center`}
  //         >
  //           <span>{document.metaData.createDate}</span>
  //         </Col>
  //         <Col className="d-flex align-items-center justify-content-end">
  //           <Button
  //             variant="outline-danger"
  //             aria-label="delete"
  //             onClick={() =>
  //               handleShowDelete(document.contract.guid, document.guid)
  //             }
  //           >
  //             <i className="bi bi-trash-fill"></i>
  //           </Button>
  //         </Col>
  //       </Row>
  //     </ListGroup.Item>
  //   );
  // };

  // const renderMobDocumentsView = (document: any) => {
  //   return (
  //     <ListGroup.Item className="rounded mb-3" key={document.guid}>
  //       <Row className="bg-body px-2 py-1 mb-1">
  //         <div
  //           className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2 py-2`}
  //         >
  //           <div className="d-flex align-items-center justify-content-start">
  //             <span>File Download</span>
  //           </div>
  //         </div>
  //         <Col className="d-flex align-items-center justify-content-start">
  //           <div className={`${styles.icon__container} me-2`}>
  //             <span>
  //               <i className="bi bi-file-earmark-text-fill"></i>
  //             </span>
  //           </div>
  //           <div>
  //             <a
  //               onClick={() => setSelectedDocument(document)}
  //               rel="noreferrer"
  //               className={`${styles.file__name} me-2 my-1`}
  //               download
  //             >
  //               <span className="">{document.name}</span>
  //               <span
  //                 aria-hidden="true"
  //                 className="bi bi-file-earmark-arrow-down-fill ps-2"
  //               ></span>
  //             </a>
  //             <div className={`${styles.file__size} mx-2 my-1`}>
  //               <span>
  //                 {document?.documentSize} {document?.documentSizetype}
  //               </span>
  //             </div>
  //           </div>
  //         </Col>
  //       </Row>
  //       <Row className="bg-body px-2 py-1 mb-1">
  //         <div
  //           className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2 py-2`}
  //         >
  //           <div className="d-flex align-items-center justify-content-start">
  //             <span>Associated Contract</span>
  //           </div>
  //         </div>
  //         <Col
  //           className={`${styles.contract__name} d-flex align-items-center justify-content-start`}
  //         >
  //           <span>{document.contract.name}</span>
  //         </Col>
  //       </Row>
  //       <Row className="bg-body px-2 py-1 mb-1">
  //         <div
  //           className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2 py-2`}
  //         >
  //           <div className="d-flex align-items-center justify-content-start">
  //             <span>Date Uploaded</span>
  //           </div>
  //         </div>
  //         <Col
  //           className={`${styles.contract__name} d-flex align-items-center justify-content-start`}
  //         >
  //           <span>{document.metaData.createDate}</span>
  //         </Col>
  //       </Row>
  //       <Row className="bg-body px-2 py-1 mb-1">
  //         <Col className="d-flex align-items-center justify-content-start">
  //           <Button
  //             variant="outline-danger"
  //             onClick={() =>
  //               handleShowDelete(document?.contract?.guid, document.guid)
  //             }
  //             aria-label="delete document"
  //           >
  //             <i className="bi bi-trash-fill"></i>
  //           </Button>
  //         </Col>
  //       </Row>
  //     </ListGroup.Item>
  //   );
  // };

  return (
    <section className="bg-body p-4 border-start border-end border-bottom rounded shadow">
      <div className="d-flex align-items-end justify-content-between">
        <Search
          placeholder="Search Documents"
          handleSearchChange={handleSearchChange}
        />
        <Dropdown className="ml-2">
          <Dropdown.Toggle variant="outline-secondary" id="dropdown-basic">
            Actions
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <>
              <Dropdown.Item className="text-dark" eventKey="action1">
                <span className="fw-bold">
                  <span aria-hidden="true" className="bi bi-plus pe-2"></span>
                  Add Documents
                </span>
              </Dropdown.Item>
              <Dropdown.Item className="text-dark" eventKey="action2">
                <span className="fw-bold">
                  <span
                    aria-hidden="true"
                    className="bi bi-box-arrow-down pe-2"
                  ></span>
                  Download
                </span>
              </Dropdown.Item>
            </>
          </Dropdown.Menu>
        </Dropdown>
      </div>
      {isLoading ? (
        <div className={styles.fetch__message}>Loading. Please wait...</div>
      ) : isError ? (
        <div className={styles.fetch__message}>
          Error fetching documents. Please try again later.
        </div>
      ) : searchResults.length === 0 ? (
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
          />
          {/* <div className="my-4 d-none d-md-block">
            <ListGroup>
              <ListGroup.Item className="border-top-0 border-start-0 border-end-0">
                <Row
                  className={`${nunito.className} ${styles.label__name} bg-body px-2 py-2`}
                >
                  <Col className="d-flex align-items-center justify-content-start">
                    <span>File Download</span>
                  </Col>
                  <Col className="d-flex align-items-center justify-content-center">
                    <span>Associated Contract</span>
                  </Col>
                  <Col className="d-flex align-items-center justify-content-center">
                    <span>Date Uploaded</span>
                  </Col>
                  <Col className="d-flex align-items-center justify-content-end">
                    <span>Delete</span>
                  </Col>
                </Row>
              </ListGroup.Item>
              {searchResults?.map((document: Document) => {
                return <>{renderDocumentsView(document)}</>;
              })}
            </ListGroup>
          </div> */}
          {/* <div className="my-4 d-block d-md-none">
            <ListGroup>
              {searchResults?.map((document: any) => {
                return <>{renderMobDocumentsView(document)}</>;
              })}
            </ListGroup>
          </div> */}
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
        contractId={partnerOrgId}
      />
    </section>
  );
};

export default DocumentList;
