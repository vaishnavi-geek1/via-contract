import { nunito } from "@/app/fonts";
import styles from "../OrgSidebar/styles.module.css";
import Link from "next/link";
import React, { useState } from "react";
import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { useGetPartnerOrgDetailsQuery } from "@/store/features/api/apiSlice";
import ManageTagsOffcanvas from "@/components/Tags/ManageTagsOffcanvas";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import { Tag } from "@/types/tag";
import TagComponent from "@/components/Tags/TagComponent";

const OrgInfoMobile = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const { data: partnerOrg } = useGetPartnerOrgDetailsQuery(partnerOrgId);

  const [extended, setExtended] = useState(false);
  const [showManageTags, setShowManageTags] = useState(false);
  const handleShowManageTags = (val: boolean) => {
    setShowManageTags(val);
  };
  const handleCloseManageTags = () => setShowManageTags(false);
  return (
    <div className="d-block d-lg-none my-4">
      <Card className="shadow rounded-4 border-0">
        <Card.Body className="p-4">
          <div>
            <div className="d-flex justify-content-between">
              <div className={`${nunito.className} mb-2`}>
                <span className={styles.label}>Partner Organization</span>
                <h4 className="mx-0 px-0">{partnerOrg?.data.orgName}</h4>
              </div>
              <div className="d-flex align-items-start justify-content-end mb-3">
                <Link
                  className={styles.edit__details__btn}
                  href={{
                    pathname: `/organizations/${partnerOrgId}`,
                    query: { tab: "org-details" },
                  }}
                >
                  <span aria-hidden="true" className="bi bi-pencil"></span>
                </Link>
              </div>
            </div>

            {partnerOrg?.data.website && extended ? (
              <div className="d-flex flex-column mb-3">
                <span className={`${nunito.className} ${styles.label}`}>
                  Website
                </span>
                <span>
                  <span aria-hidden="true" className="bi bi-link pe-2"></span>
                  <Link target="_blank" href={`${partnerOrg?.data.website}`}>
                    {partnerOrg?.data.website}
                  </Link>
                  <span aria-hidden="true" className="bi bi-box-arrow-up-right ps-2"></span>
                </span>
              </div>
            ) : (
              ""
            )}
            {partnerOrg?.data.selectedPrimaryContactResponse.guid &&
              extended ? (
              <div>
                <span className={`${nunito.className} ${styles.label}`}>
                  Organization Primary Contact
                </span>
                <div className="d-flex align-items-start">
                  <span aria-hidden="true" className="bi bi-person-circle pe-2"></span>
                  <div className={`${styles.contact__name} ${styles.text__wrap} d-flex flex-column`}>
                    <span>
                      {
                        partnerOrg?.data?.selectedPrimaryContactResponse
                          ?.title
                      }{" "}
                      {
                        partnerOrg?.data.selectedPrimaryContactResponse
                          .firstName
                      }{" "}
                      {partnerOrg?.data.selectedPrimaryContactResponse.lastName}
                    </span>
                    <span>
                      {partnerOrg?.data.selectedPrimaryContactResponse.jobTitle}
                    </span>
                    <Link
                      target="_blank"
                      href={`mailto:${partnerOrg?.data.selectedPrimaryContactResponse.email}`}
                    >
                      <span className={styles.text__wrap}>
                        {partnerOrg?.data.selectedPrimaryContactResponse.email}
                      </span>
                    </Link>
                    <span className="mb-3">
                      {
                        partnerOrg?.data.selectedPrimaryContactResponse
                          .contactNumber
                      }
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {extended && (
                  <div className="mb-2">
                    No primary contact associated with this organization
                  </div>
                )}
              </>
            )}
            <div className="text-center">
              {partnerOrg?.data.numberOfContacts > 0 && extended ? (
                <Link
                  href={{
                    pathname: `/organizations/${partnerOrgId}`,
                    query: { tab: "contacts" },
                  }}
                  className="fw-bold"
                >
                  {`+ ${partnerOrg?.data.numberOfContacts} more`}
                </Link>
              ) : (
                ""
              )}
            </div>
          </div>
          {extended && (
            <div className="pt-4 mt-2 border-top">
              <div className="d-flex">
                <span>Assigned To:</span>
              </div>
              <span>
                {partnerOrg?.data?.assignedTo ? (
                  partnerOrg?.data?.assignedTo?.firstName.length > 1
                    ? `${partnerOrg?.data?.assignedTo?.email} (${partnerOrg?.data?.assignedTo?.firstName} ${partnerOrg?.data?.assignedTo?.lastName})`
                    : `${partnerOrg?.data?.assignedTo?.email}`
                ) : (
                  <span>NA</span>
                )}
              </span>
            </div>
          )}
          {extended && (
            <div className="my-3">
              {partnerOrg?.data.selectedTagResponseList.tagResponseDTOList
                .length > 0 && (
                  <Form.Group className="mb-3">
                    <div className="d-flex">
                      <Form.Label>Organization Tags</Form.Label>
                      <TooltipOverlay placement="top" content="Categorize the organization for internal sorting and reference." />
                    </div>
                    <Row>
                      {partnerOrg?.data.selectedTagResponseList.tagResponseDTOList.map(
                        (tag: Tag) => {
                          return (
                            <Col xs="auto" key={tag.guid} className="m-1">
                              <TagComponent
                                name={tag.name}
                                emoji={tag.tagEmoji}
                                bgHexCode={tag.tagColor.bgHexCode}
                                fontHexCode={tag.tagColor.fontHexCode}
                              />
                              {/* <div className={styles.tag__desc}>{tag.description}</div> */}
                            </Col>
                          );
                        }
                      )}
                    </Row>
                  </Form.Group>
                )}
              <div className="border rounded d-flex justify-content-center mb-3">
                <Button
                  variant="link"
                  onClick={() => handleShowManageTags(true)}
                >
                  <span>Manage Tags</span>
                </Button>
              </div>
              {partnerOrg?.data.addressResponseDTO && (
                <div>
                  <span className={`${nunito.className} ${styles.label}`}>
                    Address
                  </span>
                  <div className="d-flex flex-column">
                    <span>{partnerOrg?.data.addressResponseDTO.address1}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.address2}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.city}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.state}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.country}</span>
                  </div>
                </div>
              )}
            </div>
          )}
          <div className="text-center">
            <Button
              variant="link"
              className={`${nunito.className} ${styles.view__more__btn}`}
              onClick={() => setExtended(!extended)}
            >
              <span>
                {!extended ? "View More" : "View Less"}
                {!extended ? (
                  <span aria-hidden="true" className="bi bi-chevron-down ps-2"></span>
                ) : (
                  <span aria-hidden="true" className="bi bi-chevron-up ps-2"></span>
                )}
              </span>
            </Button>
          </div>
        </Card.Body>
      </Card>
      <ManageTagsOffcanvas
        show={showManageTags}
        handleClose={handleCloseManageTags}
        handleShow={handleShowManageTags}
      />
    </div>
  );
};

export default OrgInfoMobile;
