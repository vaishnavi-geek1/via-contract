"use client";

import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import FormDivider from "@/components/common/Forms/FormDivider";
import {
  useAddStudentsMutation,
  useGetAllAssigneesQuery,
  useGetBalanceTypeQuery,
  useGetStudentQuery,
  useUpdateStudentMutation
} from "@/store/features/api/apiSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import styles from "./styles.module.css";
import Select from "react-select";
import { StudentSchema } from "@/schema/StudentSchema";

type PropType = {
  show: boolean;
  handleClose: () => void;
  contractId: string;
  studentId: string | null;
};

type StudentSchema = z.infer<typeof StudentSchema>;

const AddStudent = ({ show, handleClose,contractId,studentId }: PropType) => {
  const isAddMode = !studentId;
  const [addStudent, { isLoading, isSuccess }] = useAddStudentsMutation();
  const [updateStudent, { isLoading: isUpdating, isSuccess: isUpdated }] =
    useUpdateStudentMutation();
  const { data: student } = useGetStudentQuery({ contractId, studentId });
  const { data: assignees } = useGetAllAssigneesQuery([]);
  const { data: list } = useGetBalanceTypeQuery(contractId);
  let selectedBalanceTypeVal:any = student?.data?.balanceType
  console.log(selectedBalanceTypeVal,'selectedBalanceTypeVal')
  const balanceList = list?.data.balanceTypeList.map(
    (balance: any) => ({
      value: balance.id,
      label: `${balance.name}`,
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
    setValue,
  } = useForm<StudentSchema>({
    resolver: zodResolver(StudentSchema),
  });

  const onSubmit: SubmitHandler<StudentSchema> = async (data) => {
    console.log(student,data,'data')
    debugger
    try {
      if(isAddMode){
        const dataObj = {
          data: {
            addExchangeStudentRequests: [{
              balanceType: data?.balanceType,
              studentEntrySourceId: '',
              ...data
            }],
          },
          contractId
        }
        const response = await addStudent(dataObj).unwrap();
        toggleShowToast();
        setStudentResponse(response?.data);
        reset();
        handleClose();
      }else {
        const dataObj = {
          data: {
            guid: studentId,
            balanceType: "Outgoing",
            studentEntrySourceId: student?.data?.studentEntrySource?.sourceName,
            ...data
          },
          contractId
        }
        const response = await updateStudent(dataObj).unwrap();
        setStudentResponse(response?.data);
        toggleShowToast();
        reset();
        handleClose();
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    // const balaceTypeSelectedValue = {
    //   value: student?.balanceType?.id,
    //   label: `${student?.balanceType?.name}`,
    // }
    if (!isAddMode) {
      setValue("studentInfo.firstName", student?.data?.studentInfo.firstName);
      setValue("studentInfo.lastName", student?.data?.studentInfo?.lastName);
      setValue("studentInfo.email", student?.data?.studentInfo?.email);
      setValue("studentInfo.studentId", student?.data?.studentInfo.studentId);
      setValue("studentInfo.primaryMajor", student?.data?.studentInfo.primaryMajor);
      setValue("studentInfo.primaryMinor", student?.data?.studentInfo.primaryMinor);
      setValue("studentInfo.gpa", student?.data?.studentInfo.gpa);
      setValue("studentInfo.homeCampus", student?.data?.studentInfo.homeCampus);
      //setValue("balanceType", balaceTypeSelectedValue);
    }
    // student?.data?.studentInfo?.firstName,
    // student?.data?.studentInfo?.lastName,
    // student?.data?.studentInfo?.email,
    // student?.data?.studentInfo?.studentId,
    // student?.data?.studentInfo?.primaryMajor,
    // student?.data?.studentInfo.primaryMinor,
    // student?.data?.studentInfo.gpa,
    // student?.data?.studentInfo.homeCampus,
    // student?.data?.balanceType,
    // isAddMode,
    // setValue
  },[student?.data]);

  const onCancel = () => {
    reset();
    handleClose();
  };

  return (
    <>
      <Offcanvas placement="end" show={show} onHide={onCancel}>
        <Offcanvas.Header className="border-bottom" closeButton>
          <Offcanvas.Title>{isAddMode ? 'Add' : 'Edit'} Student Balance</Offcanvas.Title>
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
              {...register("studentInfo.firstName")}
            />
              <Form.Text className="text-danger">
                {errors?.studentInfo?.firstName?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="required-field">Last Name</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Last Name"
                {...register("studentInfo.lastName")}
              />
              <Form.Text className="text-danger">
                {errors?.studentInfo?.lastName?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="required-field">Email</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Email Address"
                {...register("studentInfo.email")}
              />
              <Form.Text className="text-danger">
                {errors?.studentInfo?.email?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label className="required-field">Balance Type</Form.Label>
              </div>
              <Controller
                control={control}
                name="balanceType"
                render={({ field: { onChange, value, ref }}) => (
                  <Select
                    ref={ref}
                    placeholder="Type to select internal assignee"
                    value={student?.data &&  value}
                    options={balanceList}
                    onChange={student?.data ? onChange : (e: any) => onChange(e.label)}
                  />
                )}
              />
              <Form.Text className="text-danger">
                {errors?.balanceType?.message}
              </Form.Text>
            </Form.Group>
        
            <FormDivider label="Additional Information" />
       
            <Form.Group className="mb-3">
              <Form.Label>Student Id</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Student Id"
                {...register("studentInfo.studentId")}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Primary Major</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Student's Major"
                {...register("studentInfo.primaryMajor")}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Primary Minor</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Student's Minor"
                {...register("studentInfo.primaryMinor")}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>GPA</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Student's Major"
                {...register("studentInfo.gpa")}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Home Campus</Form.Label>
              <Form.Control
                className="mb-1"
                placeholder="Enter Student's Major"
                {...register("studentInfo.homeCampus")}
              />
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
                  <span>{isAddMode ? 'Add Student' : 'Save'}</span>
                )}
              </Button>
            </div>
          </Form>
        </Offcanvas.Body>
      </Offcanvas>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Student"
        message={isSuccess || isUpdated ? isSuccess ? "Student Created" : "Changes Saved" : "Error Adding"}
        type={isSuccess || isUpdated ? "success" : "danger"}
      />
    </>
  );
};

export default AddStudent;
