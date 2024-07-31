import ToastNotification from "@/components/common/ToastNotification";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import { ContactSchema } from "@/schema/ContactSchema";
import {
  useAddContactMutation,
  useGetContactQuery,
  useUpdateContactMutation,
} from "@/store/features/api/apiSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import { SubmitHandler, set, useForm } from "react-hook-form";
import { z } from "zod";

type PropType = {
  show: boolean;
  handleClose: () => void;
  partnerOrgId: string;
  contactId: string | null;
};

type ContactSchema = z.infer<typeof ContactSchema>;

const AddContact = ({
  show,
  handleClose,
  partnerOrgId,
  contactId,
}: PropType) => {
  const isAddMode = !contactId;

  const [addContact, { isLoading: isAdding, isSuccess: isAdded }] =
    useAddContactMutation();

  // API won't be called untill the params are available.

  const [skip, setSkip] = useState(true);

  useEffect(() => {
    if (partnerOrgId && contactId) {
      setSkip(false);
    }
  }, [partnerOrgId, contactId]);

  const {
    data: contact,
    isLoading: isContactLoading,
    isFetching: isContactFetching,
  } = useGetContactQuery({ partnerOrgId, contactId }, { skip: skip });

  const [updateContact, { isLoading: isUpdating, isSuccess: isUpdated }] =
    useUpdateContactMutation();

  const [apiResponseMsg, setApiResponseMsg] = useState<string>("");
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
  } = useForm<ContactSchema>({
    values: {
      firstName: !isAddMode ? contact?.data.firstName : "",
      lastName: !isAddMode ? contact?.data.lastName : "",
      email: !isAddMode ? contact?.data.email : "",
      jobTitle: !isAddMode ? contact?.data.jobTitle : "",
      contactNumber: !isAddMode ? contact?.data.contactNumber : "",
      department: !isAddMode ? contact?.data.department : "",
    },
    resolver: zodResolver(ContactSchema),
  });

  const onSubmit: SubmitHandler<ContactSchema> = async (data) => {
    try {
      if (isAddMode) {
        let contact = {
          ...data,
        };
        const response = await addContact({ partnerOrgId, contact }).unwrap();
        setApiResponseMsg(response?.message);
        toggleShowToast();
        reset();
        handleClose();
      } else {
        let contact = {
          ...data,
          guid: contactId,
        };
        const response = await updateContact({
          partnerOrgId,
          contact,
        }).unwrap();
        setApiResponseMsg(response?.message);
        toggleShowToast();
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
    handleClose();
    reset();
  };

  return (
    <>
      <Offcanvas
        placement="end"
        show={show}
        backdrop="static"
        onHide={() => {
          reset();
          handleClose();
        }}
      >
        <Offcanvas.Header className="border-bottom" closeButton>
          <Offcanvas.Title>
            {isAddMode ? "Add" : "Edit"} Contact
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {isContactLoading || isContactFetching ? (
            <div className="h-50 d-flex justify-content-center align-items-center">
              Loading...
            </div>
          ) : (
            <Form>
              <Form.Group className="mb-3">
                <div className="d-flex">
                  <Form.Label htmlFor="firstName" className="required-field">
                    First Name
                  </Form.Label>
                </div>
                <Form.Control
                  id="firstName"
                  className="mb-1"
                  placeholder="Enter First Name"
                  {...register("firstName")}
                  maxLength={255}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.firstName?.message}
                </Form.Text>
              </Form.Group>
              <Form.Group className="mb-3">
                <div className="d-flex">
                  <Form.Label htmlFor="lastName" className="required-field">
                    Last Name
                  </Form.Label>
                </div>
                <Form.Control
                  id="lastName"
                  className="mb-1"
                  placeholder="Enter Last Name"
                  {...register("lastName")}
                  maxLength={255}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.lastName?.message}
                </Form.Text>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label htmlFor="email" className="required-field">
                  Email
                </Form.Label>
                <Form.Control
                  id="email"
                  className="mb-1"
                  placeholder="Enter Email Address"
                  {...register("email")}
                  maxLength={255}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.email?.message}
                </Form.Text>
              </Form.Group>
              <Form.Group className="mb-3">
                <div className="d-flex">
                  <Form.Label htmlFor="jobTitle">Job Title</Form.Label>
                  <TooltipOverlay content="Specify the job title or role of the primary contact." />
                </div>
                <Form.Control
                  id="jobTitle"
                  className="mb-1"
                  placeholder="Enter Job Title"
                  {...register("jobTitle")}
                  maxLength={50}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.jobTitle?.message}
                </Form.Text>
              </Form.Group>
              <Form.Group className="mb-3">
                <div className="d-flex">
                  <Form.Label htmlFor="phoneNumber">Phone Number</Form.Label>
                  <TooltipOverlay content="Specify the phone number of the primary contact." />
                </div>
                <Form.Control
                  id="phoneNumber"
                  className="mb-1"
                  placeholder="Enter Phone Number"
                  {...register("contactNumber")}
                  maxLength={20}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.contactNumber?.message}
                </Form.Text>
              </Form.Group>
              <Form.Group className="mb-3">
                <div className="d-flex">
                  <Form.Label htmlFor="department">Department</Form.Label>
                  <TooltipOverlay content="The department linked with the primary contact for this organization" />
                </div>

                <Form.Control
                  id="department"
                  placeholder="Enter Department"
                  {...register("department")}
                  maxLength={50}
                />
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.department?.message}
                </Form.Text>
              </Form.Group>
            </Form>
          )}
          <div className="d-flex align-items-center gap-3 justify-content-md-end justify-content-between">
            <Button variant="outline-primary" onClick={onCancel}>
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={isAdding || isUpdating}
              onClick={handleSubmit(onSubmit)}
            >
              {isAdding || isUpdating ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                  />
                  <span className="ps-2">
                    {isAddMode ? "Adding..." : "Saving..."}
                  </span>
                </>
              ) : (
                <span>{isAddMode ? "Add Contact" : "Save"}</span>
              )}
            </Button>
          </div>
        </Offcanvas.Body>
        <ToastNotification
          show={showToast}
          toggleShow={toggleShowToast}
          title="Contacts"
          message={apiResponseMsg}
          type={isAdded || isUpdated ? "success" : "danger"}
        />
      </Offcanvas>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Contacts"
        message={apiResponseMsg}
        type={isAdded || isUpdated ? "success" : "danger"}
      />
    </>
  );
};

export default AddContact;
