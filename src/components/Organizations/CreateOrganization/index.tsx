"use client";

import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import FormDivider from "@/components/common/Forms/FormDivider";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import {
  useAddOrganizationMutation,
  useGetAllAssigneesQuery,
} from "@/store/features/api/apiSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { OrganizationSchema } from "@/schema/OrganizationSchema";
import { z } from "zod";
import { useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import Select from "react-select";
import TagsMultiSelect from "@/components/Tags/TagsMultiSelect";

type PropType = {
  show: boolean;
  handleClose: () => void;
};

type OrganizationSchema = z.infer<typeof OrganizationSchema>;

const CreateOrganization = ({ show, handleClose }: PropType) => {
  const [addOrg, { isLoading, isSuccess }] = useAddOrganizationMutation();
  const { data: assignees } = useGetAllAssigneesQuery([]);

  const AssigneeList = assignees?.data.map((assignee: any) => ({
    value: assignee.guid,
    label:
      assignee.firstName.length > 1
        ? `${assignee.email} (${assignee.firstName} ${assignee.lastName})`
        : `${assignee.email}`,
  }));

  const [orgResponse, setOrgResponse] = useState({
    data: {
      guid: "",
      name: "",
      message: "",
    },
  });

  const [apiResponseMsg, setApiResponseMsg] = useState<string>("");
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
    watch,
    setError,
    setFocus
  } = useForm<OrganizationSchema>({
    resolver: zodResolver(OrganizationSchema),
  });

  const onSubmit: SubmitHandler<OrganizationSchema> = async (data) => {
    try {
      if (/^\s*$/.test(data?.orgName)) {
        setError("orgName", {
          message: "Partner Organization Name must be entered",
        });
        setFocus("orgName")
      } else {
        const tags = getValues("tags");
        data.tags = tags;
        const response = await addOrg(data).unwrap();
        setApiResponseMsg(response?.message);
        toggleShowToast();
        setOrgResponse(response?.data);
        reset();
        handleClose();
      }
    } catch (error: any) {
      console.log("error", error);
      setApiResponseMsg(error?.data?.error[0]?.message);
      toggleShowToast();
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
                <Form.Label
                  htmlFor="partner-organization"
                  className="required-field"
                >
                  Partner Organization Name
                </Form.Label>
                <TooltipOverlay
                  placement="top"
                  content="Enter the full name of the organization"
                />
              </div>
              <Form.Control
                id="partner-organization"
                className="mb-1"
                placeholder="Enter Organization Name"
                {...register("orgName")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.orgName?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="assignedTo">Assigned To</Form.Label>
                <TooltipOverlay content="Select the internal team member responsible for overseeing this organization." />
              </div>
              <Controller
                control={control}
                name="assignedTo"
                aria-labelledby="Type to select internal assignee"
                render={({ field }) => (
                  <Select
                    id="assignedTo"
                    inputId="assignedTo"
                    aria-label="Type to select internal assignee"
                    ref={field.ref}
                    placeholder={
                      <div className="select-placeholder-text">
                        Type to select internal assignee
                      </div>
                    }
                    options={AssigneeList}
                    onChange={(e: any) => field.onChange(e.value)}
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
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="website">Website URL</Form.Label>
                <TooltipOverlay content="Provide the official website link of the organization." />
              </div>
              <Form.Control
                id="website"
                className="mb-1"
                placeholder="Enter Website URL"
                {...register("website")}
                maxLength={255}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.website?.message}
              </Form.Text>
            </Form.Group>
            <FormDivider label="Organization Information" />
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="phone-number">Phone Number</Form.Label>
                <TooltipOverlay content="Primary contact for this organization." />
              </div>
              <Form.Control
                id="phone-number"
                aria-label="Enter Phone Number"
                placeholder="+1 (888) 666-6666"
                maxLength={20}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="address1">Address 1</Form.Label>
                <TooltipOverlay content="Input the primary street address of the organization" />
              </div>
              <Form.Control
                id="address1"
                className="mb-1"
                placeholder="Enter Address 1"
                {...register("addressDTO.address1")}
                maxLength={100}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.address1?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label htmlFor="address2">Address 2</Form.Label>
              <Form.Control
                id="address2"
                placeholder="Enter Address 2"
                {...register("addressDTO.address2")}
                maxLength={100}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.address2?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="city">City</Form.Label>
                <TooltipOverlay content="Specify the city where the organization is located." />
              </div>
              <Form.Control
                id="city"
                className="mb-1"
                placeholder="Enter City"
                {...register("addressDTO.city")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.city?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="state">State/Region</Form.Label>
                <TooltipOverlay content="Indicate the state or region for the organization's address." />
              </div>
              <Form.Control
                id="state"
                className="mb-1"
                placeholder="Enter State/Region"
                {...register("addressDTO.state")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.state?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="country">Country</Form.Label>
                <TooltipOverlay content="Select the country where the organization is based." />
              </div>
              <Form.Control
                id="country"
                className="mb-1"
                placeholder="Enter Country"
                {...register("addressDTO.country")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.country?.message}
              </Form.Text>
            </Form.Group>
            <FormDivider label="Primary Contact" />
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="first-name" className="required-field">
                  First Name
                </Form.Label>
              </div>
              <Form.Control
                id="first-name"
                className="mb-1"
                placeholder="Enter First Name"
                {...register("primaryContactDTO.firstName")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.primaryContactDTO?.firstName?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label htmlFor="last-name" className="required-field">
                Last Name
              </Form.Label>
              <Form.Control
                id="last-name"
                className="mb-1"
                placeholder="Enter Last Name"
                {...register("primaryContactDTO.lastName")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.primaryContactDTO?.lastName?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label htmlFor="email" className="required-field">
                Email
              </Form.Label>
              <Form.Control
                id="email"
                className="mb-1"
                placeholder="Enter Email Address"
                {...register("primaryContactDTO.email")}
                maxLength={100}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.primaryContactDTO?.email?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label htmlFor="phone">Phone</Form.Label>
              <Form.Control
                id="phone"
                className="mb-1"
                placeholder="Enter Phone Number"
                {...register("primaryContactDTO.contactNumber")}
                maxLength={20}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.primaryContactDTO?.contactNumber?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label htmlFor="job-title">Job Title</Form.Label>
              <Form.Control
                id="job-title"
                placeholder="Enter Job Title"
                {...register("primaryContactDTO.jobTitle")}
                maxLength={50}
              />
            </Form.Group>
            <FormDivider label="Additional Information" />
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="tags">Organization Tags</Form.Label>
                <TooltipOverlay content="Categorize the organization for internal sorting and reference." />
              </div>
              <TagsMultiSelect
                inputId="tags"
                name="tags"
                control={control}
                isLoading={isLoading}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.tags?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="internal-note">Internal Note</Form.Label>
                <TooltipOverlay content="Add any relevant notes for internal use about the organization." />
              </div>
              <Form.Control
                id="internal-note"
                className="mb-1"
                as="textarea"
                rows={4}
                placeholder="Enter Internal Note"
                {...register("internalNote.content")}
              />
              <Form.Text aria-live="assertive" className="text-danger">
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
        <ToastNotification
          show={showToast}
          toggleShow={toggleShowToast}
          title="Partner Organization"
          message={apiResponseMsg}
          type={isSuccess ? "success" : "danger"}
        />
      </Offcanvas>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Partner Organization"
        message={apiResponseMsg}
        type={isSuccess ? "success" : "danger"}
      />
    </>
  );
};

export default CreateOrganization;
