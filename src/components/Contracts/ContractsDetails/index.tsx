import React, { useEffect, useState, useId, useRef } from "react";
import { Button, Col, Container, Form, Row, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import { Controller, useForm } from "react-hook-form";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import Image from "next/image";
import {
  useDeleteContractMutation,
  useGetAllAssigneesQuery,
  useGetConDetailsQuery,
  useGetContractStatusQuery,
  useGetContractsTypesQuery,
  useGetPartnerOrgsQuery,
  useLazyGetPrimaryContractsQuery,
  useUpdateConDetailsMutation,
} from "@/store/features/api/apiSlice";
import ToastNotification from "@/components/common/ToastNotification";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { open_sans } from "@/app/fonts";
import moment from "moment";

type OptionType = {
  label: string;
  value: string;
  isDisabled?: boolean;
};

const ContractsDetails = ({ contractId }: { contractId: string }) => {
  const datePickerRef = useRef<any>(null);
  const uniqueId = useId();
  const [apiResponseMsg, setApiResponseMsg] = useState<string>("");
  const [position, setPosition] = useState<string | any>("");
  const [trackBalance, setTrackBalance] = useState("yes");
  const [onTrackCheck, setOnTrackCheck] = useState(true);
  const [trackTime, setTrackTime] = useState("All Time");
  const [contactId, setContactId] = useState(null);
  let [contact, setContact] = useState<string | any>("");
  const [effectiveDateError, setEffectiveDateError] = useState("");
  const [expiryDateError, setExpiryDateError] = useState("");
  const [associateValue, setAssociateValue] = useState<string | any>("");
  const [contractNameError, setContractNameError] = useState("");
  const [contractTotalValueError, setContractTotalValueError] = useState("");
  const [primaryContactError, setPrimaryContactError] = useState("");
  const { data: contractData } = useGetConDetailsQuery(contractId);
  const { data: contractTypes } = useGetContractsTypesQuery([]);
  const { data: assignees, isLoading: isLoadingAssignees } =
    useGetAllAssigneesQuery([]);
  const { data: orgs } = useGetPartnerOrgsQuery(null);
  const { data: contractStatus } = useGetContractStatusQuery(null);
  const [getPrimaryContracts] = useLazyGetPrimaryContractsQuery();
  const [primaryContacts, setPrimaryContacts] = useState([]);
  const [
    updateConDetails,
    { isLoading: isLoadingUpate, isSuccess: isSuccessUpdate },
  ] = useUpdateConDetailsMutation();

  const [
    deleteContract,
    { isLoading: isLoadingDelete, isSuccess: isSuccessDelete },
  ] = useDeleteContractMutation();
  const ContractTypeList = contractTypes?.data?.map((contractsType: any) => ({
    label: contractsType.name,
    value: contractsType.id,
  }));
  const AssigneeList = assignees?.data.map((assignee: any) => ({
    value: assignee.guid,
    label:
      assignee.firstName.length > 1
        ? `${assignee.email} (${assignee.firstName} ${assignee.lastName})`
        : `${assignee.email}`,
  }));
  const StatusList = contractStatus?.data.contractStatusResponse.map(
    (status: any) => ({
      value: status.id,
      label: `${status.name}`,
    })
  );

  const orgSelectOptions: OptionType[] = [
    {
      label: "Select Associated Organization",
      value: "",
      isDisabled: true,
    },
    ...(orgs?.data?.map((item: any) => ({
      label: item.orgName,
      value: item.guid,
    })) ?? []),
    {
      label: "+ Create a New Organization",
      value: "create_new",
    },
  ];

  const contactOptions: OptionType[] = [
    {
      label: "Select Primary Contact",
      value: "__placeholder__",
      isDisabled: true,
    },
    ...(primaryContacts?.map((item: any) => ({
      label: `${item.firstName} ${item.lastName}`,
      value: item.guid,
    })) ?? []),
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
      if (contractData?.data?.partnerOrg?.guid) {
        const { data: contacts } = await getPrimaryContracts(
          contractData?.data?.partnerOrg?.guid
        ).unwrap();
        setPrimaryContacts(contacts);
      }
    };

    fetchData();
  }, [contractData?.data?.partnerOrg?.guid]);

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

  let checkContractType = watch("contractType");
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
    //setExpiryDateError("");
    setEffectiveDateError("")
  };

  const onChangeExpiry = (date: any) => {
    setExpiryDate(date);
    setExpiryDateError("");
  };

  // useEffect(() => {
  //   if (!effectiveDate) {
  //     setEffectiveDateError("Contract effective date is required");
  //   }
  //   if (!expiryDate) {
  //     setExpiryDateError("Contract expiry date is required");
  //   }
  // }, [effectiveDate, expiryDate]);

  const onSubmit = async (data: any) => {
    let modifyEffectiveDate = moment(effectiveDate).format("YYYY-MM-DD");
    let modifyExpiryDate = moment(expiryDate).format("YYYY-MM-DD");
    let modifyConEffectiveDate = moment(contractData?.data?.startDate).format(
      "YYYY-MM-DD"
    );
    let modifyConExpiryDate = moment(contractData?.data?.expiryDate).format(
      "YYYY-MM-DD"
    );
    let isPassExpiry: any = modifyExpiryDate < modifyEffectiveDate;
    if (isPassExpiry !== undefined && isPassExpiry) {
      setExpiryDateError("Expiry date should be greater than effective date");
      // datePickerRef.current && datePickerRef.current.setFocus();
      return;
    }

    if (!effectiveDate || effectiveDate === null) {
      setEffectiveDateError("Contract effective date is required");
      return false;
    }
    if (!expiryDate || expiryDate === null) {
      setExpiryDateError("Contract expiry date is required");
      return false;
    }
    if(data?.totalValue < 0){
      setContractTotalValueError("Contract total value must be greater than 0");
      return false;
    }
    if (!data?.contractName || /^\s*$/.test(data?.contractName)) {
      setContractNameError("Contract Name must be entered");
    } else if (!contact || contact === "") {
      setPrimaryContactError("Please select associate primary contact");
    } else {
      let dataObj = {
        contractName: data?.contractName,
        effectiveDate: effectiveDate
          ? modifyEffectiveDate
          : modifyConEffectiveDate,
        expiryDate: expiryDate ? modifyExpiryDate : modifyConExpiryDate,
        assignedToGuid: data?.assignedTo?.value,
        contractType: data?.contractType?.label,
        totalValue: data?.totalValue,
        partnerOrganizationDetails: {
          partnerOrgId: associateValue,
          primaryContactPersonId: contact,
        },
        trackBalance:
          checkContractType?.label === "General" ? false : onTrackCheck,
        balance: {
          incomingBalance: data?.inComingBalance,
          outgoingBalance: data?.outGoingBalance,
        },
        contractStatus: data?.statusTo?.label,
        trackBy: trackTime,
      };
      try {
        const response = await updateConDetails({
          contractId,
          dataObj,
        }).unwrap();
        resetErrors();
        setApiResponseMsg(response?.message);

        toggleShowToast();
      } catch (error: any) {
        setApiResponseMsg(error?.data?.error[0]?.message);
        toggleShowToast();
      }
    }
  };

  const resetErrors = () => {
    setContractNameError("");
    setPrimaryContactError("");
    setContractTotalValueError("")
  };

  useEffect(() => {
    let trackBal = contractData?.data?.enableTrackBalance === 1 ? true : false;
    let trackBy: string = contractData?.data?.trackBy?.label
      ? contractData?.data?.trackBy?.label
      : trackTime;
    const contractTypeSelectedValue = {
      value: contractData?.data?.contractType.id,
      label: `${contractData?.data.contractType.name}`,
    };
    const assignedToSelectedValue = {
      value: contractData?.data?.assignedTo.guid,
      label:
        contractData?.data?.assignedTo?.firstName.length > 1
          ? `${contractData?.data?.assignedTo?.email} (${contractData?.data?.assignedTo?.firstName} ${contractData?.data?.assignedTo?.lastName})`
          : `${contractData?.data?.assignedTo?.email}`,
    };
    const contactToSelectedValue = {
      value: contractData?.data?.primaryContactResponse.guid,
      label: `${contractData?.data.primaryContactResponse.firstName} ${contractData?.data.primaryContactResponse.lastName}`,
    };
    const statusSelectedValue = {
      value: contractData?.data?.contractStatusDTO.id,
      label: `${contractData?.data.contractStatusDTO.name}`,
    };
    setValue("contractName", contractData?.data?.contractName);
    setValue("totalValue", contractData?.data.totalValue);
    setValue("inComingBalance", contractData?.data?.incomingBalance);
    setValue("outGoingBalance", contractData?.data?.outgoingBalance);
    setValue("contractType", contractTypeSelectedValue);
    setValue("assignedTo", assignedToSelectedValue);
    setValue("statusTo", statusSelectedValue);
    setOnTrackCheck(trackBal);
    setTrackTime(trackBy);
    setAssociateValue(contractData?.data.partnerOrg.guid);
    setContact(contactToSelectedValue?.value);
    if (!contractData?.data?.startDate) {
      setEffectiveDate(null);
    } else {
      var start = contractData?.data?.startDate;
      var modifyStart: any = moment(start, "MMM D, YYYY").toDate();
      setEffectiveDate(modifyStart);
    }

    if (!contractData?.data?.expiryDate) {
      setExpiryDate(null);
    } else {
      var end = contractData?.data?.expiryDate;
      var modifyEnd: any = moment(end, "MMM D, YYYY").toDate();
      setExpiryDate(modifyEnd);
    }
  }, [contractData]);

  const handleOptionChange = (e: any, type: string) => {
    if (type === "balance") {
      setTrackBalance(e.target.value);
    }
    if (type === "time") {
      setTrackTime(e.target.value);
    }
  };

  const inboundToggle = () => {
    setOnTrackCheck(!onTrackCheck);
  };
  const onChangeAssociate = (e: any) => {
    let filterContactList = orgs?.data?.filter(
      (item: any) => item?.guid === e.target.value
    );
    let getContactId = filterContactList?.[0]?.guid;
    setAssociateValue(e.target.value);
    setContactId(getContactId);
    setContact("");
  };

  const onChangeContact = (e: any) => {
    setContact(e.target.value);
    setPrimaryContactError("");
  };

  const getMinExpDate = (originalDate: Date) => {
    let dateObj = new Date(originalDate.getTime());
    dateObj.setDate(dateObj.getDate() + 1);
    return dateObj;
  };

  const preventNegative = (e:any, type:any) => {
    if (e.target.value < 0) {
      if(type === 'incomingBal'){
        e.target.value = ''; // Reset to 0 if a negative value is entered
      }else{
        e.target.value = ''; // Reset to 0 if a negative value is entered
      }
    }
  };

  return (
    <div className="bg-body p-4 border-start border-end border-bottom rounded shadow">
      <Form>
        <Container>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label
                    htmlFor={`contract-detail-label ${uniqueId}`}
                    className="required-field"
                  >
                    Contract Name
                  </Form.Label>
                  <TooltipOverlay
                    placement={position}
                    content="Give a descriptive name of the contract for easy identification."
                  />
                </div>
                <Form.Control
                  id={`contract-detail-label ${uniqueId}`}
                  aria-label={`contract-detail-label ${uniqueId}`}
                  className="mb-1"
                  placeholder="Enter Contract Name"
                  {...register("contractName")}
                  maxLength={1000}
                  autoFocus
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {contractNameError}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label
                    htmlFor={`status ${uniqueId}`}
                    className="required-field"
                  >
                    Status
                  </Form.Label>
                  <TooltipOverlay
                    placement={position}
                    content="Select the status."
                  />
                </div>
                <Controller
                  control={control}
                  name="statusTo"
                  render={({ field: { onChange, value, ref } }) => (
                    <Select
                      ref={ref}
                      inputId={`status ${uniqueId}`}
                      placeholder={
                        <div className="select-placeholder-text">
                          Select the status
                        </div>
                      }
                      options={StatusList}
                      value={value}
                      onChange={onChange}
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
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label
                    htmlFor={`assignedTo ${uniqueId}`}
                    className="required-field"
                  >
                    Assigned To
                  </Form.Label>
                  <TooltipOverlay
                    placement={position}
                    content="Select the internal team member responsible for overseeing this contract."
                  />
                </div>
                <Controller
                  name="assignedTo"
                  control={control}
                  render={({ field: { onChange, value, ref } }: any) => (
                    <Select
                      name="assignedTo"
                      inputId={`assignedTo ${uniqueId}`}
                      placeholder={
                        <div className="select-placeholder-text">
                          Type to select internal assignee
                        </div>
                      }
                      isLoading={isLoadingAssignees}
                      options={AssigneeList}
                      value={value}
                      onChange={onChange}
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
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label
                    htmlFor={`contractValue ${uniqueId}`}
                    className="required-field"
                  >
                    Contract Value
                  </Form.Label>
                  <TooltipOverlay
                    placement={position}
                    content="Enter Contract Value"
                  />
                </div>
                <Form.Control
                  type="number"
                  min="0"
                  id={`contractValue ${uniqueId}`}
                  className="mb-1"
                  placeholder="Enter Contract Value"
                  {...register("totalValue")}
                />
                 <Form.Text aria-live="assertive" className="text-danger">
                  {contractTotalValueError}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <Form.Label
                  htmlFor={`contractEffectiveDate ${uniqueId}`}
                  className="d-flex"
                >
                  Contract Effective Date
                  <span className={`${styles.star_Icon}`}>*</span>
                  <TooltipOverlay
                    placement={position}
                    content="Enter the contract effective date"
                  />
                </Form.Label>
                <div className={`${styles.contractDropdown}`}>
                  <DatePicker
                    selected={effectiveDate}
                    onChange={(date: any) => onChangeEffective(date)}
                    showYearDropdown
                    scrollableMonthYearDropdown
                    placeholderText="MM/DD/YYYY"
                    id={`contractEffectiveDate ${uniqueId}`}
                    className="border rounded"
                    showIcon
                  />
                  {/* {!effectiveDate && (
                    <Form.Text aria-live="assertive" className="text-danger">
                      {effectiveDateError}
                    </Form.Text>
                  )} */}
                  <Form.Text aria-live="assertive" className="text-danger">
                    {effectiveDateError}
                  </Form.Text>
                </div>
              </Form.Group>
            </Col>
            <Col md>
              <Form.Group className="mb-4 mx-4">
                <Form.Label
                  htmlFor={`contractExpiryDate ${uniqueId}`}
                  className="d-flex"
                >
                  Contract Expiry Date
                  <span className={`${styles.star_Icon}`}>*</span>
                  <TooltipOverlay
                    placement={position}
                    content="Enter the contract expiry date"
                  />
                </Form.Label>
                <div className={`${styles.contractDropdown}`}>
                  <DatePicker
                    ref={datePickerRef}
                    selected={expiryDate}
                    onChange={(date: any) => onChangeExpiry(date)}
                    minDate={
                      effectiveDate ? getMinExpDate(effectiveDate) : new Date()
                    }
                    showYearDropdown
                    scrollableMonthYearDropdown
                    placeholderText="MM/DD/YYYY"
                    id={`contractExpiryDate ${uniqueId}`}
                    className="border rounded"
                    showIcon
                  />
                  {/* {!expiryDate && (
                    <Form.Text aria-live="assertive" className="text-danger">
                      {expiryDateError}
                    </Form.Text>
                  )} */}
                  <Form.Text aria-live="assertive" className="text-danger">
                    {expiryDateError}
                  </Form.Text>
                </div>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <div className="d-flex mx-4">
              <h5 className={`${styles.heading}`}>Primary Contact</h5>
            </div>
          </Row>
          <hr className="mx-3" />
          <Row>
            <Col md={6}>
              <Form.Group className="mb-4 mx-4">
                <Form.Label
                  htmlFor={`associated-partner-organization ${uniqueId}`}
                  className="d-flex"
                >
                  Associated Partner Organization
                  <span className={`${styles.star_Icon}`}>*</span>
                  <TooltipOverlay
                    placement={position}
                    content="Enter the contract partner organization"
                  />
                </Form.Label>
                <Select
                  inputId={`associated-partner-organization ${uniqueId}`}
                  value={
                    orgs?.data
                      ?.map((item: any) => ({
                        label: item.orgName,
                        value: item.guid,
                      }))
                      ?.find((opt: any) => opt.value === associateValue) ?? null
                  }
                  onChange={(selected) => {
                    if (!selected) return;
                    const guid = selected.value;
                    const match = orgs?.data?.find((item: any) => item?.guid === guid);
                    setAssociateValue(guid);
                    setContactId(match?.guid ?? null);
                    setContact("");
                  }}
                  options={[
                    {
                      label: "Select Associated Organization",
                      value: "",
                      isDisabled: true,
                    },
                    ...(orgs?.data?.map((item: any) => ({
                      label: item.orgName,
                      value: item.guid,
                    })) ?? []),
                  ]}
                  placeholder="Select Associated Organization"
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
                      color: state?.data?.isDisabled
                        ? "#6c757d"
                        : state.isSelected
                        ? "#fff"
                        : "#000",
                      fontStyle: state?.data?.isDisabled ? "italic" : "normal",
                      cursor: state?.data?.isDisabled ? "not-allowed" : "pointer",
                    }),
                  }}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-4 mx-4">
                <div className="d-flex">
                  <Form.Label
                    htmlFor={`primaryContact ${uniqueId}`}
                    className="required-field"
                  >
                    Primary Contact
                  </Form.Label>
                  <TooltipOverlay
                    placement={position}
                    content="Primary contact for this organization."
                  />
                </div>
                {/* <Form.Select
                  value={contact}
                  onChange={(e) => onChangeContact(e)}
                  id={`primaryContact ${uniqueId}`}
                >
                  <option value="" selected disabled>
                    Select Primary Contract Contact
                  </option>
                  {primaryContacts?.map((item: any, i: any) => {
                    return (
                      <option key={i} value={item.guid}>
                        {item?.firstName + " " + item?.lastName}
                      </option>
                    );
                  })}
                </Form.Select> */}
                <Select<OptionType>
                  inputId={`primaryContact ${uniqueId}`}
                  options={contactOptions}
                  value={contactOptions.find(opt => opt.value === contact) ?? null}
                  onChange={(selected) => {
                    if (selected?.value === "__placeholder__") return;
                    setContact(selected?.value ?? null);
                    setPrimaryContactError("");
                  }}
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
                      color: (state.data as OptionType)?.isDisabled
                        ? "#6c757d"
                        : state.isSelected
                        ? "#fff"
                        : "#000",
                      fontStyle: (state.data as OptionType)?.isDisabled ? "italic" : "normal",
                      cursor: (state.data as OptionType)?.isDisabled ? "not-allowed" : "pointer",
                    }),
                  }}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {primaryContactError}
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <div className="d-flex mx-4 mt-2">
              <h5 className={`${styles.heading}`}>Contract Settings</h5>
            </div>
          </Row>
          <hr className="mx-3"></hr>
          <Row>
            <Col md={6}>
              <Form.Group className="mt-1 mx-4">
                <div className="d-flex">
                  <Form.Label
                    htmlFor={`contractType ${uniqueId}`}
                    className="required-field"
                  >
                    Contract Type
                  </Form.Label>
                  <TooltipOverlay
                    placement={position}
                    content="Enter the contract type"
                  />
                </div>

                <Controller
                  control={control}
                  name="contractType"
                  render={({ field: { onChange, value, ref } }) => (
                    <>
                      <Select
                        ref={ref}
                        inputId={`contractType ${uniqueId}`}
                        placeholder={
                          <div className="select-placeholder-text">
                            Select Contract Type
                          </div>
                        }
                        value={value}
                        options={ContractTypeList}
                        onChange={onChange}
                        theme={(theme) => ({
                          ...theme,
                          colors: {
                            ...theme.colors,
                            primary25: "#DEE2E6",
                            primary: "#446372",
                          },
                        })}
                      />
                    </>
                  )}
                />
              </Form.Group>
            </Col>
          </Row>

          {checkContractType?.label !== "General" && (
            <>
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
                  <h6 className={`${open_sans.className} d-flex`}>
                    Balance Tracking
                    <TooltipOverlay
                      placement={position}
                      content="Enter the balace track"
                    />
                  </h6>
                  <div className="d-flex">
                    <p className={`${open_sans.className} pe-3`}>
                      Automatic Tracking: {onTrackCheck && "ON"}
                    </p>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        title="flexSwitchCheckChecked"
                        checked={onTrackCheck}
                        onChange={inboundToggle}
                        role="switch"
                        id="flexSwitchCheckChecked"
                      />
                    </div>
                  </div>
                </Col>
              </Row>

              {onTrackCheck ? (
                <>
                  <Row className="mt-4 mb-4 mx-3">
                    <Col md={3}>
                      <Form.Label
                        htmlFor={`incomingbalance ${uniqueId}`}
                        className="d-flex"
                      >
                        Incoming Balance
                        <TooltipOverlay
                          placement={position}
                          content="Enter the incoming balance"
                        />
                      </Form.Label>
                      <div className={`${styles.input__view}`}>
                        <Form.Control
                          id={`incomingbalance ${uniqueId}`}
                          className="mb-1"
                          placeholder="2"
                          {...register("inComingBalance")}
                          maxLength={999999999}
                          min={0}
                          onInput={(e:any) => preventNegative(e,'incomingBal')}
                        />
                      </div>
                    </Col>
                    <Col md={3}>
                      <Form.Label
                        htmlFor={`outgoingbalance ${uniqueId}`}
                        className="d-flex"
                      >
                        Outgoing Balance
                        <TooltipOverlay
                          placement={position}
                          content="Enter the outcoming balance"
                        />
                      </Form.Label>

                      <div className={`${styles.input__view}`}>
                        <Form.Control
                          id={`outgoingbalance ${uniqueId}`}
                          placeholder="3"
                          className="form-control"
                          {...register("outGoingBalance")}
                          maxLength={999999999}
                          min={0}
                          onInput={(e:any) => preventNegative(e,'outGoingBal')}
                        />
                      </div>
                    </Col>
                  </Row>

                  <Row>
                    <div className="d-flex">
                      <p
                        className={`mb-2 ${styles.trackBy} ${open_sans.className}`}
                      >
                        Track By
                      </p>
                      <TooltipOverlay
                        placement={position}
                        content="Choose track by"
                      />
                    </div>
                    <Form.Group
                      className={`mx-4 d-flex ${styles.contractRadio} gap-4`}
                      onChange={(e: any) => handleOptionChange(e, "time")}
                      as="legend"
                    >
                      <Form.Check
                        id={`alltime ${uniqueId}`}
                        type="radio"
                        label="All Time"
                        value="All Time"
                        checked={trackTime === "All Time"}
                      />
                      <Form.Check
                        id={`yearly ${uniqueId}`}
                        type="radio"
                        label="Yearly"
                        value="Yearly"
                        checked={trackTime === "Yearly"}
                      />
                    </Form.Group>
                  </Row>
                </>
              ) : (
                ""
              )}
            </>
          )}
        </Container>
      </Form>
      <div className="d-flex align-items-center justify-content-between mt-5">
        <Button
          variant="link-danger"
          className="mx-4"
          onClick={handleShowDelete}
        >
          <span aria-hidden="true" className="bi bi-trash-fill pe-2"></span>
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
        handleDelete={deleteContract}
        deleteArgs={{ contractId }}
        isLoading={isLoadingDelete}
        isSuccess={isSuccessDelete}
        item="contract"
        title="Contract"
        message="Contract Deleted"
        redirectPath="/contracts"
        type="Contract"
      />
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Contract Details"
        message={apiResponseMsg}
        type={isSuccessUpdate ? "success" : "danger"}
      />
    </div>
  );
};
export default ContractsDetails;
