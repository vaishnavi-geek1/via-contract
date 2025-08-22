import React, { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import {
  useDeletePartnerOrgMutation,
  useGetAllAssigneesQuery,
  useGetAllContactsQuery,
  useGetPartnerOrgDetailsQuery,
  useUpdatePartnerOrgDetailsMutation,
} from "@/store/features/api/apiSlice";
import ToastNotification from "@/components/common/ToastNotification";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import Select from "react-select";
import TagsMultiSelect from "@/components/Tags/TagsMultiSelect";
import { Tag } from "@/types/tag";
import { UpdateOrgSchema } from "@/schema/UpdateOrgSchema";
import { PartnerOrg } from "../../../types/document";
import styles from "./styles.module.css";
import { open_sans } from "@/app/fonts";

type UpdateOrgSchema = z.infer<typeof UpdateOrgSchema>;

const OrganizationDetails = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const [apiResponseMsg, setApiResponseMsg] = useState<string>("");

  const { data: partnerOrg, isLoading } =
    useGetPartnerOrgDetailsQuery(partnerOrgId);
  const { data: assignees, isLoading: isLoadingAssignees } =
    useGetAllAssigneesQuery([]);
  const [
    updateOrgDetails,
    { isLoading: isLoadingUpate, isSuccess: isSuccessUpdate },
  ] = useUpdatePartnerOrgDetailsMutation();
  const [
    deletePartnerOrg,
    { isLoading: isLoadingDelete, isSuccess: isSuccessDelete },
  ] = useDeletePartnerOrgMutation();
  const { data: contacts, isLoading: isContactLoading } =
    useGetAllContactsQuery(partnerOrgId);

  const AssigneeList = assignees?.data.map((assignee: any) => ({
    value: assignee.guid,
    label:
      assignee.firstName.length > 1
        ? `${assignee.email} (${assignee.firstName} ${assignee.lastName})`
        : `${assignee.email}`,
  }));

  const AssignedTo = {
    value: partnerOrg?.data?.assignedTo?.guid,
    label:
      partnerOrg?.data?.assignedTo?.firstName.length > 1
        ? `${partnerOrg?.data?.assignedTo?.email} (${partnerOrg?.data?.assignedTo?.firstName} ${partnerOrg?.data?.assignedTo?.lastName})`
        : `${partnerOrg?.data?.assignedTo?.email}`,
  };

  const PrimaryContact = {
    value: partnerOrg?.data?.selectedPrimaryContactResponse?.guid,
    label: `${partnerOrg?.data?.selectedPrimaryContactResponse?.firstName} ${partnerOrg?.data?.selectedPrimaryContactResponse?.lastName}`,
  };

  const selectedTags =
    partnerOrg?.data?.selectedTagResponseList?.tagResponseDTOList.map(
      (tag: Tag) => {
        let tagLabel = tag.name;
        if (tag.tagEmoji !== null && tag.tagEmoji !== undefined) {
          tagLabel = tag.tagEmoji.split(",").join("").trim() + " " + tag.name;
        }
        return {
          label: tagLabel,
          value: tag.guid,
          name: tag.name.toLowerCase(),
          description: tag.description,
          bgColor: tag.tagColor.bgHexCode,
          textColor: tag.tagColor.fontHexCode,
        };
      }
    );

  const ContactList = contacts?.data.map((contact: any) => {
    return {
      value: contact.guid,
      label: `${contact.firstName} ${contact.lastName}`,
    };
  });

  const {
    control,
    formState: { errors, isSubmitSuccessful },
    handleSubmit,
    register,
    reset,
    setFocus,
    setValue,
    watch,
    setError,
  } = useForm<UpdateOrgSchema>({
    values: {
      guid: partnerOrg?.data?.guid ?? "",
      orgName: partnerOrg?.data.orgName,
      assignedTo: partnerOrg?.data?.assignedTo?.guid && AssignedTo ,
      website: partnerOrg?.data.website ?? "",
      otherUrl: partnerOrg?.data?.otherUrl ?? "",
      address: {
        guid: partnerOrg?.data?.addressResponseDTO?.guid ?? "",
        physicalAddress1: partnerOrg?.data.addressResponseDTO.physicalAddress1 ?? "",
        physicalAddress2: partnerOrg?.data.addressResponseDTO.physicalAddress2 ?? "",
        physicalAddressCity: partnerOrg?.data.addressResponseDTO.physicalAddressCity ?? "",
        physicalAddressState: partnerOrg?.data.addressResponseDTO.physicalAddressState ?? "",
        physicalAddressCountry: partnerOrg?.data.addressResponseDTO.physicalAddressCountry ?? "",
        physicalAddressPostalCode: partnerOrg?.data.addressResponseDTO.physicalAddressPostalCode ?? "",
        mailingAddress1: partnerOrg?.data.addressResponseDTO.mailingAddress1 ?? "",
        mailingAddress2: partnerOrg?.data.addressResponseDTO.mailingAddress2 ?? "",
        mailingAddressCity: partnerOrg?.data.addressResponseDTO.mailingAddressCity ?? "",
        mailingAddressState: partnerOrg?.data.addressResponseDTO.mailingAddressState ?? "",
        mailingAddressCountry: partnerOrg?.data.addressResponseDTO.mailingAddressCountry ?? "",
        mailingAddressPostalCode: partnerOrg?.data.addressResponseDTO.mailingAddressPostalCode ?? ""
      },
      tagRequestDTOS: { guid: selectedTags?.map((tag: any) => tag.value) },
      primaryContact:
        partnerOrg?.data?.selectedPrimaryContactResponse?.guid &&
        PrimaryContact,
    },
    resolver: zodResolver(UpdateOrgSchema),
  });

  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = () => setShowDelete(true);

  const [showToast, setShowToast] = useState(false);
  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const onSubmit = async (data: any) => {
    if (/^\s*$/.test(data.orgName)) {
      setError("orgName", {
        message: "Partner Organization Name must be entered",
      });
      setFocus("orgName")
    } else {
      const partnerOrgData:any = {
        guid: partnerOrgId,
        orgName: data.orgName,
        website: data.website,
        otherUrl: data.otherUrl,
       primaryContact: data?.primaryContact?.value
        ? { guid: data.primaryContact.value }
        : null,
        tagRequestDTOS: data.tagRequestDTOS,
        address: {
          guid: partnerOrg?.data?.addressResponseDTO?.guid ?? "",
          physicalAddress1: data.address?.physicalAddress1 ?? "",
          physicalAddress2: data.address?.physicalAddress2 ?? "",
          physicalAddressCity: data.address?.physicalAddressCity ?? "",
          physicalAddressState: data.address?.physicalAddressState ?? "",
          physicalAddressCountry: data.address?.physicalAddressCountry ?? "",
          physicalAddressPostalCode: data.address?.physicalAddressPostalCode ?? "",
          mailingAddress1: data.address?.mailingAddress1 ?? "",
          mailingAddress2: data.address?.mailingAddress2 ?? "",
          mailingAddressCity: data.address?.mailingAddressCity ?? "",
          mailingAddressState: data.address?.mailingAddressState ?? "",
          mailingAddressCountry: data.address?.mailingAddressCountry ?? "",
          mailingAddressPostalCode: data.address?.mailingAddressPostalCode ?? "",
          isMailingAddressSame: Boolean(data.address?.isMailingAddressSame),
        },
        assignedTo: data?.assignedTo?.value,
      };
      try {
        const response = await updateOrgDetails(partnerOrgData).unwrap();
        setApiResponseMsg(response?.message);
        toggleShowToast();
      } catch (error: any) {
        console.log(error);
        setApiResponseMsg(error?.data?.error[0]?.message);
        toggleShowToast();
      }
    }
  };

  return (
    <div className="bg-body p-4 border-start border-end border-bottom rounded shadow">
      <Form>
        <Container>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label
                    htmlFor="partner-organization-detail"
                    className="required-field"
                  >
                    Partner Organization Name
                  </Form.Label>
                  <TooltipOverlay
                    placement="top"
                    content="Enter the full legal name of the organization"
                  />
                </div>
                <Form.Control
                  id="partner-organization-detail"
                  className="mb-1"
                  placeholder="Enter Organization Name"
                  {...register("orgName")}
                  maxLength={50}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.orgName?.message}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label htmlFor="assignedTo-detail">
                    Assigned To
                  </Form.Label>
                  <TooltipOverlay
                    placement="top"
                    content="Select the internal team member responsible for overseeing this organization."
                  />
                </div>
                <Controller
                  name="assignedTo"
                  control={control}
                  render={({ field: { onChange, value, ref } }: any) => (
                    <Select
                      id="assignedTo-detail"
                      placeholder={
                        <div className="select-placeholder-text">
                          Type to select internal assignee
                        </div>
                      }
                      isLoading={isLoadingAssignees}
                      options={AssigneeList}
                      value={value}
                      onChange={onChange}
                      theme={(theme) => ({
                        ...theme,
                        colors: {
                          ...theme.colors,
                          primary25: "#DEE2E6",
                          primary: "#446372",
                        },
                      })}
                    />
                  )}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.assignedTo?.message}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label htmlFor="website-detail">Website URL</Form.Label>
                  <TooltipOverlay
                    placement="top"
                    content="Provide the official website link of the organization."
                  />
                </div>
                <Form.Control
                  id="website-detail"
                  className="mb-1"
                  placeholder="Enter Website URL"
                  {...register("website")}
                  maxLength={255}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.website?.message}
                </Form.Text>
              </Form.Group>
            </Col>
             <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label htmlFor="other-detail">Other URL</Form.Label>
                  <TooltipOverlay
                    placement="top"
                    content="Provide the official other link of the organization."
                  />
                </div>
                <Form.Control
                  id="other-detail"
                  className="mb-1"
                  placeholder="Enter Other URL"
                  {...register("otherUrl")}
                  maxLength={255}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.otherUrl?.message}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <hr className="mx-3" />
          <div>
            <p className={`${styles.head} ${open_sans.className}`}>Physical Address</p>
            <Row>
              <Col md>
                <Form.Group className="mb-4 mx-4">
                  <div className="d-flex">
                    <Form.Label htmlFor="address1-detail">Physical Address 1</Form.Label>
                    <TooltipOverlay
                      placement="top"
                      content="Input the primary street address of the organization"
                    />
                  </div>
                  <Form.Control
                    id="address1-detail"
                    className="mb-1"
                    placeholder="Enter Address 1"
                    {...register("address.physicalAddress1")}
                    maxLength={100}
                  />
                  <Form.Text aria-live="assertive" className="text-danger">
                    {errors.address?.physicalAddress1?.message}
                  </Form.Text>
                </Form.Group>
              </Col>
              <Col md>
                <Form.Group className="mb-4 mx-4">
                  <Form.Label htmlFor="address2-detail">Physical Address 2</Form.Label>
                  <Form.Control
                    id="address2-detail"
                    placeholder="Enter Address 2"
                    {...register("address.physicalAddress2")}
                    maxLength={100}
                  />
                  <Form.Text aria-live="assertive" className="text-danger">
                    {errors.address?.physicalAddress2?.message}
                  </Form.Text>
                </Form.Group>
              </Col>
          </Row>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label htmlFor="city-detail">Physical Address City</Form.Label>
                </div>
                <Form.Control
                  id="city-detail"
                  className="mb-1"
                  placeholder="Enter City"
                  {...register("address.physicalAddressCity")}
                  maxLength={50}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.address?.physicalAddressCity?.message}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label htmlFor="state-detail">Physical Address State/Region</Form.Label>
                </div>
                <Form.Control
                  id="state-detail"
                  className="mb-1"
                  placeholder="Enter State/Region"
                  {...register("address.physicalAddressState")}
                  maxLength={50}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.address?.physicalAddressState?.message}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label htmlFor="country-detail">Physical Address Country</Form.Label>
                </div>
                <Form.Control
                  id="country-detail"
                  className="mb-1"
                  placeholder="Enter Country"
                  {...register("address.physicalAddressCountry")}
                  maxLength={50}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.address?.physicalAddressCountry?.message}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label htmlFor="zip-detail">Physical Address Zip/Postal Code</Form.Label>
                </div>
                <Form.Control
                  id="zip-detail"
                  className="mb-1"
                  placeholder="Enter Zip/Postal Code"
                  {...register("address.physicalAddressPostalCode")}
                  maxLength={50}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.address?.physicalAddressPostalCode?.message}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          </div>
          <hr className="mx-3" />
          <div>
            <p className={`${styles.head} ${open_sans.className}`}>Mailing Address</p>
            <Row>
              <Col md>
                <Form.Group className="mb-4 mx-4">
                  <div className="d-flex">
                    <Form.Label htmlFor="address1-detail">Mailing Address 1</Form.Label>
                    <TooltipOverlay
                      placement="top"
                      content="Input the primary street address of the organization"
                    />
                  </div>
                  <Form.Control
                    id="address1-detail"
                    className="mb-1"
                    placeholder="Enter Address 1"
                    {...register("address.mailingAddress1")}
                    maxLength={100}
                  />
                  <Form.Text aria-live="assertive" className="text-danger">
                    {errors.address?.mailingAddress1?.message}
                  </Form.Text>
                </Form.Group>
              </Col>
              <Col md>
                <Form.Group className="mb-4 mx-4">
                  <Form.Label htmlFor="address2-detail">Mailing Address 2</Form.Label>
                  <Form.Control
                    id="address2-detail"
                    placeholder="Enter Address 2"
                    {...register("address.mailingAddress2")}
                    maxLength={100}
                  />
                  <Form.Text aria-live="assertive" className="text-danger">
                    {errors.address?.mailingAddress2?.message}
                  </Form.Text>
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md>
                <Form.Group className="mb-4 mx-4">
                  <div className="d-flex">
                    <Form.Label htmlFor="city-detail">Mailing Address City</Form.Label>
                  </div>
                  <Form.Control
                    id="city-detail"
                    className="mb-1"
                    placeholder="Enter City"
                    {...register("address.mailingAddressCity")}
                    maxLength={50}
                  />
                  <Form.Text aria-live="assertive" className="text-danger">
                    {errors.address?.mailingAddressCity?.message}
                  </Form.Text>
                </Form.Group>
              </Col>
              <Col md>
                <Form.Group className="mb-4 mx-4">
                  <div className="d-flex">
                    <Form.Label htmlFor="state-detail">Mailing Address State/Region</Form.Label>
                  </div>
                  <Form.Control
                    id="state-detail"
                    className="mb-1"
                    placeholder="Enter State/Region"
                    {...register("address.mailingAddressState")}
                    maxLength={50}
                  />
                  <Form.Text aria-live="assertive" className="text-danger">
                    {errors.address?.mailingAddressState?.message}
                  </Form.Text>
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md>
                <Form.Group className="mb-4 mx-4">
                  <div className="d-flex">
                    <Form.Label htmlFor="country-detail">Mailing Address Country</Form.Label>
                  </div>
                  <Form.Control
                    id="country-detail"
                    className="mb-1"
                    placeholder="Enter Country"
                    {...register("address.mailingAddressCountry")}
                    maxLength={50}
                  />
                  <Form.Text aria-live="assertive" className="text-danger">
                    {errors.address?.mailingAddressCountry?.message}
                  </Form.Text>
                </Form.Group>
              </Col>
              <Col md>
                <Form.Group className="mb-4 mx-4">
                  <div className="d-flex">
                    <Form.Label htmlFor="zip-detail">Mailing Address Zip/Postal Code</Form.Label>
                  </div>
                  <Form.Control
                    id="zip-detail"
                    className="mb-1"
                    placeholder="Enter Zip/Postal Code"
                    {...register("address.mailingAddressPostalCode")}
                    maxLength={50}
                  />
                  <Form.Text aria-live="assertive" className="text-danger">
                    {errors.address?.mailingAddressPostalCode?.message}
                  </Form.Text>
                </Form.Group>
              </Col>
            </Row>
          </div>
          <hr className="mx-3" />
          <div>
            <p className={`${styles.head} ${open_sans.className}`}>Settings</p>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-4 mx-4">
                  <div className="d-flex">
                    <Form.Label htmlFor="tags-detail">
                      Organization Tags
                    </Form.Label>
                    <TooltipOverlay
                      placement="top"
                      content="Categorize the organization for internal sorting and reference."
                    />
                  </div>
                  <TagsMultiSelect
                    name="tagRequestDTOS"
                    control={control}
                    isLoading={isLoading}
                  />
                  <Form.Text aria-live="assertive" className="text-danger">
                    {errors.tagRequestDTOS?.message}
                  </Form.Text>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-4 mx-4">
                  <div className="d-flex">
                    <Form.Label
                      htmlFor="primary-contact-detail"
                    >
                      Primary Contact
                    </Form.Label>
                    <TooltipOverlay
                      placement="top"
                      content="Primary contact for this organization."
                    />
                  </div>
                  <Controller
                    name="primaryContact"
                    control={control}
                    render={({ field: { onChange, value, ref } }: any) => (
                      <Select
                        id="primary-contact-detail"
                        placeholder={
                          <div className="select-placeholder-text">
                            Type to select primary contact
                          </div>
                        }
                        options={ContactList}
                        isLoading={isContactLoading}
                        value={value ? value : ""}
                        onChange={onChange}
                        theme={(theme) => ({
                          ...theme,
                          colors: {
                            ...theme.colors,
                            primary25: "#DEE2E6",
                            primary: "#446372",
                          },
                        })}
                      />
                    )}
                  />
                </Form.Group>
              </Col>
            </Row>
          </div>
        </Container>
      </Form>
      <div className="d-flex align-items-center justify-content-between">
        <Button
          variant="link-danger"
          className="mx-4"
          onClick={handleShowDelete}
        >
          <span aria-hidden="true" className="bi bi-trash-fill pe-2"></span>
          <span>Delete Organization</span>
        </Button>
        <Button
          className="mx-4"
          disabled={isLoadingUpate}
          onClick={handleSubmit(onSubmit)}
        >
          {isLoadingUpate ? (
            <>
              <Spinner
                as="span"
                animation="border"
                size="sm"
                role="status"
                aria-hidden="true"
              />
              <span className="ps-2">Saving...</span>
            </>
          ) : (
            <span>Save</span>
          )}
        </Button>
      </div>
      <ConfirmDeletion
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDelete={deletePartnerOrg}
        deleteArgs={{ partnerOrgId }}
        isLoading={isLoadingDelete}
        isSuccess={isSuccessDelete}
        item="organization"
        title="Partner Organization"
        message="Organization Deleted"
        redirectPath="/organizations"
        type="Organization"
      />
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Organization Details"
        message={apiResponseMsg}
        type={isSuccessUpdate ? "success" : "danger"}
      />
    </div>
  );
};

export default OrganizationDetails;
