import React, { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import {
  useDeletePartnerOrgMutation,
  useGetAllContactsQuery,
  useGetPartnerOrgDetailsQuery,
  useUpdatePartnerOrgDetailsMutation,
} from "@/store/features/api/apiSlice";
import ToastNotification from "@/components/common/ToastNotification";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import Select from "react-select";
import TagsMultiSelect from "@/components/Tags/TagsMultiSelect";
import { Tag } from "@/types/tags";

const OrganizationDetails = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const { data: partnerOrg, isLoading } =
    useGetPartnerOrgDetailsQuery(partnerOrgId);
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

  const AssigneeList = partnerOrg?.data.assignedTo.map((assignee: any) => ({
    value: assignee.guid,
    label: `${assignee.firstName} ${assignee.lastName}`,
  }));

  const AssignedTo = {
    value: partnerOrg?.data.assignedTo.at(0).guid,
    label: `${partnerOrg?.data.assignedTo.at(0).firstName} ${
      partnerOrg?.data.assignedTo.at(0).lastName
    }`,
  };

  const PrimaryContact = {
    value: partnerOrg?.data.selectedPrimaryContactResponse.guid,
    label: `${partnerOrg?.data.selectedPrimaryContactResponse.firstName} ${partnerOrg?.data.selectedPrimaryContactResponse.lastName}`,
  };

  const selectedTags =
    partnerOrg?.data.selectedTagResponseList.tagResponseDTOList.map(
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
  } = useForm({
    defaultValues: {
      orgName: "",
      assignedTo: AssignedTo,
      website: "",
      address: {
        address1: "",
        address2: "",
        city: "",
        state: "",
        country: "",
      },
      tags: { guid: selectedTags?.map((tag: any) => tag.value) },
      primaryContact: PrimaryContact,
    },
    values: {
      orgName: "",
      assignedTo: AssignedTo,
      website: "",
      address: {
        address1: "",
        address2: "",
        city: "",
        state: "",
        country: "",
      },
      tags: { guid: selectedTags?.map((tag: any) => tag.value) },
      primaryContact: PrimaryContact,
    },
  });

  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = () => setShowDelete(true);

  const [showToast, setShowToast] = useState(false);
  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const onSubmit = async (data: any) => {
    const partnerOrgData = {
      guid: partnerOrgId,
      orgName: data.orgName,
      website: data.website,
      primaryContact: {
        guid: data.primaryContact.value,
        firstName: data.primaryContact.firstName,
        lastName: data.primaryContact.lastName,
        email: data.primaryContact.email,
        contactNumber: data.primaryContact.contactNumber,
        jobTitle: data.primaryContact.jobTitle,
        department: data.primaryContact.department,
      },
      tagRequestDTOS: data.tags,
      address: {
        guid: partnerOrg?.data.addressResponseDTO.guid,
        address1: data.address.address1,
        address2: data.address.address2,
        city: data.address.city,
        state: data.address.state,
        country: data.address.country,
      },
      assignedTo: data.assignedTo.value,
    };
    try {
      const response = await updateOrgDetails(partnerOrgData).unwrap();
      if (isSuccessUpdate) {
        toggleShowToast();
      }
    } catch (error) {
      toggleShowToast();
      console.log(error);
    }
  };

  useEffect(() => {
    setValue("orgName", partnerOrg?.data.orgName);
    setValue("website", partnerOrg?.data.website);
    setValue("address.address1", partnerOrg?.data.addressResponseDTO.address1);
    setValue("address.address2", partnerOrg?.data.addressResponseDTO.address2);
    setValue("address.city", partnerOrg?.data.addressResponseDTO.city);
    setValue("address.state", partnerOrg?.data.addressResponseDTO.state);
    setValue("address.country", partnerOrg?.data.addressResponseDTO.country);
  });

  return (
    <div className="bg-body py-4 my-4 rounded-3 border">
      <Form>
        <Container>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label className="required-field">
                    Partner Organization Name
                  </Form.Label>
                  <TooltipOverlay content="Enter the full legal name of the organization" />
                </div>
                <Form.Control
                  className="mb-1"
                  placeholder="Enter Organization Name"
                  {...register("orgName")}
                />
                <Form.Text className="text-danger">
                  {errors.orgName?.message}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label className="required-field">
                    Assigned To
                  </Form.Label>
                  <TooltipOverlay content="Select the internal team member responsible for overseeing this contract." />
                </div>
                <Controller
                  name="assignedTo"
                  control={control}
                  render={({ field: { onChange, value, ref } }: any) => (
                    <Select
                      name="assignedTo"
                      placeholder={
                        <div className="select-placeholder-text">
                          Type to select internal assignee
                        </div>
                      }
                      isLoading={isLoading}
                      options={AssigneeList}
                      value={value}
                      onChange={onChange}
                    />
                  )}
                />
                <Form.Text className="text-danger">
                  {errors.assignedTo?.message}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label>Website URL</Form.Label>
                  <TooltipOverlay content="Provide the official website link of the organization." />
                </div>
                <Form.Control
                  className="mb-1"
                  placeholder="Enter Website URL"
                  {...register("website")}
                />
                <Form.Text className="text-danger">
                  {errors.website?.message}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label>Address 1</Form.Label>
                  <TooltipOverlay content="Input the primary street address of the organization" />
                </div>
                <Form.Control
                  className="mb-1"
                  placeholder="Enter Address 1"
                  {...register("address.address1")}
                />
                <Form.Text className="text-danger">
                  {errors.address?.address1?.message}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <Form.Label>Address 2</Form.Label>
                <Form.Control
                  placeholder="Enter Address 2"
                  {...register("address.address2")}
                />
                <Form.Text className="text-danger">
                  {errors.address?.address2?.message}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label>City</Form.Label>
                  <TooltipOverlay content="Specify the city where the organization is located." />
                </div>
                <Form.Control
                  className="mb-1"
                  placeholder="Enter City"
                  {...register("address.city")}
                />
                <Form.Text className="text-danger">
                  {errors.address?.city?.message}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label>State/Region</Form.Label>
                  <TooltipOverlay content="Indicate the state or region for the organization's address." />
                </div>
                <Form.Control
                  className="mb-1"
                  placeholder="Enter State/Region"
                  {...register("address.state")}
                />
                <Form.Text className="text-danger">
                  {errors.address?.state?.message}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label>Country</Form.Label>
                  <TooltipOverlay content="Select the country where the organization is based." />
                </div>
                <Form.Control
                  className="mb-1"
                  placeholder="Enter Country"
                  {...register("address.country")}
                />
                <Form.Text className="text-danger">
                  {errors.address?.country?.message}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label>Organization Tags</Form.Label>
                  <TooltipOverlay content="Categorize the organization for internal sorting and reference." />
                </div>
                <TagsMultiSelect
                  name="tags"
                  control={control}
                  isLoading={isLoading}
                />
                <Form.Text className="text-danger">
                  {errors.tags?.message}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <hr className="mx-3" />
          <Row>
            <Col md={6}>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label className="required-field">
                    Primary Contact
                  </Form.Label>
                  <TooltipOverlay content="Primary contact for this organization." />
                </div>
                <Controller
                  name="primaryContact"
                  control={control}
                  render={({ field: { onChange, value, ref } }: any) => (
                    <Select
                      name="primaryContact"
                      placeholder={
                        <div className="select-placeholder-text">
                          Type to select primary contact
                        </div>
                      }
                      options={ContactList}
                      isLoading={isContactLoading}
                      value={value ? value : ""}
                      onChange={onChange}
                    />
                  )}
                />

                <Form.Text className="text-danger">
                  {errors.orgName?.message}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
        </Container>
      </Form>
      <div className="d-flex align-items-center justify-content-between">
        <Button
          variant="link-danger"
          className="mx-4"
          onClick={handleShowDelete}
        >
          <i className="bi bi-trash-fill pe-2"></i>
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
      />
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Organization Details"
        message={isSuccessUpdate ? "Changes Saved" : "Error updating"}
        type={isSuccessUpdate ? "success" : "danger"}
      />
    </div>
  );
};

export default OrganizationDetails;
