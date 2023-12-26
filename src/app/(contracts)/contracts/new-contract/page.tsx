"use client";

import { nunito, open_sans } from "@/app/fonts";
import styles from "./styles.module.css";
import Sidebar from "@/components/Sidebar";
import { Col, Row, Form, Button, Breadcrumb,Spinner } from "react-bootstrap";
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

type PropType = {
  show: boolean;
  handleClose: () => void;
  conResponse?: any;
  conIds?: any;
};

type ContractSchema = z.infer<typeof ContractSchema>;

const Page = () => {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [showCreateOrg, setShowCreateOrg] = useState(false);
  const [expiryDate, setExpiryDate] = useState(null);
  const [effectiveDate, setEffectiveDate] = useState(null);
  const [associateValue, setAssociateValue] = useState<string | any>('');
  let [contact, setContact] = useState<string | any>('');
  const [trackBalance, setTrackBalance] = useState("yes");
  const [trackTime, setTrackTime] = useState("yes");
  const [contactId, setContactId] = useState(null);
  const [activeStep, setActiveStep] = useState(1);
  const [effectiveDateError, setEffectiveDateError] = useState("");
  const [expiryDateError, setExpiryDateError] = useState("");
  const [associateValueError, setAssociateValueError] = useState("");
  const [primaryContacts, setPrimaryContacts] = useState([]);
  const [addContract, { isLoading, isSuccess }] = useAddContractsMutation();
  const [addConRes, setAddConRes] = useState("");
  const { data: orgs } = useGetPartnerOrgsQuery(null);
  const [showToast, setShowToast] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [fileArr, setFileArr] = useState<string | any>([]);
  const [uploadErr, setUploadErr] = useState<string | any>('');
  const [uploadFileArr, setUploadFileArr] = useState<string | any>([])
  const { data: assignees } = useGetAllAssigneesQuery<any>([]);
  const { data: contractTypes } = useGetContractsTypesQuery([]);
  const [getPrimaryContracts] = useLazyGetPrimaryContractsQuery();
  const [uploadConDocuments ,{isLoading: isUploading, isSuccess: isUploaded}] = useUploadConDocumentsMutation();
  let partnerOrgId = typeof window !== "undefined" && window?.location?.href?.split('=')?.[1];
  const { data: partnerOrg } = useGetPartnerOrgDetailsQuery(partnerOrgId);
  let contractResGuid: any = addConRes;
  let contractId: any = contractResGuid?.data?.guid;
  let valueRef:any = inputRef.current
  let primaryContact:any = primaryContacts?.[0];

  const AssigneeList = assignees?.data?.userResponseDTOList.map(
    (assignee: any) => ({
      value: assignee.guid,
      label: `${assignee.firstName} ${assignee.lastName}`,
    })
  );

  const ContractTypeList = contractTypes?.data?.map((contractsType: any) => ({
    label: contractsType.name,
    value: contractsType.id,
  }));

  useEffect(() => {
    const fetchData = async () => {
      if (associateValue && contactId) {
        const { data: contacts } = await getPrimaryContracts(
          contactId
        ).unwrap();
        setPrimaryContacts(contacts);
      }
    };

    fetchData();
  }, [associateValue, contactId]);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     if (partnerOrgId) {
  //       const { data: contacts } = await getPrimaryContracts(
  //         partnerOrgId
  //       ).unwrap();
  //       setPrimaryContacts(contacts);
  //     }
  //   };

  //   fetchData();
  // }, [partnerOrgId]);

  // useEffect(() => {
  //   setAssociateValue(partnerOrg?.data?.orgName);
  //   setContact(primaryContact?.guid)
  // }, [partnerOrg,primaryContact]);

  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const onChangeEffective = (date: any) => {
    setEffectiveDate(date);
  };

  const onChangeExpiry = (date: any) => {
    setExpiryDate(date);
  };

  const onChangeAssociate = (e: any) => {
    let createNewOrg = e.target.value.includes("+");
    let filterContactList = orgs?.data?.filter(
      (item: any) => item?.orgName === e.target.value
    );
    let getContactId = filterContactList?.[0]?.guid;
    if (createNewOrg) {
      setShowCreateOrg(true);
      setContact('');
      setAssociateValue('');
      setContactId(null);
    } else {
      setAssociateValue(e.target.value);
      setContactId(getContactId);
    }
  };

  const handleCloseCreateOrg = () => {
    setShowCreateOrg(!showCreateOrg);
    setAssociateValue('')
    setContact('')
  };

  const onBackClick = () => {
    if (activeStep <= 1) {
      router.push("/contracts");
    }
    setActiveStep(activeStep - 1);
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
  } = useForm<ContractSchema>({
    resolver: zodResolver(ContractSchema),
  });

  let checkContractType = watch("contractType");
  const onSubmit: SubmitHandler<ContractSchema> = async (data) => {
    let partnerOrgGuid = orgs?.data?.filter((item:any) => item?.orgName === associateValue)
    let effectiveDateFormat = moment(effectiveDate).toISOString();
    let expiryDateFormat = moment(expiryDate).toISOString();
    if (!effectiveDate || effectiveDate === null) {
      setEffectiveDateError("required");
    } else if (!expiryDate || expiryDate === null) {
      setExpiryDateError("required");
    } else if (!associateValue || associateValue === null) {
      setAssociateValueError("required");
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
        trackBalances: trackBalance === 'yes' ? true : false,
        balance: {
          incomingBalance: data?.inComingBalance,
          outgoingBalance: data?.outGoingBalance,
        },
        assignedTo: data?.assignedTo,
        partnerOrganizationDetails: {
          partnerOrgId: partnerOrgGuid?.[0]?.guid,
          primaryContactPersonId: contactGuid,
        },
      };

      if (activeStep === 1) {
        try {
          const response = await addContract(dataObj).unwrap();
          setAddConRes(response);
          setActiveStep(activeStep + 1);
          resetForm();
          toggleShowToast();
        } catch (error) {
          toggleShowToast();
        }
      }
    }
  };

  const handleUploadSubmit = async () => {
    uploadDocuments();
    setActiveStep(activeStep + 1);
  };

  const uploadDocuments = async () => {
    let uploadData:any = uploadFileArr    
    let formData = new FormData();
    uploadData.forEach((file:any, i:any) => {
      formData.append(`document`, file, file.name);
    });

    const response = await uploadConDocuments({
      formData,
      contractId,
    }).unwrap();
    console.log(response, "responseresponse");
  };

  const handleUpload = async (e: any) => {
    inputRef.current?.click();
  };

  const resetForm = () => {
    reset();
    setEffectiveDate(null);
    setExpiryDate(null);
    setAssociateValue(null);
    setContact(null);
    setEffectiveDateError("");
    setExpiryDateError("")
    setAssociateValueError("");
  };

  const renderRedirection = () => {
    router.push(contractResGuid?.data?.guid);
  };

  const onDelete = (item: any, i: any) => {
    setFileArr([...fileArr.filter((data: any) => data !== item)]);
    setUploadFileArr([...uploadFileArr.filter((data:any) => data?.name !== item)])
    handleReset();
  };

  const onRedirection = () => {
    router.push("/contracts")
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = e.target.files;
      setFile(e.target.files[0]);
      setUploadErr('')
      for (let i = 0; i < files.length; i++) {
        let checkFileSize = (files[i].size / 1024) / 1024
        if(checkFileSize <= 10 && files[i].type !='text/plain' && files[i].type !='application/rtf' && files[i].type != 'application/vnd.openxmlformats-officedocument.presentationml.presentation'){
          fileArr.push(files[i].name)
          uploadFileArr.push(e.target.files[i])
        }else{
          if(files[i].type !='text/plain' || files[i].type !='application/rtf' || files[i].type != 'application/vnd.openxmlformats-officedocument.presentationml.presentation'){
            setUploadErr('The file you choose is not valid, kindly choose File Types: .doc, .docx, .pdf, .xls, .xlsx, .csv, .png, .jpeg')
          }else{
            setUploadErr('File size is greater than maximum limit')
          }
        }
      }
      setFileArr(fileArr)
      setUploadFileArr(uploadFileArr)
    }
  };

  const handleReset = () => {
    valueRef.value = null
    setUploadErr('')
  };

  const getMinExpDate = (originalDate:Date) => {
    let dateObj = new Date(originalDate.getTime());
    dateObj.setDate(dateObj.getDate() + 1);
    return dateObj;
  }

  const renderStepOne = () => {
    return (
      <>
        <h5 className={`mt-5 mb-0 ${styles.title}`}>Contract Details</h5>
        <div className={`mt-3 ${styles.contract_form}`}>
          <div>
            <Form.Label className="d-flex">
              Contract Name
              <span className={`${styles.star_Icon}`}>*</span>
              <TooltipOverlay content="Enter the contract name" />
            </Form.Label>
            <Form.Control
              className="mb-1"
              placeholder="Enter Contract Name"
              {...register("contractName")}
            />
            <Form.Text className="text-danger">
              {errors.contractName?.message}
            </Form.Text>
          </div>
          <Row className={`mt-4 ${styles.type}`}>
            <Col lg={6}>
              <Form.Label className="d-flex">
                Contract Effective Date
                <span className={`${styles.star_Icon}`}>*</span>
                <TooltipOverlay content="Enter the contract effective date" />
              </Form.Label>
              <div className={`${styles.contractDropdown}`}>
                <DatePicker
                  selected={effectiveDate}
                  onChange={(date: any) => onChangeEffective(date)}
                  showYearDropdown
                  scrollableMonthYearDropdown
                  placeholderText="MM/DD/YYYY"
                  className="border rounded"
                  showIcon
                />
                {(!effectiveDate || effectiveDate === null) && (
                  <Form.Text className="text-danger">
                    {effectiveDateError}
                  </Form.Text>
                )}
              </div>
            </Col>
            <Col lg={6}>
              <Form.Label className="d-flex">
                Contract Expiry Date
                <span className={`${styles.star_Icon}`}>*</span>
                <TooltipOverlay content="Enter the contract expiry date" />
              </Form.Label>
              <div className={`${styles.contractDropdown}`}>
                <DatePicker
                  selected={expiryDate}
                  onChange={(date: any) => onChangeExpiry(date)}
                  minDate={effectiveDate ? getMinExpDate(effectiveDate) : new Date()}
                  showYearDropdown
                  scrollableMonthYearDropdown
                  placeholderText="MM/DD/YYYY"
                  className="border rounded"
                  showIcon
                />
                {(!expiryDate || expiryDate === null) && (
                  <Form.Text className="text-danger">
                    {expiryDateError}
                  </Form.Text>
                )}
              </div>
            </Col>
          </Row>

          <Form.Group className="mt-4">
            <div className="d-flex">
              <Form.Label className="required-field">Assigned To</Form.Label>
              <TooltipOverlay content="Enter the contract assigned to" />
            </div>
            <Controller
              control={control}
              name="assignedTo"
              render={({ field }) => (
                <Select
                  ref={field.ref}
                  placeholder={
                    <div className="select-placeholder-text">
                      Type to select internal assignee
                    </div>
                  }
                  options={AssigneeList}
                  onChange={(e: any) => field.onChange(e.value)}
                />
              )}
            />
            <Form.Text className="text-danger">
              {errors.assignedTo?.message}
            </Form.Text>
          </Form.Group>

          <Row className={`mt-4 ${styles.type}`}>
            <Col md={6}>
              <Form.Group className="mt-1">
                <div className="d-flex">
                  <Form.Label className="required-field">
                    Contract Type
                  </Form.Label>
                  <TooltipOverlay content="Enter the contract type" />
                </div>
                <Controller
                  control={control}
                  name="contractType"
                  render={({ field }) => (
                    <Select
                      ref={field.ref}
                      placeholder={<div className="select-placeholder-text">Select Contract Type</div>}
                      options={ContractTypeList}
                      onChange={(e: any) => field.onChange(e.label)}
                    />
                  )}
                />
                <Form.Text className="text-danger">
                  {errors.contractType?.message}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Label className="d-flex">
                Total Value
                <TooltipOverlay content="Enter the contract total value" />
              </Form.Label>
              <div className={`${styles.input__view}`}>
                <Form.Control
                  className="mb-1"
                  placeholder="Enter Total Value"
                  {...register("totalValue")}
                />
              </div>
              <Form.Text className="text-danger">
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
                  <h6 className={`${open_sans.className}`}>Track Balances</h6>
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
                          <Form.Label>Incoming Balance</Form.Label>
                          <i className={`bi bi-info-circle ${styles.info}`}></i>
                          <div className={`${styles.input__view}`}>
                            <Form.Control
                              className="mb-1"
                              placeholder="2"
                              {...register("inComingBalance")}
                            />
                          </div>
                          <Form.Text className="text-danger">
                            {errors.inComingBalance?.message}
                          </Form.Text>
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
                          <Form.Text className="text-danger">
                            {errors.outGoingBalance?.message}
                          </Form.Text>
                        </Col>
                      </Row>

                      <h6 className={`${open_sans.className}`}>Track By</h6>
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
                          value="yes"
                          checked={trackTime === "yes"}
                        />
                        <Form.Check
                          id="yearly"
                          type="radio"
                          label="Yearly"
                          value="no"
                          checked={trackTime === "no"}
                        />
                      </Form.Group>
                    </>
                  )}
                </Col>
              </Row>
            </div>
          )}

          <hr></hr>

          <h5 className="mt-3">Partner Organization Details</h5>
          <div className="mt-3">
            <div>
              <Form.Label className="d-flex">
                Associated Partner Organization
                <span className={`${styles.star_Icon}`}>*</span>
                <TooltipOverlay content="Enter the contract partner organization" />
              </Form.Label>
              <div className={`${styles.input__view}`}>
                <Form.Select 
                  onChange={(e) => onChangeAssociate(e)}
                  value={associateValue}
                >
                  <option value="" selected disabled>Select Associated Organization</option>
                  {orgs?.data?.map((item: any, i: any) => {
                    return (
                      <option key={i} value={item.orgName}>
                        {item?.orgName}
                      </option>
                    );
                  })}
                  <option>+ Create a New Organization</option>
                </Form.Select>
              </div>
              {(!associateValue || associateValue === null) && (
                <Form.Text className="text-danger">
                  {associateValueError}
                </Form.Text>
              )}
            </div>

            <div className="mt-4">
              <Form.Label className="d-flex">
                Contract Primary Contact
                <TooltipOverlay content="Enter the contract primary contact" />
              </Form.Label>
              <div className={`${styles.input__view}`}>
                <Form.Select  value={contact} onChange={(e) => onChangeContact(e)}>
                  <option value="" selected disabled>Select Primary Contract Contact</option>
                  {primaryContacts?.map((item: any, i: any) => {
                    return (
                      <option key={i} value={item.guid}>
                        {item?.firstName + " " + item?.lastName}
                      </option>
                    );
                  })}
                </Form.Select>
              </div>

              <CreateOrganization
                show={showCreateOrg}
                handleClose={handleCloseCreateOrg}
              />
            </div>
          </div>
        </div>
      </>
    );
  };

  const renderStepTwo = () => {
    return (
      <Col lg={9} className="mx-auto">
        <h5 className="mt-5 mb-2">Upload Contract Documents</h5>
        <p className={`${nunito.className} mb-0`}>
          Select your contract documents and upload, or select ‘Next’ to skip
          and add later.
        </p>
        <div className="my-4">
          <>
            <button
              type="button"
              onClick={handleUpload}
              className={`bg-light border rounded w-100 ${styles.uploadButton}`}
            >
              <Image
                src="/icon-wrapper.png"
                fill
                alt="avatar"
                className={`uploadImg`}
              />
              <div className="w-100">
                <p className="mt-3">
                  Click or drag files to this area to upload
                </p>
                <h6 className={`${styles.fileuploadTxt}`}>
                  Accepted File Types: .doc, .docx, .pdf, .xls, .xlsx, .csv,
                  .png, .jpeg
                  <p className={`${styles.fileuploadTxt} mt-1`}>
                    Maximum file size 10MB.
                  </p>
                </h6>
              </div>
            </button>
            <p className={`${styles.error}`}>{uploadErr}</p>

            <div className="d-flex mt-2">
              {fileArr?.map((item: any, i: any) => {
                return (
                  <div className="border rounded p-3" key={i}>
                    {item}
                    <i
                      className={`bi bi-trash-fill px-2 pt-1 ${styles.deleteIcon}`}
                      onClick={() => onDelete(item, i)}
                    ></i>
                  </div>
                );
              })}
            </div>

            <input
              ref={inputRef}
              onChange={handleFileChange}
              className="d-none"
              type="file"
              accept="image/*,.doc, .docx, .pdf, .xls, .xlsx, .csv"
              multiple
            />
          </>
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
          <Button
            onClick={() => onRedirection()}
            variant="outline-secondary"
          >
            Go Back to Contracts
          </Button>
          <Button onClick={() => renderRedirection()}>
            Go to Contracts <i className="bi bi-arrow-right-short"></i>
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
        <div className="container-fluid px-4 bg-light">
          <Breadcrumb className="pt-3">
            <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
            <Breadcrumb.Item href="/contracts">Contracts</Breadcrumb.Item>
            <Breadcrumb.Item href="#" active>
              New Contract
            </Breadcrumb.Item>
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
                      <div className={`${styles.count} ${styles.succesCount}`}>
                        <i className="bi bi-check"></i>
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
                      <div className={`${styles.count} ${styles.succesCount}`}>
                        <i className="bi bi-check"></i>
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
                    <Button
                      variant="outline-secondary"
                      onClick={onBackClick}
                      className={`mt-3 ${styles.button}`}
                    >
                      <i className="bi bi-arrow-left-short"></i>Back
                    </Button>
                  )}

                  {activeStep === 1
                    ? renderStepOne()
                    : activeStep === 2
                    ? renderStepTwo()
                    : renderFinalStep()}

                  {activeStep !== 3 && (
                    <div className={`mt-5 d-flex justify-content-end gap-4 ${styles.conBtn}`}>
                      <Button
                        variant="outline-secondary"
                        onClick={() => router.push("/contracts")}
                      >
                        Cancel
                      </Button>
                      {activeStep === 1 ? (
                        <Button onClick={handleSubmit(onSubmit)} disabled={isLoading}>
                          {isLoading ? (
                            <>
                              <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                              />
                              <span className="ps-2">Next <i className="bi bi-arrow-right-short"></i></span>
                            </>
                          ): (
                            <span>Next <i className="bi bi-arrow-right-short"></i></span>
                          )}
                        </Button>
                      ) : (
                        <Button onClick={() => handleUploadSubmit()} disabled={isUploading}>
                          {isUploading ? (
                            <>
                              <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                              />
                              <span className="ps-2">Next <i className="bi bi-arrow-right-short"></i></span>
                            </>
                          ):
                          <span>Next <i className="bi bi-arrow-right-short"></i></span>
                          }
                        </Button>
                      )}
                    </div>
                  )}
                </Col>
              </Row>
            </div>
          </div>
        </div>

        <ToastNotification
          show={showToast}
          toggleShow={toggleShowToast}
          title="Create Contract"
          message={isSuccess ? "Contract Created" : "Error Creating"}
          type={isSuccess ? "success" : "danger"}
        />
      </main>
    </>
  );
};

export default Page;
