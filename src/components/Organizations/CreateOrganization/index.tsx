"use client";

import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import FormDivider from "@/components/common/Forms/FormDivider";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import {
  useAddOrganizationMutation,
  useGetAllAssigneesQuery,
  useGetAllTagsQuery,
} from "@/store/features/api/apiSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { OrganizationSchema } from "@/schema/OrganizationSchema";
import { z } from "zod";
import { useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import Select from "react-select";
import TagsMultiSelect from "@/components/TagsMultiSelect";

type PropType = {
  show: boolean;
  handleClose: () => void;
};

type OrganizationSchema = z.infer<typeof OrganizationSchema>;

const CreateOrganization = ({ show, handleClose }: PropType) => {
  const [addOrg, { isLoading, isSuccess }] = useAddOrganizationMutation();
  const { data: assignees } = useGetAllAssigneesQuery([]);
  const { data: tags } = useGetAllTagsQuery([]);

  const AssigneeList = assignees?.data.adminContactPersons.map(
    (assignee: any) => ({
      value: assignee.guid,
      label: `${assignee.firstName} ${assignee.lastName}`,
    })
  );

  // const TagList = tags?.data.tags.map((tag: any) => ({
  //   value: tag.guid,
  //   label: tag.name,
  // }));

  const [orgResponse, setOrgResponse] = useState({
    data: {
      guid: "",
      name: "",
      message: "",
    },
  });
  const [showToast, setShowToast] = useState(false);
  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const {
    control,
    formState: { errors, isSubmitSuccessful },
    getValues,
    handleSubmit,
    register,
    reset,
  } = useForm<OrganizationSchema>({
    resolver: zodResolver(OrganizationSchema),
  });

  const onSubmit: SubmitHandler<OrganizationSchema> = async (data) => {
    try {
      // let tags = getValues("tags").map((tag: any) => {
      //   return {
      //     guid: tag.value,
      //   };
      // });
      // data.tags = tags;
      const response = await addOrg(data).unwrap();
      toggleShowToast();
      setOrgResponse(response?.data);
      reset();
      handleClose();
    } catch (error) {
      console.log("error", error);
    }
  };

  const onCancel = () => {
    reset();
    handleClose();
  };

  return (
    <>
      <Offcanvas
        placement="end"
        show={show}
        backdrop="static"
        onHide={onCancel}
      >
        <Offcanvas.Header className="border-bottom" closeButton>
          <Offcanvas.Title>Create Organization</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Form>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label className="required-field">
                  Partner Organization Name
                </Form.Label>
                <TooltipOverlay
                  placement="top"
                  content="Enter the full legal name of the organization"
                />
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
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label className="required-field">Assigned To</Form.Label>
                {/* <TooltipOverlay content="Select the internal team member responsible for overseeing this contract." /> */}
              </div>
              <Controller
                control={control}
                name="assignedTo"
                render={({ field }) => (
                  <Select
                    ref={field.ref}
                    placeholder={<div className="select-placeholder-text">Type to select internal assignee</div>}
                    options={AssigneeList}
                    onChange={(e: any) => field.onChange(e.value)}
                  />
                )}
              />
              <Form.Text className="text-danger">
                {errors.assignedTo?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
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
            <FormDivider label="Organization Information" />
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label>Phone Number</Form.Label>
                <TooltipOverlay content="Primary contact for this organization." />
              </div>
              <Form.Control placeholder="+1 (888) 666-6666" />
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label>Address 1</Form.Label>
                <TooltipOverlay content="Input the primary street address of the organization" />
              </div>
              <Form.Control
                className="mb-1"
                placeholder="Enter Address 1"
                {...register("addressDTO.address1")}
              />
              <Form.Text className="text-danger">
                {errors.addressDTO?.address1?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Address 2</Form.Label>
              <Form.Control
                placeholder="Enter Address 2"
                {...register("addressDTO.address2")}
              />
              <Form.Text className="text-danger">
                {errors.addressDTO?.address2?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label>City</Form.Label>
                <TooltipOverlay content="Specify the city where the organization is located." />
              </div>
              <Form.Control
                className="mb-1"
                placeholder="Enter City"
                {...register("addressDTO.city")}
              />
              <Form.Text className="text-danger">
                {errors.addressDTO?.city?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label>State/Region</Form.Label>
                <TooltipOverlay content="Indicate the state or region for the organization's address." />
              </div>
              <Form.Control
                className="mb-1"
                placeholder="Enter State/Region"
                {...register("addressDTO.state")}
              />
              <Form.Text className="text-danger">
                {errors.addressDTO?.state?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label>Country</Form.Label>
                <TooltipOverlay content="Select the country where the organization is based." />
              </div>
              <Form.Control
                className="mb-1"
                placeholder="Enter Country"
                {...register("addressDTO.country")}
              />
              <Form.Text className="text-danger">
                {errors.addressDTO?.country?.message}
              </Form.Text>
            </Form.Group>
            <FormDivider label="Primary Contact" />
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label className="required-field">First Name</Form.Label>
              </div>
              <Form.Control
                className="mb-1"
                placeholder="Enter First Name"
                {...register("primaryContactDTO.firstName")}
              />
              <Form.Text className="text-danger">
                {errors.primaryContactDTO?.firstName?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="required-field">Last Name</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Last Name"
                {...register("primaryContactDTO.lastName")}
              />
              <Form.Text className="text-danger">
                {errors.primaryContactDTO?.lastName?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label className="required-field">Email</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Email Address"
                {...register("primaryContactDTO.email")}
              />
              <Form.Text className="text-danger">
                {errors.primaryContactDTO?.email?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Phone Number"
                {...register("primaryContactDTO.contactNumber")}
              />
              <Form.Text className="text-danger">
                {errors.primaryContactDTO?.contactNumber?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Job Title</Form.Label>
              <Form.Control
                placeholder="Enter Job Title"
                {...register("primaryContactDTO.jobTitle")}
              />
            </Form.Group>
            <FormDivider label="Additional Information" />
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label>Organization Tags</Form.Label>
                <TooltipOverlay content="Categorize the organization for internal sorting and reference." />
              </div>
              <Controller
                control={control}
                name="tags"
                render={({ field: { onChange, value, ref } }) => (
                  <>
                    <Select
                      isMulti
                      name="tags"
                      placeholder={<div className="select-placeholder-text">Select..</div>}
                      ref={ref}
                      // options={TagList}
                      value={value}
                      onChange={onChange}
                    />
                  </>
                )}
              />
              <Form.Text className="text-danger">
                {errors.tags?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label>Internal Note</Form.Label>
                <TooltipOverlay content="Add any relevant notes for internal use about the organization." />
              </div>
              <Form.Control
                className="mb-1"
                as="textarea"
                rows={4}
                placeholder="Enter Internal Note"
                {...register("internalNote.content")}
              />
              <Form.Text className="text-danger">
                {errors.internalNote?.content?.message}
              </Form.Text>
            </Form.Group>
            <div className="d-flex align-items-center gap-3 justify-content-end">
              <Button variant="outline-primary" onClick={onCancel}>
                Cancel
              </Button>
              <Button
                variant="primary"
                disabled={isLoading}
                onClick={handleSubmit(onSubmit)}
              >
                {isLoading ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                    />
                    <span className="ps-2">Creating...</span>
                  </>
                ) : (
                  <span>Create Organization</span>
                )}
              </Button>
            </div>
          </Form>
        </Offcanvas.Body>
      </Offcanvas>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Partner Organization"
        message={isSuccess ? "Organization Created" : "Error Creating"}
        type={isSuccess ? "success" : "danger"}
      />
    </>
  );
};

export default CreateOrganization;
