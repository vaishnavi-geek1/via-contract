"use client";

import { Button, Card, Col, Form, Row } from "react-bootstrap";
import styles from "./styles.module.css";
import { nunito } from "@/app/fonts";
import Link from "next/link";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import { useForm } from "react-hook-form";
import { useGetPartnerOrgDetailsQuery } from "@/store/features/api/apiSlice";
import TagsMultiSelect from "@/components/Tags/TagsMultiSelect";
import TagComponent from "@/components/Tags/TagComponent";
import { Tag } from "@/types/tag";
import { useState } from "react";
import ManageTagsOffcanvas from "@/components/Tags/ManageTagsOffcanvas";
import { useRouter } from "next/navigation";

type PropType = {
  partnerOrgId: string;
};

const OrgSidebar = ({ partnerOrgId }: PropType) => {
  const router = useRouter();
  const { data: partnerOrg } = useGetPartnerOrgDetailsQuery(partnerOrgId);
  const [showManageTags, setShowManageTags] = useState(false);
  const handleShowManageTags = (val: boolean) => {
    setShowManageTags(val);
  };

  const handleCloseManageTags = () => setShowManageTags(false);
  return (
    <aside className={`${styles.sidebar} d-none d-lg-block mb-4 h-100`}>
      <div className="h-100">
        <div className="p-4">
          <Button
            variant="outline-primary"
            onClick={() => router.push("/organizations")}
          >
            <span aria-hidden="true" className="bi bi-chevron-left pe-1"></span>
            <span className="fw-bold">Back to Organizations</span>
          </Button>
        </div>
        <div className="px-3 py-4 border-top border-bottom">
          <Card className="shadow rounded-4 border-0">
            <Card.Body className="p-4">
              <div className="d-flex align-items-start justify-content-end mb-3">
                <Link
                  className={styles.edit__details__btn}
                  href={{
                    pathname: `/organizations/${partnerOrgId}`,
                    query: { tab: "org-details" },
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="bi bi-pencil-fill pe-2"
                  ></span>
                  <span>Edit Details</span>
                </Link>
              </div>
              <div>
                <div className={`${nunito.className} mb-3`}>
                  <span className={styles.label}>Partner Organization</span>
                  <h4 className="mx-0 px-0">{partnerOrg?.data.orgName}</h4>
                </div>
                {partnerOrg?.data.website && (
                  <div className="d-flex flex-column mb-3">
                    <span className={`${nunito.className} ${styles.label}`}>
                      Website
                    </span>
                    <span>
                      <span
                        aria-hidden="true"
                        className="bi bi-link pe-2"
                      ></span>
                      <Link target="_blank" href={`${partnerOrg?.data.website}`}>
                        {partnerOrg?.data.website}
                      </Link>
                      <span
                        aria-hidden="true"
                        className="bi bi-box-arrow-up-right ps-2"
                      ></span>
                    </span>
                  </div>
                )}

                {partnerOrg?.data.otherUrl && (
                  <div className="d-flex flex-column mb-3">
                    <span className={`${nunito.className} ${styles.label}`}>
                      Other URL
                    </span>
                    <span>
                      <span
                        aria-hidden="true"
                        className="bi bi-link pe-2"
                      ></span>
                      <Link target="_blank" href={`${partnerOrg?.data.otherUrl}`}>
                        {partnerOrg?.data.otherUrl}
                      </Link>
                      <span
                        aria-hidden="true"
                        className="bi bi-box-arrow-up-right ps-2"
                      ></span>
                    </span>
                  </div>
                )}

                {partnerOrg?.data.selectedPrimaryContactResponse.guid ? (
                  <div>
                    <span className={`${nunito.className} ${styles.label}`}>
                      Organization Primary Contact
                    </span>
                    <div className="d-flex align-items-start">
                      <span
                        aria-hidden="true"
                        className="bi bi-person-circle pe-2"
                      ></span>
                      <div
                        className={`${styles.contact__name} ${styles.text__wrap} d-flex flex-column`}
                      >
                        <span>
                          {
                            partnerOrg?.data?.selectedPrimaryContactResponse
                              ?.title
                          }{" "}
                          {
                            partnerOrg?.data?.selectedPrimaryContactResponse
                              ?.firstName
                          }{" "}
                          {
                            partnerOrg?.data?.selectedPrimaryContactResponse
                              ?.lastName
                          }
                        </span>
                        <span>
                          {
                            partnerOrg?.data.selectedPrimaryContactResponse
                              .jobTitle
                          }
                        </span>
                        <Link
                          target="_blank"
                          href={`mailto:${partnerOrg?.data.selectedPrimaryContactResponse.email}`}
                        >
                          <span className={styles.text__wrap}>
                            {
                              partnerOrg?.data.selectedPrimaryContactResponse
                                .email
                            }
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
                  <div className="mb-2">
                    No primary contact associated with this organization
                  </div>
                )}
                {partnerOrg?.data.numberOfContacts > 0 && (
                  <Link
                    href={{
                      pathname: `/organizations/${partnerOrgId}`,
                      query: { tab: "contacts" },
                    }}
                    className="fw-bold ps-4"
                  >
                    {`+ ${partnerOrg?.data.numberOfContacts} more`}
                  </Link>
                )}
              </div>
            </Card.Body>
          </Card>
          <div className="px-2 pt-4 mt-2">
            <div className="d-flex">
              <span>Assigned To:</span>
            </div>
            <span>
              {partnerOrg?.data?.assignedTo ? (
                partnerOrg?.data?.assignedTo?.firstName.length > 1 ? (
                  `${partnerOrg?.data?.assignedTo?.email} (${partnerOrg?.data?.assignedTo?.firstName} ${partnerOrg?.data?.assignedTo?.lastName})`
                ) : (
                  `${partnerOrg?.data?.assignedTo?.email}`
                )
              ) : (
                <span>NA</span>
              )}
            </span>
          </div>
        </div>
        <div className="p-4">
          {partnerOrg?.data.selectedTagResponseList.tagResponseDTOList.length >
            0 && (
            <div className="mb-3">
              <div className="mb-2">
                <span>Organization Tags</span>
              </div>
              <Row>
                {partnerOrg?.data?.selectedTagResponseList.tagResponseDTOList.map(
                  (tag: Tag) => {
                    return (
                      <Col md="auto" key={tag.guid} className="m-1">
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
            </div>
          )}
          <div className="border rounded d-flex justify-content-center mb-3">
            <Button variant="link" onClick={() => handleShowManageTags(true)}>
              <span>Manage Tags</span>
            </Button>
          </div>
          {partnerOrg?.data.addressResponseDTO && (
            <div className={`${styles.text__wrap} mb-2`}>
              <span className={`${nunito.className} ${styles.label}`}>
                Physical Address
              </span>
              <div className="d-flex flex-column">
                {partnerOrg?.data.addressResponseDTO.physicalAddress1 ||
                partnerOrg?.data.addressResponseDTO.physicalAddress2 ||
                partnerOrg?.data.addressResponseDTO.physicalAddressCity ||
                partnerOrg?.data.addressResponseDTO.physicalAddressState ||
                partnerOrg?.data.addressResponseDTO.physicalAddressCountry ? (
                  <>
                    <span>{partnerOrg?.data.addressResponseDTO.physicalAddress1}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.physicalAddress2}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.physicalAddressCity}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.physicalAddressState}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.physicalAddressCountry}</span>
                  </>
                ) : (
                  `NA`
                )}
              </div>
            </div>
          )}

          {partnerOrg?.data.addressResponseDTO && (
            <div className={`${styles.text__wrap} mb-2`}>
              <span className={`${nunito.className} ${styles.label}`}>
                Mailing Address
              </span>
              <div className="d-flex flex-column">
                {partnerOrg?.data.addressResponseDTO.mailingAddress1 ||
                partnerOrg?.data.addressResponseDTO.mailingAddress2 ||
                partnerOrg?.data.addressResponseDTO.mailingAddressCity ||
                partnerOrg?.data.addressResponseDTO.mailingAddressState ||
                partnerOrg?.data.addressResponseDTO.mailingAddressCountry ? (
                  <>
                    <span>{partnerOrg?.data.addressResponseDTO.mailingAddress1}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.mailingAddress2}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.mailingAddressCity}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.mailingAddressState}</span>
                    <span>{partnerOrg?.data.addressResponseDTO.mailingAddressCountry}</span>
                  </>
                ) : (
                  `NA`
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      <ManageTagsOffcanvas
        show={showManageTags}
        handleClose={handleCloseManageTags}
        handleShow={handleShowManageTags}
      />
    </aside>
  );
};

export default OrgSidebar;
