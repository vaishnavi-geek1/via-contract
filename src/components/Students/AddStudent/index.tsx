"use client";

import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import FormDivider from "@/components/common/Forms/FormDivider";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import {
  useAddStudentsMutation,
  useGetAllAssigneesQuery,
  useGetAllTagsQuery,
} from "@/store/features/api/apiSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import styles from "./styles.module.css";
import Select from "react-select";
import { StudentSchema } from "@/schema/StudentSchema";

type PropType = {
  show: boolean;
  handleClose: () => void;
  contractId: string;
};

type StudentSchema = z.infer<typeof StudentSchema>;

const AddStudent = ({ show, handleClose,contractId }: PropType) => {
  const [addStudent, { isLoading, isSuccess }] = useAddStudentsMutation();
  const { data: assignees } = useGetAllAssigneesQuery([]);

  const AssigneeList = assignees?.data.adminContactPersons.map(
    (assignee: any) => ({
      value: assignee.guid,
      label: `${assignee.firstName} ${assignee.lastName}`,
    })
  );

  const [studengtResponse, setStudentResponse] = useState({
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
  } = useForm<StudentSchema>({
    resolver: zodResolver(StudentSchema),
  });

  const onSubmit: SubmitHandler<StudentSchema> = async (data) => {
    let dataObj = {
        // studentData: [
        //     addExchangeStudentRequests: {

        //     }
        // ],
        contractId
    }
    try {
      const response = await addStudent(dataObj).unwrap();
      toggleShowToast();
      setStudentResponse(response?.data);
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
            <h6 className={`${styles.studentHead}`}>Enter the required information below to add a student to this contact balance.<span>Adding a student will not notify them.</span></h6>

            <Form.Group className="mb-3">
            <div className="d-flex">
                <Form.Label className="required-field">First Name</Form.Label>
            </div>
            <Form.Control
                className="mb-1"
                placeholder="Enter First Name"
                {...register("firstName")}
            />
            <Form.Text className="text-danger">
                {errors.firstName?.message}
            </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="required-field">Last Name</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Last Name"
                {...register("lastName")}
              />
              <Form.Text className="text-danger">
                {errors?.lastName?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="required-field">Email</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Email Address"
                {...register("email")}
              />
              <Form.Text className="text-danger">
                {errors?.email?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label className="required-field">Balance Type</Form.Label>
              </div>
              <Controller
                control={control}
                name="assignedTo"
                render={({ field }) => (
                  <Select
                    ref={field.ref}
                    placeholder="Type to select internal assignee"
                    options={AssigneeList}
                    onChange={(e: any) => field.onChange(e.value)}
                  />
                )}
              />
              <Form.Text className="text-danger">
                {errors.assignedTo?.message}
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
        title="Add Student"
        message={isSuccess ? "Student Created" : "Error Creating"}
        type={isSuccess ? "success" : "danger"}
      />
    </>
  );
};

export default AddStudent;
