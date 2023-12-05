import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import Search from "@/components/common/Forms/Search";
import { useGetOrgDocumentsQuery } from "@/store/features/api/apiSlice";
import React, { useEffect, useState } from "react";
import { Button, Col, ListGroup, Row, Stack } from "react-bootstrap";

const DocumentList = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const { data: documents } = useGetOrgDocumentsQuery(partnerOrgId);

  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (documents) {
      setSearchResults(documents?.data.documents);
    }
  }, [documents]);

  const handleSearchChange = (e: any) => {
    if (!e.target.value) return setSearchResults(documents?.data.documents);
    const result = documents?.data.documents.filter((document: any) =>
      document.name.includes(e.target.value)
    );
    setSearchResults(result);
  };
  return (
    <section>
      <div className="d-flex align-items-end justify-content-between">
        <Search
          placeholder="Search Documents"
          handleSearchChange={handleSearchChange}
        />
        <div>
          <Button>
            <i className="bi bi-plus pe-1"></i>
            <span>Add Documents</span>
          </Button>
        </div>
      </div>
      <div className="my-4">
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
          {searchResults?.map((document: any) => {
            return (
              <ListGroup.Item
                className="border-start-0 border-end-0"
                key={document.guid}
              >
                <Row className="bg-body px-2 py-1 mb-1">
                  <Col className="d-flex align-items-center justify-content-start">
                    <div className={styles.icon__container}>
                      <span>
                        <i className="bi bi-file-earmark-text-fill"></i>
                      </span>
                    </div>
                    <div>
                      <div className={`${styles.file__name} mx-2 my-1`}>
                        <span>{document.name}</span>
                      </div>
                      <div className={`${styles.file__size} mx-2 my-1`}>
                        <span>0.00 MB</span>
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
                    <Button variant="outline-danger">
                      <i className="bi bi-trash-fill"></i>
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            );
          })}
        </ListGroup>
      </div>
    </section>
  );
};

export default DocumentList;

