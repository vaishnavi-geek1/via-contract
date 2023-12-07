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

const AddStudent = ({ show, handleClose }: PropType) => {
  const [addOrg, { isLoading, isSuccess }] = useAddOrganizationMutation();
  const { data: assignees } = useGetAllAssigneesQuery([]);
  const { data: tags } = useGetAllTagsQuery([]);

  const AssigneeList = assignees?.data.adminContactPersons.map(
    (assignee: any) => ({
      value: assignee.guid,
      label: `${assignee.firstName} ${assignee.lastName}`,
    })
  );

  const TagList = tags?.data.tags.map((tag: any) => ({
    value: tag.guid,
    label: tag.name,
  }));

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
      let tags = getValues("tags").map((tag: any) => {
        return {
          guid: tag.value,
        };
      });
      data.tags = tags;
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
      <Offcanvas placement="end" show={show} onHide={onCancel}>
        <Offcanvas.Header className="border-bottom" closeButton>
          <Offcanvas.Title>Add Student Balance</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Form>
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
        
            <FormDivider label="Additional Information" />
       
            <Form.Group className="mb-3">
              <Form.Label>Student Id</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Student Id"
                {...register("primaryContactDTO.contactNumber")}
              />
              <Form.Text className="text-danger">
                {errors.primaryContactDTO?.contactNumber?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Primary Major</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Student's Major"
                {...register("primaryContactDTO.contactNumber")}
              />
              <Form.Text className="text-danger">
                {errors.primaryContactDTO?.contactNumber?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Primary Minor</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Student's Minor"
                {...register("primaryContactDTO.contactNumber")}
              />
              <Form.Text className="text-danger">
                {errors.primaryContactDTO?.contactNumber?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>GPA</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Student's Major"
                {...register("primaryContactDTO.contactNumber")}
              />
              <Form.Text className="text-danger">
                {errors.primaryContactDTO?.contactNumber?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Home Campus</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Student's Major"
                {...register("primaryContactDTO.contactNumber")}
              />
              <Form.Text className="text-danger">
                {errors.primaryContactDTO?.contactNumber?.message}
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
                  <span>Add Student</span>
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

export default AddStudent;
