"use client";

import { Button, Card, Form } from "react-bootstrap";
import styles from "./styles.module.css";
import { nunito } from "@/app/fonts";
import Link from "next/link";
import Image from "next/image";
import PartnerOrgLogo from "public/via-logo.png";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import { Controller, useForm } from "react-hook-form";
import MultiSelect from "@/components/common/Forms/MultiSelect";
import {
  useGetAllAssigneesQuery,
  useGetAllTagsQuery,
  useGetPartnerOrgDetailsQuery,
} from "@/store/features/api/apiSlice";
import Select from "react-select";
import TagsMultiSelect from "@/components/TagsMultiSelect";

type PropType = {
  partnerOrgId: string;
};

const OrgSidebar = ({ partnerOrgId }: PropType) => {
  const { data: partnerOrg } = useGetPartnerOrgDetailsQuery(partnerOrgId);
  const { data: tags } = useGetAllTagsQuery([]);
  const { data: assignees } = useGetAllAssigneesQuery([]);

  const AssigneeList = assignees?.data.adminContactPersons.map(
    (assignee: any) => ({
      value: assignee.guid,
      label: `${assignee.firstName} ${assignee.lastName}`,
    })
  );

  const AssignedTo = {
    value: partnerOrg?.data.assignedTo.guid,
    label: `${partnerOrg?.data.assignedTo.firstName} ${partnerOrg?.data.assignedTo.lastName}`,
  };

  const TagList = tags?.data.tags.map((tag: any) => ({
    value: tag.guid,
    label: tag.name,
  }));

  const {
    control,
    formState: { errors, isSubmitSuccessful },
    handleSubmit,
    register,
  } = useForm();
  return (
    <aside className={`${styles.sidebar} d-none d-lg-block mb-4 h-100`}>
      <div className="h-100">
        <div className="p-4">
          <Button variant="outline-primary" href="/organizations">
            <i className="bi bi-chevron-left pe-1"></i>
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
                  <i className="bi bi-pencil-fill pe-2"></i>
                  <span>Edit Details</span>
                </Link>
              </div>
              <div>
                <div className={`${nunito.className} mb-3`}>
                  <span className={styles.label}>Partner Organization</span>
                  <h4 className="mx-0 px-0">{partnerOrg?.data.orgName}</h4>
                </div>
                <div className="d-flex flex-column mb-3">
                  <span className={`${nunito.className} ${styles.label}`}>
                    Website
                  </span>
                  <span>
                    <i className="bi bi-link pe-2"></i>
                    <Link target="_blank" href={`${partnerOrg?.data.website}`}>
                      {partnerOrg?.data.website}
                    </Link>
                    <i className="bi bi-box-arrow-up-right ps-2"></i>
                  </span>
                </div>
                <div>
                  <span className={`${nunito.className} ${styles.label}`}>
                    Organization Primary Contact
                  </span>
                  <div className="d-flex align-items-start">
                    <i className="bi bi-person-circle pe-2"></i>
                    <div
                      className={`${styles.contact__name} d-flex flex-column`}
                    >
                      <Link href="#">
                        {partnerOrg?.data.primaryContactResponseDTO.firstName}{" "}
                        {partnerOrg?.data.primaryContactResponseDTO.lastName}
                      </Link>
                      <span>Study Abroad Coordinator</span>
                      <Link href="#">
                        {partnerOrg?.data.primaryContactResponseDTO.email}
                      </Link>
                      <span className="mb-3">
                        {
                          partnerOrg?.data.primaryContactResponseDTO
                            .contactNumber
                        }
                      </span>
                      {partnerOrg?.data.numberOfContacts > 1 && (
                        <Link
                          href={{
                            pathname: `/organizations/${partnerOrgId}`,
                            query: { tab: "contacts" },
                          }}
                          className="fw-bold"
                        >
                          {`+ ${partnerOrg?.data.numberOfContacts - 1} more`}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
          <Form.Group className="px-2 pt-4 mt-2">
            <div className="d-flex">
              <Form.Label className="required-field">Assigned To</Form.Label>
              <TooltipOverlay content="Select the internal team member responsible for overseeing this contract." />
            </div>
            <Select value={partnerOrg && AssignedTo} options={AssigneeList} />
          </Form.Group>
        </div>
        <div className="p-4">
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label>Organization Tags</Form.Label>
              <TooltipOverlay content="Categorize the organization for internal sorting and reference." />
            </div>
            <TagsMultiSelect control={control} isEdit={true} />
            <div className="text-center border mt-2">
              <Button variant="link">
                <i className="bi bi-plus-circle-fill pe-2"></i>
                <span className="fw-bold">Create New Tag</span>
              </Button>
            </div>
          </Form.Group>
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
        </div>
      </div>
    </aside>
  );
};

export default OrgSidebar;
