import React, { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import { OrganizationSchema } from "@/schema/OrganizationSchema";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import MultiSelect from "@/components/common/Forms/MultiSelect";
import Image from "next/image";
import {
  useDeletePartnerOrgMutation,
  useGetAllAssigneesQuery,
  useGetConDetailsQuery,
  useGetContractsTypesQuery,
  useGetPartnerOrgDetailsQuery,
  useUpdatePartnerOrgDetailsMutation,
} from "@/store/features/api/apiSlice";
import ToastNotification from "@/components/common/ToastNotification";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import Select from 'react-select';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { open_sans } from "@/app/fonts";

const ContractsDetails = ({ contractId }: { contractId: string }) => {
  const { data: partnerOrg } = useGetPartnerOrgDetailsQuery(contractId);
   const { data: contractData } = useGetConDetailsQuery(contractId);
  const { data: contractTypes } = useGetContractsTypesQuery([])
  const { data: assignees } = useGetAllAssigneesQuery([]);
  const ContractTypeList = contractTypes?.data?.map(
    (contractsType: any) => ({
      label: contractsType.name,
      id: contractsType.id,
    })
  )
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

  console.log(AssignedTo,'AssignedTo')
  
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
    setValue("contractName", contractData?.data?.contractName);
    setValue("totalValue", contractData?.data.totalValue);
    setValue("address.address1", partnerOrg?.data.addressResponseDTO.address1);
    setValue("address.address2", partnerOrg?.data.addressResponseDTO.address2);
    setValue("address.city", partnerOrg?.data.addressResponseDTO.city);
    setValue("address.state", partnerOrg?.data.addressResponseDTO.state);
    setValue("address.country", partnerOrg?.data.addressResponseDTO.country);
  });

  console.log(contractData,'contractData')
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
                  {...register("contractName")}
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
                <Controller
                  control={control}
                  name="assignedTo"
                  render={({ field }) => (
                    <Select
                      ref={field.ref}
                      placeholder="Type to select internal assignee"
                      options={AssigneeList}
                      value={partnerOrg && AssignedTo}
                      onChange={(e: any) => field.onChange(e.value)}
                    />
                  )}
                />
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
                  {...register("totalValue")}
                />
                <Form.Text className="text-danger">
                {/* {errors.orgName?.message} */}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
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
              </Form.Group>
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
              <Form.Group className="mb-4 mx-4">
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
          <Row>
            <Form.Group className="mx-4">
              <div className="d-flex">
                <Form.Label className="required-field">
                  Contract Settings
                </Form.Label>
                <TooltipOverlay content="Primary contact for this organization." />
              </div>
            </Form.Group>
          </Row>
          <hr className="mx-3"></hr>
          <Row>
            <Col md={6}>
              <Form.Group className="mt-1 mx-4">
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

          <Row className="mx-auto mt-5">
            <Col md={1} className="px-0">
              <Image
                src="/track-balance.png"
                fill
                alt="avatar"
                className={`${styles.balanceImg}`}
              />
            </Col>

            <Col md={10} className="px-0">
              <h6 className={`${open_sans.className}`}>Balance Tracking</h6>
              <p className={`${open_sans.className}`}>
                Automatic Tracking: ON
              </p>
              
            </Col>
          </Row>
                    
          <Row className="mt-4 mb-4 mx-3">
            <Col md={4}>
              <Form.Label>Incoming Balance</Form.Label>
              <i className={`bi bi-info-circle ${styles.info}`}></i>
              <div className={`${styles.input__view}`}>
                <Form.Control
                  className="mb-1"
                  placeholder="2"
                  {...register("inComingBalance")}
                />
              </div>
            </Col>
            <Col md={4}>
              <Form.Label>Outgoing Balance</Form.Label>
              <i className={`bi bi-info-circle ${styles.info}`}></i>
              <div className={`${styles.input__view}`}>
                <input
                  placeholder="3"
                  className="form-control"
                  {...register("outGoingBalance")}
                />
              </div>
            </Col>
          </Row>
          <Row>
            <h6 className="mx-4 mb-2">Track By</h6>
            <Form.Group
              className={`mb-3 mx-4 d-flex ${styles.contractRadio} gap-4`}
              // onChange={(e: any) => handleOptionChange(e, "time")}
            >
              <Form.Check
                id="alltime"
                type="radio"
                label="All Time"
                value="yes"
                // checked={trackTime === "yes"}
              />
              <Form.Check
                id="yearly"
                type="radio"
                label="Yearly"
                value="no"
                // checked={trackTime === "no"}
              />
            </Form.Group>
          </Row>
          
        </Container>
      </Form>
      <div className="d-flex align-items-center justify-content-between mt-3">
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
        deleteArgs={{contractId}}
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
