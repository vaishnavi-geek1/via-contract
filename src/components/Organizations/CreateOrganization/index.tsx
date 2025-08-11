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
import styles from "./styles.module.css";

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
    defaultValues: {
      addressDTO:{
        isMailingAddressSame: true, // checkbox checked by default
      }
    },
  });
  const sameAsPhysical = watch("addressDTO.isMailingAddressSame");

  const onSubmit: SubmitHandler<OrganizationSchema> = async (data) => {
    try {
      if (/^\s*$/.test(data?.orgName)) {
        setError("orgName", {
          message: "Partner Organization Name must be entered",
        });
        setFocus("orgName")
      } else {
        // const tags = getValues("tags");
        // data.tags = tags;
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
                <TooltipOverlay content="Enter a primary website URL" />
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
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="otherurl">Other URL</Form.Label>
                <TooltipOverlay content="Enter an additional website URL" />
              </div>
              <Form.Control
                id="otherurl"
                className="mb-1"
                placeholder="Enter Other URL"
                {...register("otherUrl")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors?.otherUrl?.message}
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
                {...register("phoneNumber")}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="physicaladdress1">Physical Address 1</Form.Label>
                <TooltipOverlay content="Input the primary street address 1 of the organization" />
              </div>
              <Form.Control
                id="physicaladdress1"
                className="mb-1"
                placeholder="Enter Address 1"
                {...register("addressDTO.physicalAddress1")}
                maxLength={100}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.physicalAddress1?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="physicaladdress2">Physical Address 2</Form.Label>
                <TooltipOverlay content="Input the primary street address 2 of the organization" />
              </div>
              <Form.Control
                id="physicaladdress2"
                placeholder="Enter Address 2"
                {...register("addressDTO.physicalAddress2")}
                maxLength={100}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.physicalAddress2?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="physicaladdresscity">Physical Address City</Form.Label>
                <TooltipOverlay content="Specify the city where the organization is located." />
              </div>
              <Form.Control
                id="physicaladdresscity"
                className="mb-1"
                placeholder="Enter City"
                {...register("addressDTO.physicalAddressCity")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.physicalAddressCity?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="state/region">Physical Address State/Region</Form.Label>
                <TooltipOverlay content="Indicate the state or region for the organization's address." />
              </div>
              <Form.Control
                id="state/region"
                className="mb-1"
                placeholder="Enter State/Region"
                {...register("addressDTO.physicalAddressState")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.physicalAddressState?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="physicaladdresscountry">Physical Address Country</Form.Label>
                <TooltipOverlay content="Select the country where the organization is based." />
              </div>
              <Form.Control
                id="physicaladdresscountry"
                className="mb-1"
                placeholder="Enter Country"
                {...register("addressDTO.physicalAddressCountry")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.physicalAddressCountry?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="physicaladdresspostalcode">Physical Address Zip/Postal Code</Form.Label>
                <TooltipOverlay content="Select the physical address zip code where the organization is based." />
              </div>
              <Form.Control
                id="physicaladdresspostalcode"
                className="mb-1"
                placeholder="Enter Zip/Postal Code"
                {...register("addressDTO.physicalAddressPostalCode")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.addressDTO?.physicalAddressPostalCode?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className={`mb-3 d-flex align-items-center ${styles.customCheckbox}`}>
              <Form.Check 
                type="checkbox"
                id="sameAsPhysical"
                label="Mailing is the same as Physical Address"
                {...register("addressDTO.isMailingAddressSame")}
              />
            </Form.Group>

            {!sameAsPhysical && (
              <>
                <Form.Group className="mb-3">
                  <div className="d-flex">
                    <Form.Label htmlFor="mailingAddress1">Mailing Address 1</Form.Label>
                    <TooltipOverlay content="Input the primary street address 1 of the mailing address." />
                  </div>
                  <Form.Control
                    id="mailingAddress1"
                    placeholder="Enter Mailing Address 1"
                    {...register("addressDTO.mailingAddress1")}
                    maxLength={100}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <div className="d-flex">
                    <Form.Label htmlFor="mailingAddress2">Mailing Address 2</Form.Label>
                    <TooltipOverlay content="Input the primary street address 2 of the mailing address." />
                  </div>
                  <Form.Control
                    id="mailingAddress2"
                    placeholder="Enter Mailing Address 2"
                    {...register("addressDTO.mailingAddress2")}
                    maxLength={100}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <div className="d-flex">
                    <Form.Label htmlFor="mailingCity">Mailing Address City</Form.Label>
                    <TooltipOverlay content="Specify the city for the mailing address." />
                  </div>
                  <Form.Control
                    id="mailingCity"
                    placeholder="Enter Mailing City"
                    {...register("addressDTO.mailingAddressCity")}
                    maxLength={50}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <div className="d-flex">
                    <Form.Label htmlFor="mailingState">Mailing Address State/Region</Form.Label>
                    <TooltipOverlay content="Indicate the state or region for the mailing address." />
                  </div>
                  <Form.Control
                    id="mailingState"
                    placeholder="Enter Mailing State/Region"
                    {...register("addressDTO.mailingAddressState")}
                    maxLength={50}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <div className="d-flex">
                    <Form.Label htmlFor="mailingCountry">Mailing Address Country</Form.Label>
                    <TooltipOverlay content="Enter the country for the mailing address." />
                  </div>
                  <Form.Control
                    id="mailingCountry"
                    placeholder="Enter Mailing Country"
                    {...register("addressDTO.mailingAddressState")}
                    maxLength={50}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <div className="d-flex">
                    <Form.Label htmlFor="mailingPostalCode">Mailing Zip/Postal Code</Form.Label>
                    <TooltipOverlay content="Specify the zip or postal code for the mailing address." />
                  </div>
                  <Form.Control
                    id="mailingPostalCode"
                    placeholder="Enter Mailing Zip/Postal Code"
                    {...register("addressDTO.mailingAddressPostalCode")}
                    maxLength={20}
                  />
                </Form.Group>
              </>
            )}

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
