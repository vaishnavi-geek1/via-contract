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
  const { data: contact } = useGetContactQuery({ partnerOrgId, contactId });
  const [updateContact, { isLoading: isUpdating, isSuccess: isUpdated }] =
    useUpdateContactMutation();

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
      firstName: contact?.data.firstName,
      lastName: contact?.data.lastName,
      email: contact?.data.email,
      jobTitle: contact?.data.jobTitle,
      contactNumber: contact?.data.contactNumber,
      department: contact?.data.department,
    },
    resolver: zodResolver(ContactSchema),
  });

  const onSubmit: SubmitHandler<ContactSchema> = async (data) => {
    try {
      if (isAddMode) {
        let contact = {
          ...data,
        };
        await addContact({ partnerOrgId, contact }).unwrap();
        toggleShowToast();
        reset();
        handleClose();
      } else {
        let contact = {
          ...data,
          guid: contactId,
        };
        await updateContact({ partnerOrgId, contact }).unwrap();
        toggleShowToast();
        reset();
        handleClose();
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  // useEffect(() => {
  //   if (!isAddMode) {
  //     setValue("firstName", contact?.data.firstName);
  //     setValue("lastName", contact?.data.lastName);
  //     setValue("email", contact?.data.email);
  //     setValue("jobTitle", contact?.data.jobTitle);
  //     setValue("contactNumber", contact?.data.contactNumber);
  //     setValue("department", contact?.data.department);
  //   }
  // }, [
  //   contact?.data.contactNumber,
  //   contact?.data.department,
  //   contact?.data.email,
  //   contact?.data.firstName,
  //   contact?.data.jobTitle,
  //   contact?.data.lastName,
  //   isAddMode,
  //   setValue,
  // ]);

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
          <Form>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="firstName" className="required-field">First Name</Form.Label>
              </div>
              <Form.Control
                id="firstName"
                className="mb-1"
                placeholder="Enter First Name"
                {...register("firstName")}
              />
              <Form.Text className="text-danger">
                {errors.firstName?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="lastName" className="required-field">Last Name</Form.Label>
              </div>
              <Form.Control
                id="lastName"
                className="mb-1"
                placeholder="Enter Last Name"
                {...register("lastName")}
              />
              <Form.Text className="text-danger">
                {errors.lastName?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label htmlFor="email" className="required-field">Email</Form.Label>
              <Form.Control
                id="email"
                className="mb-1"
                placeholder="Enter Email Address"
                {...register("email")}
              />
              <Form.Text className="text-danger">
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
              />
              <Form.Text className="text-danger">
                {errors.jobTitle?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label htmlFor="phoneNumber">Phone Number</Form.Label>
              </div>
              <Form.Control
                id="phoneNumber"
                className="mb-1"
                placeholder="Enter Phone Number"
                {...register("contactNumber")}
              />
              <Form.Text className="text-danger">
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
              />
              <Form.Text className="text-danger">
                {errors.department?.message}
              </Form.Text>
            </Form.Group>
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
          </Form>
        </Offcanvas.Body>
      </Offcanvas>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Contacts"
        message={
          isAdded || isUpdated
            ? isAdded
              ? "Contact Added"
              : "Changes Saved"
            : "Error Adding"
        }
        type={isAdded || isUpdated ? "success" : "danger"}
      />
    </>
  );
};

export default AddContact;
