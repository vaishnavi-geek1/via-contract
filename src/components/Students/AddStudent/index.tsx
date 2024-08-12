"use client";

import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import FormDivider from "@/components/common/Forms/FormDivider";
import {
  useAddStudentsMutation,
  useLazyGetBalanceTypeQuery,
  useLazyGetBalanceValueQuery,
  useLazyGetStudentQuery,
  useUpdateStudentMutation,
} from "@/store/features/api/apiSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import styles from "./styles.module.css";
import Select from "react-select";
import { StudentSchema } from "@/schema/StudentSchema";
import TooltipOverlay from "@/components/common/TooltipOverlay";

type PropType = {
  show: boolean;
  handleClose: () => void;
  contractId: string;
  studentId: string | null;
};

type StudentSchema = z.infer<typeof StudentSchema>;

const AddStudent = ({ show, handleClose, contractId, studentId }: PropType) => {
  const isAddMode = !studentId;

  const [addStudent, { isLoading: isAddLoading, isSuccess: isAddSuccess }] =
    useAddStudentsMutation();
  const [updateStudent, { isLoading: isUpdateLoading, isSuccess: isUpdated }] =
    useUpdateStudentMutation();

  const [apiResponseMsg, setApiResponseMsg] = useState<string>("");
  const [skip, setSkip] = useState(true);
  const [studentData, setStudentData] = useState<any>("");
  const [list, setList] = useState<any>([]);
  const [balanceValues, setBalanceValues] = useState<any>([]);

  useEffect(() => {
    if (contractId && studentId) {
      setSkip(false);
    }
  }, [contractId, studentId]);

  const [getStudents] = useLazyGetStudentQuery();
  const [getBalanceTypeQuery] = useLazyGetBalanceTypeQuery();
  const [getBalanceValueQuery] = useLazyGetBalanceValueQuery();

  useEffect(() => {
    const fetchData = async () => {
      if (studentId) {
        const { data: student } = await getStudents({
          contractId,
          studentId,
        }).unwrap();
        setStudentData(student);
      }
    };
    fetchData();
  }, [contractId, studentId]);

  useEffect(() => {
    const fetchData = async () => {
      if (contractId) {
        const { data: list } = await getBalanceTypeQuery(contractId).unwrap();
        const { data: balanceValues } = await getBalanceValueQuery(
          contractId
        ).unwrap();
        setList(list);
        setBalanceValues(balanceValues);
      }
    };
    fetchData();
  }, [contractId]);

  const balanceList = list?.balanceTypeList?.map((balance: any) => ({
    value: balance.id,
    label: balance.name,
  }));

  const balanceValueList = balanceValues?.balaceValueList?.map(
    (balance: any) => ({
      value: balance.id,
      label: balance.value,
      selected: balance.selected,
    })
  );
  const defaultBalanceValue = Number(
    balanceValueList?.find((option: any) => option.selected)?.value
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
    handleSubmit,
    register,
    reset,
    setValue,
    watch,
  } = useForm<StudentSchema>({
    resolver: zodResolver(StudentSchema),
  });

  const onSubmit: SubmitHandler<StudentSchema> = async (data) => {
    try {
      data.balanceType = balanceList?.find(
        (item: any) => Number(item?.value) === Number(data?.balanceType)
      ).label as unknown as string;
      data.balanceValue = balanceValueList?.find(
        (item: any) => Number(item?.value) === Number(data?.balanceValue)
      ).label as unknown as number;
      if (isAddMode) {
        let dataObj = {
          data: {
            addExchangeStudentRequests: [
              {
                studentEntrySourceId: "",
                ...data,
              },
            ],
          },
          contractId,
        };
        const response = await addStudent(dataObj).unwrap();
        setApiResponseMsg(response?.message);
        setStudentResponse(response?.data);
        toggleShowToast();
        reset();
        handleClose();
      } else {
        let dataObj = {
          data: {
            guid: studentId,
            studentEntrySourceId: studentData?.studentEntrySource?.sourceName,
            ...data,
          },
          contractId,
        };
        const response = await updateStudent(dataObj).unwrap();
        setApiResponseMsg(response?.message);
        setStudentResponse(response?.data);
        toggleShowToast();
        reset();
        handleClose();
      }
    } catch (error: any) {
      console.log("error", error);
      setApiResponseMsg(error?.data?.error[0]?.message);
      toggleShowToast();
      handleClose();
    }
  };

  useEffect(() => {
    if (!isAddMode) {
      setValue("studentInfo.firstName", studentData.studentInfo?.firstName);
      setValue("studentInfo.lastName", studentData.studentInfo?.lastName);
      setValue("studentInfo.email", studentData.studentInfo?.email);
      setValue("studentInfo.studentId", studentData.studentInfo?.studentId);
      setValue(
        "studentInfo.primaryMajor",
        studentData.studentInfo?.primaryMajor
      );
      setValue(
        "studentInfo.primaryMinor",
        studentData.studentInfo?.primaryMinor
      );
      setValue("studentInfo.gpa", studentData.studentInfo?.gpa);
      setValue("studentInfo.homeCampus", studentData.studentInfo?.homeCampus);
      setValue("balanceType", studentData.balanceType?.id.toString());
      setValue("balanceValue", studentData.balanceValue?.id);
    } else {
      reset();
    }
  }, [
    studentData?.studentInfo,
    studentData.balanceType,
    studentData.balanceValue,
    isAddMode,
    setValue,
    reset,
  ]);

  useEffect(() => {
    if (isAddMode) {
      setStudentData("");
    }
  }, [isAddMode]);

  const onCancel = () => {
    reset();
    handleClose();
  };

  return (
    <>
      <Offcanvas placement="end" show={show} onHide={onCancel}>
        <Offcanvas.Header className="border-bottom" closeButton>
          <Offcanvas.Title>
            {isAddMode ? "Add" : "Edit"} Student Balance
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Form>
            <h6 className={`${styles.studentHead}`}>
              Enter the required information below to add a student to this
              contract balance.{" "}
              <span>Adding a student will not notify them.</span>
            </h6>

            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="firstName" className="required-field">
                  First Name
                </Form.Label>
              </div>
              <Form.Control
                className="mb-1"
                id="firstName"
                placeholder="Enter First Name"
                {...register("studentInfo.firstName")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors?.studentInfo?.firstName?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label htmlFor="lastName" className="required-field">
                Last Name
              </Form.Label>
              <Form.Control
                className="mb-1"
                id="lastName"
                placeholder="Enter Last Name"
                {...register("studentInfo.lastName")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors?.studentInfo?.lastName?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label htmlFor="email" className="required-field">
                Email
              </Form.Label>
              <Form.Control
                className="mb-1"
                id="email"
                placeholder="Enter Email Address"
                {...register("studentInfo.email")}
                maxLength={50}
              />
              <Form.Text aria-live="assertive" className="text-danger">
                {errors?.studentInfo?.email?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label
                  htmlFor="balanceType"
                  className="required-field d-flex"
                >
                  Balance Type
                  <TooltipOverlay content="Enter the balance type" />
                </Form.Label>
              </div>
              <Controller
                control={control}
                name="balanceType"
                render={({ field: { onChange, value, ref } }) => (
                  <Select
                    ref={ref}
                    inputId="balanceType"
                    placeholder={
                      <div className="select-placeholder-text">
                        Select Balance Type
                      </div>
                    }
                    value={balanceList?.find(
                      (item: any) => Number(item?.value) === Number(value)
                    )}
                    options={balanceList}
                    onChange={(e: any) => onChange(e.value.toString())}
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
                {errors?.balanceType?.message}
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label
                  htmlFor="balanceValue"
                  className="required-field d-flex"
                >
                  Balance Value
                  <TooltipOverlay content="Enter the balance value" />
                </Form.Label>
              </div>
              <Controller
                control={control}
                name="balanceValue"
                defaultValue={defaultBalanceValue}
                render={({ field: { onChange, value, ref } }) => (
                  <Select
                    ref={ref}
                    inputId="balanceValue"
                    placeholder={
                      <div className="select-placeholder-text">
                        Select Balance Value
                      </div>
                    }
                    value={balanceValueList?.find(
                      (item: any) => Number(item?.value) === Number(value)
                    )}
                    options={balanceValueList}
                    onChange={(e: any) => onChange(e.value)}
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
                {errors?.balanceValue?.message}
              </Form.Text>
            </Form.Group>

            <FormDivider label="Additional Information" />

            <Form.Group className="mb-3">
              <Form.Label htmlFor="studentId" className="d-flex">
                Student Id
                <TooltipOverlay content="Enter the student id" />
              </Form.Label>
              <Form.Control
                className="mb-1"
                id="studentId"
                placeholder="Enter Student Id"
                {...register("studentInfo.studentId")}
                maxLength={50}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label htmlFor="primaryMajor" className="d-flex">
                Primary Major
                <TooltipOverlay content="Enter the primary major" />
              </Form.Label>
              <Form.Control
                className="mb-1"
                id="primaryMajor"
                placeholder="Enter Student's Major"
                {...register("studentInfo.primaryMajor")}
                maxLength={255}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label htmlFor="primaryMinor" className="d-flex">
                Primary Minor
                <TooltipOverlay content="Enter the primary minor" />
              </Form.Label>
              <Form.Control
                className="mb-1"
                id="primaryMinor"
                placeholder="Enter Student's Minor"
                {...register("studentInfo.primaryMinor")}
                maxLength={255}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label htmlFor="gpa" className="d-flex">
                GPA
                <TooltipOverlay content="Enter the gpa" />
              </Form.Label>
              <Form.Control
                className="mb-1"
                id="gpa"
                placeholder="Enter Student's GPA"
                {...register("studentInfo.gpa")}
                maxLength={50}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label htmlFor="homeCampus" className="d-flex">
                Home Campus
                <TooltipOverlay content="Enter the home campus" />
              </Form.Label>
              <Form.Control
                className="mb-1"
                id="homeCampus"
                placeholder="Enter Student's Home Campus"
                {...register("studentInfo.homeCampus")}
                maxLength={255}
              />
            </Form.Group>

            <div className="d-flex align-items-center gap-3 justify-content-end">
              <Button variant="outline-primary" onClick={onCancel}>
                <span>Cancel</span>
              </Button>
              <Button
                variant="primary"
                disabled={isAddLoading || isUpdateLoading}
                onClick={handleSubmit(onSubmit)}
              >
                {isAddLoading || isUpdateLoading ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                    />
                    <span className="ps-2">
                      {isAddLoading ? "Creating..." : "Saving..."}
                    </span>
                  </>
                ) : (
                  <span>{isAddMode ? "Add Student" : "Save"}</span>
                )}
              </Button>
            </div>
          </Form>
        </Offcanvas.Body>
      </Offcanvas>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Student Balance"
        message={apiResponseMsg}
        type={isAddSuccess || isUpdated ? "success" : "danger"}
      />
    </>
  );
};

export default AddStudent;
