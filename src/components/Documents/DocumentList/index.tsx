import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import Search from "@/components/common/Forms/Search";
import {
  useDeleteOrgDocumentMutation,
  useGetOrgDocumentsQuery,
} from "@/store/features/api/apiSlice";
import React, { useEffect, useState } from "react";
import { Button, Col, ListGroup, Row } from "react-bootstrap";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import AddDocument from "../AddDocument";
import { Document } from "@/types/document";
import cookie from "@/lib/cookie";

const DocumentList = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const {
    data: documents,
    isLoading,
    isError,
  } = useGetOrgDocumentsQuery(partnerOrgId);
  const { orgId, userId, jwtToken } = cookie;
  const [ selectedDocument, setSelectedDocument ] = useState<string | any>('')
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

  useEffect(() => {
    if (documents) {
      setSearchResults(documents?.data.documents);
    }
  }, [documents]);

  useEffect(() => {
    const fetchData = async () => {
      if (selectedDocument) {
        fetch(`${process.env.NEXT_PUBLIC_API_BASEURL}/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${selectedDocument?.partnerOrg?.guid}/contract/${selectedDocument?.contract?.guid}/documents/${selectedDocument?.guid}/download`, {
          method: 'GET',
          headers: {
            "Authorization": `Bearer ${jwtToken}`,
            "orgId": orgId,
            "userId": userId
          }
        })
        .then(response => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.blob();
        })
        .then(blob => {
          let fileType = blob?.type?.split('/')
          let downloadFileExt = fileType?.[0]+'.'+fileType?.[1]
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = downloadFileExt; // specify the filename you want
          document.body.appendChild(a);
          window.open(url)
          a.click();
          window.URL.revokeObjectURL(url);
          setSelectedDocument('')
        })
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

  const renderDocumentsView = (document: Document) => {
    return (
      <ListGroup.Item
        className="border-start-0 border-end-0"
        key={document.guid}
      >
        <Row className="bg-body px-2 py-1 mb-1">
          <Col className="d-flex align-items-center justify-content-start">
            <div className={`${styles.icon__container} me-2`}>
              <span>
                <i className="bi bi-file-earmark-text-fill"></i>
              </span>
            </div>
            <div>
              <a
                onClick={() => setSelectedDocument(document)}
                rel="noreferrer"
                className={`${styles.file__name} me-2 my-1`}
                download
              >
                <span className="">{document.name}</span>
                <span aria-hidden="true" className="bi bi-file-earmark-arrow-down-fill ps-2"></span>
              </a>
              <div className={`${styles.file__size} mx-2 my-1`}>
                <span>
                  {document.documentSize} {document.documentSizetype}
                </span>
              </div>
            </div>
          </Col>
          <Col
            className={`${styles.contract__name} d-flex align-items-center justify-content-center`}
          >
            <span>{document.contract.name}</span>
          </Col>
          <Col
            className={`${styles.contract__name} d-flex align-items-center justify-content-center`}
          >
            <span>{document.metaData.createDate}</span>
          </Col>
          <Col className="d-flex align-items-center justify-content-end">
            <Button
              variant="outline-danger"
              aria-label="delete"
              onClick={() =>
                handleShowDelete(document.contract.guid, document.guid)
              }
            >
              <i className="bi bi-trash-fill"></i>
            </Button>
          </Col>
        </Row>
      </ListGroup.Item>
    );
  };

  const renderMobDocumentsView = (document: any) => {
    return (
      <ListGroup.Item
        className="rounded mb-3"
        key={document.guid}
      >
        <Row className="bg-body px-2 py-1 mb-1">
          <div
            className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2 py-2`}
          >
            <div className="d-flex align-items-center justify-content-start">
              <span>File Download</span>
            </div>
          </div>
          <Col className="d-flex align-items-center justify-content-start">
            <div className={`${styles.icon__container} me-2`}>
              <span>
                <i className="bi bi-file-earmark-text-fill"></i>
              </span>
            </div>
            <div>
              <a
                onClick={() => setSelectedDocument(document)}
                rel="noreferrer"
                className={`${styles.file__name} me-2 my-1`}
                download
              >
                <span className="">{document.name}</span>
                <span aria-hidden="true" className="bi bi-file-earmark-arrow-down-fill ps-2"></span>
              </a>
              <div className={`${styles.file__size} mx-2 my-1`}>
                <span>
                  {document?.documentSize} {document?.documentSizetype}
                </span>
              </div>
            </div>
          </Col>
        </Row>
        <Row className="bg-body px-2 py-1 mb-1">
          <div
            className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2 py-2`}
          >
            <div className="d-flex align-items-center justify-content-start">
              <span>Associated Contract</span>
            </div>
          </div>
          <Col
            className={`${styles.contract__name} d-flex align-items-center justify-content-start`}
          >
            <span>{document.contract.name}</span>
          </Col>
        </Row>
        <Row className="bg-body px-2 py-1 mb-1">
          <div
            className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2 py-2`}
          >
            <div className="d-flex align-items-center justify-content-start">
              <span>Date Uploaded</span>
            </div>
          </div>
          <Col
            className={`${styles.contract__name} d-flex align-items-center justify-content-start`}
          >
            <span>{document.metaData.createDate}</span>
          </Col>
        </Row>
        <Row className="bg-body px-2 py-1 mb-1">
          <Col className="d-flex align-items-center justify-content-start">
            <Button
              variant="outline-danger"
              onClick={() =>
                handleShowDelete(document?.contract?.guid, document.guid)
              }
              aria-label="delete document"
            >
              <i className="bi bi-trash-fill"></i>
            </Button>
          </Col>
        </Row>
      </ListGroup.Item>
    );
  };

  return (
    <section className="bg-body p-4 border-start border-end border-bottom rounded shadow">
      <div className="d-flex align-items-end justify-content-between">
        <Search
          placeholder="Search Documents"
          handleSearchChange={handleSearchChange}
        />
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
          <div className="my-4 d-none d-md-block">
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
          </div>
          <div className="my-4 d-block d-md-none">
            <ListGroup>
              {searchResults?.map((document: any) => {
                return <>{renderMobDocumentsView(document)}</>;
              })}
            </ListGroup>
          </div>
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
