import React, { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import { OrganizationSchema } from "@/schema/OrganizationSchema";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import MultiSelect from "@/components/common/Forms/MultiSelect";
import {
  useDeletePartnerOrgMutation,
  useGetContractsTypesQuery,
  useGetPartnerOrgDetailsQuery,
  useUpdatePartnerOrgDetailsMutation,
} from "@/store/features/api/apiSlice";
import ToastNotification from "@/components/common/ToastNotification";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import Select from 'react-select';
import DatePicker from "react-datepicker";

const tags = [
  { value: "Tag 1", label: "Tag 1" },
  { value: "Tag 2", label: "Tag 2" },
];

const ContractsDetails = ({ contractId }: { contractId: string }) => {
  const { data: partnerOrg } = useGetPartnerOrgDetailsQuery(contractId);
  const { data: contractTypes } = useGetContractsTypesQuery([])
  const ContractTypeList = contractTypes?.data?.map(
    (contractsType: any) => ({
      label: contractsType.name,
      id: contractsType.id,
    })
  )
  const [
    updateOrgDetails,
    { isLoading: isLoadingUpate, isSuccess: isSuccessUpdate },
  ] = useUpdatePartnerOrgDetailsMutation();
  const [
    deletePartnerOrg,
    { isLoading: isLoadingDelete, isSuccess: isSuccessDelete },
  ] = useDeletePartnerOrgMutation();
  const {
    control,
    formState: { errors, isSubmitSuccessful },
    handleSubmit,
    register,
    reset,
    setFocus,
    setValue,
    watch,
  } = useForm();

  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = () => setShowDelete(true);
  const [showToast, setShowToast] = useState(false);
  const [effectiveDate, setEffectiveDate] = useState(null);
  const [expiryDate, setExpiryDate] = useState(null);
  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const onChangeEffective = (date: any) => {
    setEffectiveDate(date);
  };

  const onChangeExpiry = (date: any) => {
    setExpiryDate(date);
  };

  const onSubmit = async (data: any) => {
    try {
      updateOrgDetails({ contractId, data }).unwrap();
      toggleShowToast();
    } catch (error) {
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
                    Contract Name
                  </Form.Label>
                  <TooltipOverlay content="Give a descriptive name of the contract for easy identification." />
                </div>
                <Form.Control
                  className="mb-1"
                  placeholder="Enter Contract Name"
                  {...register("orgName")}
                />
                <Form.Text className="text-danger">
                  {/* {errors.orgName?.message} */}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label className="required-field">
                    Associated Organization
                  </Form.Label>
                  <TooltipOverlay content="Select the associated organization" />
                </div>
                <Select
                  defaultValue={{
                    value: "Jessica Jones",
                    label: "Jessica Jones",
                  }}
                  options={[{ value: "Jessica Jones", label: "Jessica Jones" }]}
                />
                <Form.Text className="text-danger">
                  {/* {errors.assignedTo?.message} */}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
                <Form.Group className="mb-4 mx-4">
                    <div className="d-flex">
                    <Form.Label className="required-field">
                        Assigned To
                    </Form.Label>
                    <TooltipOverlay content="Select the internal team member responsible for overseeing this contract." />
                    </div>
                    <Select
                    defaultValue={{
                        value: "Jessica Jones",
                        label: "Jessica Jones",
                    }}
                    options={[{ value: "Jessica Jones", label: "Jessica Jones" }]}
                    />
                    <Form.Text className="text-danger">
                    {/* {errors.assignedTo?.message} */}
                    </Form.Text>
                </Form.Group>
            </Col>
            <Col md>
                <Form.Group className="mb-4 mx-4">
                    <div className="d-flex">
                    <Form.Label className="required-field">
                        Contract Value
                    </Form.Label>
                    <TooltipOverlay content="Enter Contract Value" />
                    </div>
                    <Form.Control
                    className="mb-1"
                    placeholder="Enter Contract Value"
                    {...register("orgName")}
                    />
                    <Form.Text className="text-danger">
                    {/* {errors.orgName?.message} */}
                    </Form.Text>
                </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
              {/* <Form.Group className="mb-4 mx-4">
                <Form.Label>Contract Effective Date</Form.Label>
                <Form.Control
                  placeholder="Contract Effective Date"
                  {...register("address.address2")}
                />
               
              </Form.Group> */}

              <Form.Label className="d-flex">
                Contract Effective Date
                <span className={`${styles.star_Icon}`}>*</span>
                <TooltipOverlay content="Enter the contract effective date" />
              </Form.Label>
              <div className={`${styles.contractDropdown}`}>
                <DatePicker
                  // id={name}
                  selected={effectiveDate}
                  onChange={(date: any) => onChangeEffective(date)}
                  minDate={new Date()}
                  showYearDropdown
                  scrollableMonthYearDropdown
                  placeholderText="MM/DD/YYYY"
                  className="border rounded"
                  showIcon
                  //ref={ref}
                />
              </div>
            </Col>
            <Col md>
                <Form.Group className="mb-4 mx-4">
                    <div className="d-flex">
                    <Form.Label className="required-field">
                        Status
                    </Form.Label>
                    <TooltipOverlay content="Select the status." />
                    </div>
                    <Select
                    defaultValue={{
                        value: "Jessica Jones",
                        label: "Jessica Jones",
                    }}
                    options={[{ value: "Jessica Jones", label: "Jessica Jones" }]}
                    />
                    <Form.Text className="text-danger">
                    {/* {errors.assignedTo?.message} */}
                    </Form.Text>
                </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
              {/* <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label>Contract Expiry Date</Form.Label>
                  <TooltipOverlay content="Indicate the state or region for the organization's address." />
                </div>
                <Form.Control
                  className="mb-1"
                  placeholder="Contract Expiry Date"
                  {...register("address.state")}
                />
              </Form.Group> */}

              <Form.Label className="d-flex">
                Contract Expiry Date
                <TooltipOverlay content="Enter the contract expiry date" />
              </Form.Label>
              <div className={`${styles.contractDropdown}`}>
                <DatePicker
                  // id={name}
                  selected={expiryDate}
                  onChange={(date: any) => onChangeExpiry(date)}
                  minDate={new Date()}
                  showYearDropdown
                  scrollableMonthYearDropdown
                  placeholderText="MM/DD/YYYY"
                  className="border rounded"
                  showIcon
                  //ref={ref}
                />
              </div>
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
                <Form.Select className="mb-1">
                  <option selected>
                    {partnerOrg?.data.primaryContactResponseDTO.firstName}{" "}
                    {partnerOrg?.data.primaryContactResponseDTO.lastName}
                  </option>
                </Form.Select>
                <Form.Text className="text-danger">
                  {/* {errors.orgName?.message} */}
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
                    Contract Settings
                  </Form.Label>
                  <TooltipOverlay content="Primary contact for this organization." />
                </div>
              </Form.Group>
              <Form.Group className="mt-1">
                <div className="d-flex">
                  <Form.Label className="required-field">Contract Type</Form.Label>
                  <TooltipOverlay content="Enter the contract type" />
                </div>
                <Controller
                  control={control}
                  name="contractType"
                  render={({ field }) => (
                    <Select
                      ref={field.ref}
                      placeholder="Select Contract Type"
                      options={ContractTypeList}
                      onChange={(e: any) => field.onChange(e.label)}
                    />
                  )}
                />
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
          <span>Delete Contract</span>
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
        orgId={contractId}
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

export default ContractsDetails;
