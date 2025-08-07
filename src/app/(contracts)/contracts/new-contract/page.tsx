"use client";

import { nunito, open_sans } from "@/app/fonts";
import styles from "./styles.module.css";
import Sidebar from "@/components/Sidebar";
import { Col, Row, Form, Button, Breadcrumb, Spinner } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import {
  useAddContractsMutation,
  useGetAllAssigneesQuery,
  useGetContractsTypesQuery,
  useGetPartnerOrgDetailsQuery,
  useGetPartnerOrgsQuery,
  useLazyGetPrimaryContractsQuery,
  useUploadConDocumentsMutation,
} from "@/store/features/api/apiSlice";
import { SubmitHandler, useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContractSchema } from "@/schema/ContractSchema";
import ToastNotification from "@/components/common/ToastNotification";
import moment from "moment";
import Select from "react-select";
import CreateOrganization from "@/components/Organizations/CreateOrganization";
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import AccessWrapper from "@/components/AccessWrapper";
import Link from "next/link";

type PropType = {
  show: boolean;
  handleClose: () => void;
  conResponse?: any;
  conIds?: any;
};

type ContactOption = {
  label: string;
  value: string;
  isDisabled?: boolean;
};

type ContractSchema = z.infer<typeof ContractSchema>;

const Page = () => {
  const router = useRouter();
  const [apiResponseMsg, setApiResponseMsg] = useState<string>("");
  const [position, setPosition] = useState<string | any>("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [showCreateOrg, setShowCreateOrg] = useState(false);
  const [expiryDate, setExpiryDate] = useState(null);
  const [effectiveDate, setEffectiveDate] = useState(null);
  const [associateValue, setAssociateValue] = useState<string | any>("");
  let [contact, setContact] = useState<string | any>("");
  const [trackBalance, setTrackBalance] = useState("yes");
  const [trackTime, setTrackTime] = useState("alltime");
  const [contactId, setContactId] = useState(null);
  const [activeStep, setActiveStep] = useState(1);
  const [effectiveDateError, setEffectiveDateError] = useState("");
  const [expiryDateError, setExpiryDateError] = useState("");
  const [associateValueError, setAssociateValueError] = useState("");
  const [contactValueError, setContactValueError] = useState("");
  const [primaryContacts, setPrimaryContacts] = useState([]);
  const [addContract, { isLoading: isAddingLoad, isSuccess, isError }] =
    useAddContractsMutation();
  const [addConRes, setAddConRes] = useState("");
  const { data: orgs } = useGetPartnerOrgsQuery(null);
  const [showToast, setShowToast] = useState(false);
  const [uploadErr, setUploadErr] = useState<string | any>("");
  const [uploadFileArr, setUploadFileArr] = useState<string | any>([]);
  const { data: assignees } = useGetAllAssigneesQuery<any>([]);
  const { data: contractTypes } = useGetContractsTypesQuery([]);
  const [getPrimaryContracts] = useLazyGetPrimaryContractsQuery();
  const [
    uploadConDocuments,
    { isLoading: isUploading, isSuccess: isUploaded },
  ] = useUploadConDocumentsMutation();

  let activeNewContractType =
    typeof window !== "undefined" && window?.location?.href?.split("?")?.[1];

  let partnerOrgId =
    typeof window !== "undefined" && window?.location?.href?.split("=")?.[1];
  const { data: partnerOrg } = useGetPartnerOrgDetailsQuery(partnerOrgId);
  let contractResGuid: any = addConRes;
  let contractId: any = contractResGuid?.data?.guid;
  let primaryContact: any = primaryContacts?.[0];

  const AssigneeList = assignees?.data.map((assignee: any) => ({
    value: assignee.guid,
    label:
      assignee.firstName.length > 1
        ? `${assignee.email} (${assignee.firstName} ${assignee.lastName})`
        : `${assignee.email}`,
  }));

  const ContractTypeList = contractTypes?.data?.map((contractsType: any) => ({
    label: contractsType.name,
    value: contractsType.id,
  }));

  const orgOptions = orgs?.data?.map((item: any) => ({
    label: item.orgName,
    value: item.orgName,
  })) || [];

  const orgSelectOptions = [
    {
      label: "Select Associated Organization",
      value: "",
      isDisabled: true,
    },
    ...orgOptions,
    {
      label: "+ Create a New Organization",
      value: "create_new",
    },
  ];

  const contactOptions: ContactOption[] = [
    {
      label: "Select Primary Contact",
      value: "",
      isDisabled: true,
    },
    ...primaryContacts?.map((item: any) => ({
      label: `${item.firstName} ${item.lastName}`,
      value: item.guid,
    })) ?? [],
  ];

  useEffect(() => {
    if (window?.innerWidth < 640) {
      setPosition("bottom");
    } else {
      setPosition("right");
    }
  }, [position]);

  useEffect(() => {
    const fetchData = async () => {
      if (associateValue && contactId) {
        const { data: contacts } = await getPrimaryContracts(
          contactId
        ).unwrap();
        setPrimaryContacts(contacts);
        setContact("");
      }
    };

    fetchData();
  }, [associateValue, contactId]);

  useEffect(() => {
    const fetchData = async () => {
      if (partnerOrgId != undefined) {
        const { data: contacts } = await getPrimaryContracts(
          partnerOrgId
        ).unwrap();
        setPrimaryContacts(contacts);
      }
    };

    fetchData();
  }, [partnerOrgId]);

  useEffect(() => {
    if (partnerOrgId != undefined) {
      setAssociateValue(partnerOrg?.data?.orgName);
      if (activeNewContractType) {
        setContact(primaryContact?.guid);
      }
    }
  }, [partnerOrg, primaryContact]);

  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const onChangeEffective = (date: any) => {
    setEffectiveDate(date);
    setEffectiveDateError("");
  };

  const onChangeExpiry = (date: any) => {
    setExpiryDate(date);
    setExpiryDateError("");
  };

  const onChangeAssociate = (e: any) => {
    let createNewOrg = e.target.value.includes("+");
    let filterContactList = orgs?.data?.filter(
      (item: any) => item?.orgName === e.target.value
    );
    let getContactId = filterContactList?.[0]?.guid;
    if (createNewOrg) {
      setShowCreateOrg(true);
      setContact("");
      setAssociateValue("");
      setContactId(null);
    } else {
      setAssociateValue(e.target.value);
      setContactId(getContactId);
    }
  };

  const handleCloseCreateOrg = () => {
    setShowCreateOrg(!showCreateOrg);
    setAssociateValue("");
    setContact("");
  };

  const onBackClick = () => {
    if (activeStep <= 1) {
      router.push("/contracts");
    } else {
      setActiveStep(activeStep - 1);
    }
    resetForm();
  };

  const handleOptionChange = (e: any, type: string) => {
    if (type === "balance") {
      setTrackBalance(e.target.value);
    }
    if (type === "time") {
      setTrackTime(e.target.value);
    }
  };

  const onChangeContact = (e: any) => {
    setContact(e.target.value);
  };

  const {
    control,
    formState: { errors, isSubmitSuccessful },
    handleSubmit,
    register,
    reset,
    watch,
    setError,
    setFocus,
  } = useForm<ContractSchema>({
    resolver: zodResolver(ContractSchema),
  });

  useEffect(() => {
    if (errors?.assignedTo || errors?.contractName || errors?.contractType) {
      if (!effectiveDate || effectiveDate === null) {
        setEffectiveDateError("Contract effective date is required");
      }
      if (!expiryDate || expiryDate === null) {
        setExpiryDateError("Contract expiry date is required");
      }
      if (!associateValue || associateValue === null) {
        setAssociateValueError("Associated partner organization is required");
      }
      if (!contact || contact === null) {
        setContactValueError("Contract primary contact is required");
      }
    }
  }, [errors?.assignedTo, errors?.contractName, errors?.contractType]);

  let checkContractType = watch("contractType");
  const onSubmit: SubmitHandler<ContractSchema> = async (data) => {
    setApiResponseMsg("");
    let partnerOrgGuid = orgs?.data?.filter(
      (item: any) => item?.orgName === associateValue
    );
    const originalEffectiveDate = moment(effectiveDate).utcOffset(
      "+05:30",
      true
    );
    const utcEffectiveDate = moment.utc(
      originalEffectiveDate.format("YYYY-MM-DDTHH:mm:ss.SSS")
    );
    const effectiveDateFormat = utcEffectiveDate.toISOString();

    const originalExpiryDate = moment(expiryDate).utcOffset("+05:30", true);
    const utcExpiryDate = moment.utc(
      originalExpiryDate.format("YYYY-MM-DDTHH:mm:ss.SSS")
    );
    const expiryDateFormat = utcExpiryDate.toISOString();

    let isPassExpiry: any = expiryDateFormat < effectiveDateFormat;
    let isGreaterEffective: any = effectiveDateFormat > expiryDateFormat;
    if (isPassExpiry !== undefined && isPassExpiry) {
      setExpiryDateError("Expiry date should be greater than effective date");
      return;
    }
    if (isGreaterEffective !== undefined && isGreaterEffective) {
      setEffectiveDateError(
        "Effective date should not be greater than expiry date"
      );
      return;
    }
    if (!effectiveDate || effectiveDate === null) {
      setEffectiveDateError("Contract effective date is required");
      return;
    }
    if (!expiryDate || expiryDate === null) {
      setExpiryDateError("Contract expiry date is required");
      return;
    }
    if (!associateValue || associateValue === null) {
      setAssociateValueError("Associated partner organization is required");
      return;
    }
    if (/^\s*$/.test(data?.contractName)) {
      setError("contractName", { message: "Contract Name must be entered" });
      setFocus("contractName");
      return false;
    }
    if (!contact || contact === null) {
      setContactValueError("Contract primary contact is required");
    } else {
      let checkSelectedPartnerDetail: any[] = primaryContacts?.filter(
        (item: any) => item?.guid === contact
      );

      const contactGuid = checkSelectedPartnerDetail?.[0]?.guid;
      let dataObj = {
        contractName: data?.contractName,
        effectiveDate: effectiveDateFormat,
        expiryDate: expiryDateFormat,
        contractType: data?.contractType,
        totalValue: data?.totalValue,
        trackBalance:
          checkContractType === "General"
            ? false
            : trackBalance === "yes"
            ? true
            : false,
        balance: {
          incomingBalance: data?.inComingBalance,
          outgoingBalance: data?.outGoingBalance,
        },
        assignedTo: data?.assignedTo,
        partnerOrganizationDetails: {
          partnerOrgId: partnerOrgGuid?.[0]?.guid,
          primaryContactPersonId: contactGuid,
        },
        trackBy: trackTime,
      };
      if (activeStep === 1) {
        try {
          const response = await addContract(dataObj).unwrap();
          setAddConRes(response);
          setActiveStep(activeStep + 1);
          resetForm();
          setApiResponseMsg(response?.message);
          toggleShowToast();
        } catch (error: any) {
          console.log("error", error);
          if (error?.data?.error[0]?.message) {
            setApiResponseMsg(error?.data?.error[0]?.message);
          }
          toggleShowToast();
        }
      }
    }
  };

  const handleUploadSubmit = async () => {
    uploadDocuments();
  };

  const uploadDocuments = async () => {
    let uploadData: any = uploadFileArr;
    let formData = new FormData();
    uploadData.forEach((file: any, i: any) => {
      formData.append(`document`, file, file.name);
    });

    try {
      const response = await uploadConDocuments({
        formData,
        contractId,
      }).unwrap();
      if (response) {
        setActiveStep(activeStep + 1);
      }
    } catch (error) {
      setActiveStep(activeStep + 1);
    }
  };

  const resetForm = () => {
    reset();
    setEffectiveDate(null);
    setExpiryDate(null);
    if (!activeNewContractType) {
      setAssociateValue(null);
      setContact(null);
    }
    setEffectiveDateError("");
    setExpiryDateError("");
    setAssociateValueError("");
    setContactValueError("");
  };

  const renderRedirection = () => {
    router.push(contractResGuid?.data?.guid);
  };

  const onRedirection = () => {
    router.push("/contracts");
  };

  const handleFilesChange = (files: File[]) => {
    setUploadErr("");
    if (files?.length === 0) {
      setUploadErr(
        "The file you choose is not valid, kindly choose File Types: .doc, .docx, .pdf, .xls, .xlsx, .csv, .png, .jpeg"
      );
    }
    for (let i = 0; i < files.length; i++) {
      let checkFileSize = files[i].size / 1024 / 1024;
      if (checkFileSize <= 10) {
        uploadFileArr.push(files[i]);
      }
      if (checkFileSize > 10) {
        setUploadErr("File size is greater than maximum limit");
      }
    }
    setUploadFileArr(uploadFileArr);
  };

  const onDelete = (item: any) => {
    setUploadFileArr([
      ...uploadFileArr.filter((data: any) => data?.name !== item?.name),
    ]);
    setUploadErr("");
  };

  const getMinExpDate = (originalDate: Date) => {
    let dateObj = new Date(originalDate.getTime());
    dateObj.setDate(dateObj.getDate() + 1);
    return dateObj;
  };

  const renderStepOneForm = () => {
    if (activeNewContractType) {
      if (!associateValue) {
        return (
          <div className="d-flex justify-content-center align-items-center mx-3 p-4 bg-body rounded-4 vh-100">
            Loading. Please wait...
          </div>
        );
      } else {
        return renderStepOne();
      }
    } else {
      return renderStepOne();
    }
  };

  const renderStepOne = () => {
    return (
      <section>
        <title>New Contract</title>
        <h2
          className={`mt-5 mb-0 ${nunito.className} ${styles.subHead} ${styles.title}`}
        >
          Contract Details
        </h2>
        <div className={`mt-3 ${styles.contract_form}`}>
          <div>
            <Form.Label className="d-flex" htmlFor="contractName">
              Contract Name
              <span className={`${styles.star_Icon}`}>*</span>
              <TooltipOverlay
                placement={position}
                content="Give a descriptive name of the contract for easy identification."
              />
            </Form.Label>
            <Form.Control
              id="contractName"
              className="mb-1"
              placeholder="Enter Contract Name"
              {...register("contractName")}
              maxLength={1000}
              autoFocus
            />
            <Form.Text aria-live="assertive" className="text-danger">
              {errors.contractName?.message}
            </Form.Text>
          </div>
          <Row className={`mt-4 ${styles.type}`}>
            <Col lg={6}>
              <Form.Label className="d-flex" htmlFor="effectiveDate">
                Contract Effective Date
                <span className={`${styles.star_Icon}`}>*</span>
                <TooltipOverlay
                  placement={position}
                  content="Set the start date from which the contract becomes active."
                />
              </Form.Label>
              <div
                className={`${styles.contractDropdown}`}
                onClick={(e) => e.stopPropagation()}
              >
                <DatePicker
                  id="effectiveDate"
                  selected={effectiveDate}
                  onChange={(date: any) => onChangeEffective(date)}
                  showYearDropdown
                  scrollableMonthYearDropdown
                  placeholderText="MM/DD/YYYY"
                  className="border rounded"
                  showIcon
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {effectiveDateError}
                </Form.Text>
              </div>
            </Col>
            <Col lg={6}>
              <Form.Label className="d-flex" htmlFor="expiryDate">
                Contract Expiry Date
                <span className={`${styles.star_Icon}`}>*</span>
                <TooltipOverlay
                  placement={position}
                  content="Specify the date when this contract will expire."
                />
              </Form.Label>
              <div className={`${styles.contractDropdown}`}>
                <DatePicker
                  id="expiryDate"
                  selected={expiryDate}
                  onChange={(date: any) => onChangeExpiry(date)}
                  minDate={
                    effectiveDate ? getMinExpDate(effectiveDate) : new Date()
                  }
                  showYearDropdown
                  scrollableMonthYearDropdown
                  placeholderText="MM/DD/YYYY"
                  className="border rounded"
                  showIcon
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {expiryDateError}
                </Form.Text>
              </div>
            </Col>
          </Row>

          <Form.Group className="mt-4">
            <div className="d-flex">
              <Form.Label className="required-field" htmlFor="assignedTo">
                Assigned To
              </Form.Label>
              <TooltipOverlay
                placement={position}
                content="Select the internal team member responsible for overseeing this contract."
              />
            </div>
            <Controller
              control={control}
              name="assignedTo"
              render={({ field }) => (
                <Select
                  inputId="assignedTo"
                  id="assignedTo"
                  aria-label="Select Assigned To"
                  ref={field.ref}
                  placeholder={
                    <div className="select-placeholder-text">
                      Select Assigned To
                    </div>
                  }
                  options={AssigneeList}
                  onChange={(e: any) => field.onChange(e.value)}
                  theme={(theme: any) => ({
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

          <Row className={`mt-4 ${styles.type}`}>
            <Col md={6}>
              <Form.Group className="mt-1">
                <div className="d-flex">
                  <Form.Label
                    className="required-field"
                    htmlFor="contract-type"
                  >
                    Contract Type
                  </Form.Label>
                  <TooltipOverlay
                    placement={position}
                    content="Choose the type of contract, such as exchange or general. Exchange contracts will allow you to track balances."
                  />
                </div>
                <Controller
                  control={control}
                  name="contractType"
                  render={({ field }) => (
                    <Select
                      inputId="contract-type"
                      id="contract-type"
                      aria-label="Select Contract type"
                      ref={field.ref}
                      placeholder={
                        <div className="select-placeholder-text">
                          Select Contract Type
                        </div>
                      }
                      options={ContractTypeList}
                      onChange={(e: any) => field.onChange(e.label)}
                      theme={(theme: any) => ({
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
                  {errors.contractType?.message}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Label className="d-flex" htmlFor="totalValue">
                Total Value
                <TooltipOverlay
                  placement={position}
                  content="Enter the financial value of the contract."
                />
              </Form.Label>
              <div className={`${styles.input__view}`}>
                <Form.Control
                  type="number"
                  min="0"
                  id="totalValue"
                  className="mb-1"
                  placeholder="Enter Total Value"
                  {...register("totalValue")}
                />
              </div>
              <Form.Text aria-live="assertive" className="text-danger">
                {errors.totalValue?.message}
              </Form.Text>
            </Col>
          </Row>

          {checkContractType === "Exchange" && (
            <div className="container-fluid px-4 py-4 border rounded">
              <Row className="mx-auto">
                <Col md={1} className="px-0">
                  <Image
                    src="/track-balance.png"
                    fill
                    alt="avatar"
                    className={`${styles.balanceImg}`}
                  />
                </Col>

                <Col md={10} className="px-0">
                  <h6 className={`${open_sans.className}`}>Track Balances?</h6>
                  <p className={`${open_sans.className}`}>
                    Tracking balances will enable you to associate this contract
                    to programs or terms and automatically pull student counts
                    from Via Global or Via Inbound. You can change this later.
                  </p>
                  <Form.Group
                    className={`mb-3 d-flex ${styles.contractRadio} gap-4`}
                    onChange={(e: any) => handleOptionChange(e, "balance")}
                  >
                    <Form.Check
                      id="yes"
                      type="radio"
                      label="Yes"
                      value="yes"
                      checked={trackBalance === "yes"}
                    />
                    <Form.Check
                      id="no"
                      type="radio"
                      label="No"
                      value="no"
                      checked={trackBalance === "no"}
                    />
                  </Form.Group>

                  {trackBalance === "yes" && (
                    <>
                      <Row className="mt-4 mb-4">
                        <Col md={4}>
                          <Form.Label
                            htmlFor="incoming-balance"
                            className="d-flex"
                          >
                            Incoming Balance
                            <TooltipOverlay
                              placement={position}
                              content="Record the count of incoming students under this contract."
                            />
                          </Form.Label>
                          <div className={`${styles.input__view}`}>
                            <Form.Control
                              id="incoming-balance"
                              className="mb-1"
                              placeholder="2"
                              min="0"
                              {...register("inComingBalance")}
                              maxLength={999999999}
                              type="number"
                            />
                          </div>
                          <Form.Text
                            aria-live="assertive"
                            className="text-danger"
                          >
                            {errors.inComingBalance?.message}
                          </Form.Text>
                        </Col>
                        <Col md={4}>
                          <Form.Label
                            className="d-flex"
                            htmlFor="outgoing-balance"
                          >
                            Outgoing Balance
                            <TooltipOverlay
                              placement={position}
                              content="Record the count of outgoing students under this contract."
                            />
                          </Form.Label>
                          <div className={`${styles.input__view}`}>
                            <Form.Control
                              id="outgoing-balance"
                              placeholder="3"
                              min="0"
                              className="form-control"
                              {...register("outGoingBalance")}
                              maxLength={999999999}
                              type="number"
                            />
                          </div>
                          <Form.Text
                            aria-live="assertive"
                            className="text-danger"
                          >
                            {errors.outGoingBalance?.message}
                          </Form.Text>
                        </Col>
                      </Row>

                      <div className="d-flex">
                        <p className={`${open_sans.className}`}>Track By</p>
                        <TooltipOverlay
                          placement={position}
                          content="Choose track by"
                        />
                      </div>
                      <p className={`${open_sans.className}`}>
                        Choose how you would like to keep track of your exchange
                        balances. If selecting by year, balances will reset 1
                        year after the contract’s effective date. You will still
                        be able to report on historic data. You can change this
                        later.
                      </p>
                      <Form.Group
                        className={`mb-3 d-flex ${styles.contractRadio} gap-4`}
                        onChange={(e: any) => handleOptionChange(e, "time")}
                      >
                        <Form.Check
                          id="alltime"
                          type="radio"
                          label="All Time"
                          value="alltime"
                          checked={trackTime === "alltime"}
                        />
                        <Form.Check
                          id="yearly"
                          type="radio"
                          label="Yearly"
                          value="yearly"
                          checked={trackTime === "yearly"}
                        />
                      </Form.Group>
                    </>
                  )}
                </Col>
              </Row>
            </div>
          )}

          <hr></hr>

          <h2 className={`mt-3 ${nunito.className} ${styles.subHead}`}>
            Partner Organization Details
          </h2>
          <div className="mt-3">
            <div>
              <Form.Label className="d-flex" htmlFor="partner-org">
                Associated Partner Organization
                {!activeNewContractType && (
                  <span className={`${styles.star_Icon}`}>*</span>
                )}
                <TooltipOverlay
                  placement={position}
                  content="Link the contract to a partner organization."
                />
              </Form.Label>
              <div className={`${styles.input__view}`}>
                {/* <Form.Select
                  id="partner-org"
                  aria-label="partner-org"
                  onChange={(e) => onChangeAssociate(e)}
                  value={associateValue}
                  disabled={associateValue && activeNewContractType && true}
                >
                  <option value="" disabled>
                    Select Associated Organization
                  </option>
                  {orgs?.data?.map((item: any, i: any) => {
                    return (
                      <option key={i} value={item.orgName}>
                        {item?.orgName}
                      </option>
                    );
                  })}
                  <option className={`${styles.createlink}`}>
                    + Create a New Organization
                  </option>
                </Form.Select> */}
                  <Select
                  inputId="partner-org"
                  value={
                    orgOptions.find((opt:any) => opt.value === associateValue) ?? null
                  }
                  onChange={(selected) => {
                    const value = selected?.value;
                    if (value === "create_new") {
                      setShowCreateOrg(true);
                      setContact("");
                      setAssociateValue("");
                      setContactId(null);
                    } else {
                      const match = orgs?.data?.find(
                        (item: any) => item?.orgName === value
                      );
                      setAssociateValue(value);
                      setContactId(match?.guid ?? null);
                    }
                  }}
                  options={orgSelectOptions}
                  placeholder="Select Associated Organization"
                  classNamePrefix="react-select"
                  isClearable
                  theme={(theme) => ({
                    ...theme,
                    colors: {
                      ...theme.colors,
                      primary25: "#DEE2E6",
                      primary: "#446372",
                    },
                  })}
                  styles={{
                    menu: (base) => ({ ...base, zIndex: 3 }),
                    option: (provided, state) => ({
                      ...provided,
                      backgroundColor: state.isSelected
                        ? "#446372"
                        : state.isFocused
                        ? "#DEE2E6"
                        : undefined,
                      color: state.data.isDisabled ? "#6c757d" : state.isSelected ? "#fff" : "#000",
                      fontStyle: state.data.isDisabled ? "italic" : "normal",
                      cursor: state.data.isDisabled ? "not-allowed" : "pointer",
                    }),
                  }}
                />
              </div>
              {(!associateValue || associateValue === null) && (
                <Form.Text aria-live="assertive" className="text-danger">
                  {associateValueError}
                </Form.Text>
              )}
            </div>

            <div className="mt-4">
              <Form.Label className="d-flex" htmlFor="primary-contact">
                Contract Primary Contact
                <span className={`${styles.star_Icon}`}>*</span>
                <TooltipOverlay
                  placement={position}
                  content="Select the main contact for this contract"
                />
              </Form.Label>
              <div className={`${styles.input__view}`}>
                {/* <Form.Select
                  id="primary-contact"
                  aria-label="primary-contact"
                  value={contact}
                  onChange={(e) => onChangeContact(e)}
                >
                  <option value="" disabled>
                    Select Primary Contact
                  </option>
                  {primaryContacts?.map((item: any, i: any) => {
                    return (
                      <option key={i} value={item.guid}>
                        {item?.firstName + " " + item?.lastName}
                      </option>
                    );
                  })}
                </Form.Select> */}
                <Select
                  inputId="primary-contact"
                  value={
                    contact
                      ? contactOptions.find((opt) => opt.value === contact) ?? null
                      : null
                  }
                  onChange={(selected) => {
                    setContact(selected?.value ?? "");
                  }}
                  options={contactOptions}
                  placeholder="Select Primary Contact"
                  classNamePrefix="react-select"
                  theme={(theme) => ({
                    ...theme,
                    colors: {
                      ...theme.colors,
                      primary25: "#DEE2E6",
                      primary: "#446372",
                    },
                  })}
                  styles={{
                    menu: (base) => ({ ...base, zIndex: 3 }),
                    option: (provided, state) => ({
                      ...provided,
                      backgroundColor: state.isSelected
                        ? "#446372"
                        : state.isFocused
                        ? "#DEE2E6"
                        : undefined,
                      color: state.data.isDisabled ? "#6c757d" : state.isSelected ? "#fff" : "#000",
                      fontStyle: state.data.isDisabled ? "italic" : "normal",
                      cursor: state.data.isDisabled ? "not-allowed" : "pointer",
                    }),
                  }}
                />
                {(!contact || contact === null) && (
                  <Form.Text aria-live="assertive" className="text-danger">
                    {contactValueError}
                  </Form.Text>
                )}
              </div>

              <CreateOrganization
                show={showCreateOrg}
                handleClose={handleCloseCreateOrg}
              />
            </div>
          </div>
        </div>
      </section>
    );
  };

  const renderStepTwo = () => {
    return (
      <Col lg={10} className="mx-auto">
        <h5 className="mt-5 mb-2">Upload Contract Documents</h5>
        <p className={`${nunito.className} mb-0`}>
          Select your contract documents and upload, or select Next to skip and
          add later.
        </p>
        <div className="my-4">
          <FileUpload
            onFilesChange={handleFilesChange}
            onFileDelete={(item: any) => onDelete(item)}
            error={uploadErr}
            filesList={uploadFileArr}
          />
        </div>
      </Col>
    );
  };

  const renderFinalStep = () => {
    return (
      <Col lg={8} className="mx-auto">
        <Image
          src="/success.png"
          fill
          alt="avatar"
          className={`${styles.successImg}`}
        />
        <div className="mx-auto w-100">
          <h5 className="mt-4 mb-2 d-flex justify-content-center">
            Contract Created!
          </h5>
          <h6
            className={`${nunito.className} mb-0 d-flex justify-content-center`}
          >
            Select what you’d like to do next.
          </h6>
        </div>
        <div
          className={`mt-5 mb-5 d-flex justify-content-center gap-4 ${styles.finalBtns}`}
        >
          <Button onClick={() => onRedirection()} variant="outline-secondary">
            <span className="fw-bold">Go Back to Contracts</span>
          </Button>
          <Button onClick={() => renderRedirection()}>
            Go to Contract{" "}
            <span aria-hidden="true" className="bi bi-arrow-right-short"></span>
          </Button>
        </div>
      </Col>
    );
  };

  return (
    <>
      <Header />
      <main className="d-flex">
        <Sidebar />
        <AccessWrapper pageName="new contract" featureName="Contracts">
          <div className="container-fluid px-4 bg-light">
            <Breadcrumb className="pt-3">
              <Breadcrumb.Item onClick={() => router.push("/")}>
                Home
              </Breadcrumb.Item>
              <Breadcrumb.Item onClick={() => router.push("/contracts")}>
                Contracts
              </Breadcrumb.Item>
              <Breadcrumb.Item active>New Contract</Breadcrumb.Item>
            </Breadcrumb>
            <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
              <div>
                <h1 className={`${nunito.className} ${styles.page__title}`}>
                  New Contract
                </h1>
                <span className="">
                  Enter the required information below to create a contract.
                </span>
              </div>
            </div>

            <div className="d-xl-flex d-lg-flex d-sm-flex justify-content-between">
              <div className={`mt-5 w-100 ${styles.create_contract_con}`}>
                <div className="d-xl-flex d-lg-flex d-sm-flex">
                  <div className="d-flex">
                    {activeStep === 1 ? (
                      <div className={`${styles.count} ${styles.activeCount}`}>
                        1
                      </div>
                    ) : (
                      (activeStep === 2 || activeStep === 3) && (
                        <div
                          className={`${styles.count} ${styles.succesCount}`}
                        >
                          <span
                            aria-hidden="true"
                            className="bi bi-check"
                          ></span>
                        </div>
                      )
                    )}
                    <span>Contract Information </span>
                  </div>
                  <div className={`${styles.stepperBar}`}></div>
                  <div className="d-flex">
                    {activeStep === 1 || activeStep === 2 ? (
                      <div className={`${styles.count} ${styles.activeCount}`}>
                        2
                      </div>
                    ) : (
                      activeStep === 3 && (
                        <div
                          className={`${styles.count} ${styles.succesCount}`}
                        >
                          <span
                            aria-hidden="true"
                            className="bi bi-check"
                          ></span>
                        </div>
                      )
                    )}
                    <span>Contract Documents </span>
                  </div>
                </div>
                <hr></hr>

                <Row>
                  <Col lg={10} className="mx-auto">
                    {activeStep !== 3 && (
                      <div className={`${styles.conBtn}`}>
                        <Button
                          variant="outline-secondary"
                          onClick={onBackClick}
                          className={`mt-3 ${styles.button}`}
                        >
                          <span className="fw-bold">
                            <span
                              aria-hidden="true"
                              className="bi bi-chevron-left pe-1"
                            ></span>
                            Back
                          </span>
                        </Button>
                      </div>
                    )}

                    {activeStep === 1
                      ? renderStepOneForm()
                      : activeStep === 2
                      ? renderStepTwo()
                      : renderFinalStep()}

                    {activeStep !== 3 && (
                      <div
                        className={`mt-5 d-flex justify-content-end gap-4 ${styles.conBtn}`}
                      >
                        <Button
                          variant="outline-secondary"
                          onClick={() => router.push("/contracts")}
                        >
                          <span className="fw-bold">Cancel</span>
                        </Button>
                        {activeStep === 1 ? (
                          <Button
                            onClick={handleSubmit(onSubmit)}
                            disabled={isAddingLoad}
                          >
                            {isAddingLoad ? (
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
                              <span>
                                Next <span className="bi bi-chevron-right" />
                              </span>
                            )}
                          </Button>
                        ) : (
                          <Button
                            onClick={() => handleUploadSubmit()}
                            disabled={isUploading}
                          >
                            {isUploading ? (
                              <>
                                <Spinner
                                  as="span"
                                  animation="border"
                                  size="sm"
                                  role="status"
                                  aria-hidden="true"
                                />
                                <span className="ps-2">
                                  Next{" "}
                                  <span
                                    aria-hidden="true"
                                    className="bi bi-arrow-right-short"
                                  ></span>
                                </span>
                              </>
                            ) : (
                              <span>
                                Next{" "}
                                <span
                                  aria-hidden="true"
                                  className="bi bi-arrow-right-short"
                                ></span>
                              </span>
                            )}
                          </Button>
                        )}
                      </div>
                    )}
                  </Col>
                </Row>
              </div>
            </div>
          </div>
        </AccessWrapper>

        {showToast && (
          <ToastNotification
            show={showToast}
            toggleShow={toggleShowToast}
            title="Create Contract"
            message={
              isSuccess
                ? "Contract Created"
                : apiResponseMsg
                ? apiResponseMsg
                : "Error Creating"
            }
            type={isSuccess ? "success" : "danger"}
          />
        )}
      </main>
    </>
  );
};

export default Page;
