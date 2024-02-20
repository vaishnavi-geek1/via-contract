import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import Search from "@/components/common/Forms/Search";
import {
  useDeleteOrgDocumentMutation,
  useGetConDocumentsQuery,
  useGetDownloadDocumentsQuery,
  useLazyGetDownloadDocumentsQuery
} from "@/store/features/api/apiSlice";
import React, { useEffect, useState } from "react";
import { Button, Col, ListGroup, Row } from "react-bootstrap";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import AddDocument from "../AddDocument";
import cookie from "@/lib/cookie";

const ContractDocumentList = ({
  contractId
}: {
  contractId: string;
}) => {
  const { orgId,userId,jwtToken } = cookie;
  const { data: documents ,isLoading, isError, } = useGetConDocumentsQuery(contractId);
  const [ selectedDocument, setSelectedDocument ] = useState<string | any>('')
  const [ downloadDocument ] =   useLazyGetDownloadDocumentsQuery();
  const [deleteDocument, { isLoading: isDeleting, isSuccess: isDeleted }] =
    useDeleteOrgDocumentMutation();

  const [searchResults, setSearchResults] = useState([]);

  const [deleteArgs, setDeleteArgs] = useState({});

  const [showDelete, setShowDelete] = useState(false);
  const [showAddDocument, setShowAddDocument] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (partnerOrgId:string, contractId: string, documentId: string) => {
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
        fetch(`https://ms-api.via-trm-staging.com/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${selectedDocument?.partnerOrg?.guid}/contract/${selectedDocument?.contract?.guid}/documents/${selectedDocument?.guid}/download`, {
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
          a.click();
          window.URL.revokeObjectURL(url);
          setSelectedDocument('')
        })
        .catch(error => {
          console.error('There has been a problem with your fetch operation:', error);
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

  const handleShowAddDocument = () => {
    setShowAddDocument(true);
  };

  const handleCloseDocumentModal = () => {
    setShowAddDocument(!showAddDocument);
  };

  const renderDocumentsView = (document: any) => {
    return (
      <ListGroup.Item
        className="border-start-0 border-end-0 "
        key={document.guid}
      >
        <Row className="bg-body px-2 py-1 mb-1">
          <Col className="d-flex align-items-center justify-content-start">
            <div className={`${styles.icon__container} me-2`}>
              <span>
                <span aria-hidden="true" className="bi bi-file-earmark-text-fill"></span>
              </span>
            </div>
            <div>
              <a
                // href={`https://ms-api.via-trm-staging.com/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${document?.partnerOrg?.guid}/contract/${document?.contract?.guid}/documents/${document?.guid}/download`}
                target="_blank"
                onClick={() => setSelectedDocument(document)}
                rel="noreferrer"
                className={`${styles.file__name} me-2 my-1`}
                download
              >
                <span className="">{document.name}</span>
                <span aria-hidden="true" className="bi bi-file-earmark-arrow-down-fill ps-2"></span>
              </a>
              <div className={`${styles.file__size} mx-2 my-1`}>
                <span>{document?.documentSize} {document?.documentSizetype}</span>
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
                handleShowDelete(document.partnerOrg.guid,document?.contract?.guid, document.guid)
              }
            >
              <span aria-hidden="true" className="bi bi-trash-fill"></span>
            </Button>
          </Col>
        </Row>
      </ListGroup.Item>
    );
  };

  const renderMobDocumentsView = (document: any) => {
    return  <ListGroup.Item
        className="border-start-0 border-end-0 "
        key={document.guid}
      >
        <Row className="bg-body px-2 py-1 mb-1">
          <div className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2 py-2`}>
            <div className="d-flex align-items-center justify-content-start">
              <span>File Download</span>
            </div>
          </div>
          <Col className="d-flex align-items-center justify-content-start">
            <div className={`${styles.icon__container} me-2`}>
              <span>
                <span aria-hidden="true" className="bi bi-file-earmark-text-fill"></span>
              </span>
            </div>
            <div>
              <a
                // href={`https://ms-api.via-trm-staging.com/cms/contracts/v1/admin-orgs/${orgId}/partner-orgs/${document?.partnerOrg?.guid}/contract/${document?.contract?.guid}/documents/${document?.guid}/download`}
                target="_blank"
                onClick={() => setSelectedDocument(document)}
                rel="noreferrer"
                className={`${styles.file__name} me-2 my-1`}
                download
              >
                <span className="">{document.name}</span>
                <span aria-hidden="true" className="bi bi-file-earmark-arrow-down-fill ps-2"></span>
              </a>
              <div className={`${styles.file__size} mx-2 my-1`}>
                <span>{document?.documentSize} {document?.documentSizetype}</span>
              </div>
            </div>
          </Col>
        </Row>
        <Row className="bg-body px-2 py-1 mb-1">
          <div className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2 py-2`}>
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
          <div className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2 py-2`}>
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
              aria-label="delete document"
              onClick={() =>
                handleShowDelete(document.partnerOrg.guid,document?.contract?.guid, document.guid)
              }
            >
              <span aria-hidden="true" className="bi bi-trash-fill"></span>
            </Button>
          </Col>
        </Row>
      </ListGroup.Item>
  }

  return (
    <section className="bg-body p-4 border-start border-end border-bottom rounded shadow">
      <div className="mb-4 d-xl-flex d-lg-flex d-sm-flex align-items-end justify-content-between">
        <Search
          placeholder="Search Documents"
          handleSearchChange={handleSearchChange}
        />
          <Button onClick={() => handleShowAddDocument()}>
            <span className="fw-bold">
              <span aria-hidden="true" className="bi bi-plus pe-2"></span>
              Add Documents
            </span>
        </Button>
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
          <div className="my-4 d-none d-md-block">
            <ListGroup>
              <ListGroup.Item className="border-top-0 border-start-0 border-end-0">
                <Row
                  className={`${nunito.className} ${styles.label__name} ${styles.documentHead} bg-body px-2 py-2`}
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
              {searchResults?.map((document: any) => {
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
        contractId={contractId}
      />
    </section>
  );
};

export default ContractDocumentList;
