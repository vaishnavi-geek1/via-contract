import ToastNotification from "@/components/common/ToastNotification";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import { ContactSchema } from "@/schema/ContactSchema";
import { useAddContactMutation } from "@/store/features/api/apiSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";

type PropType = {
  show: boolean;
  handleClose: () => void;
  partnerOrgId: string;
};

type ContactSchema = z.infer<typeof ContactSchema>;

const AddContact = ({ show, handleClose, partnerOrgId }: PropType) => {
  const [addContact, { isLoading, isSuccess }] = useAddContactMutation();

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
  } = useForm<ContactSchema>({
    resolver: zodResolver(ContactSchema),
  });

  const onSubmit: SubmitHandler<ContactSchema> = async (data) => {
    try {
      let contact = {
        ...data
      }
      await addContact({ partnerOrgId, contact }).unwrap();
      toggleShowToast();
      reset();
      handleClose();
    } catch (error) {
      console.log("error", error);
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
        onHide={() => {
          reset();
          handleClose();
        }}
      >
        <Offcanvas.Header className="border-bottom" closeButton>
          <Offcanvas.Title>Add Contact</Offcanvas.Title>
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
                {...register("firstName")}
              />
              <Form.Text className="text-danger">
                {errors.firstName?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label className="required-field">Last Name</Form.Label>
              </div>
              <Form.Control
                className="mb-1"
                placeholder="Enter Last Name"
                {...register("lastName")}
              />
              <Form.Text className="text-danger">
                {errors.lastName?.message}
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
                {errors.email?.message}
              </Form.Text>
            </Form.Group>
            <Form.Group className="mb-3">
              <div className="d-flex">
                <Form.Label>Job Title</Form.Label>
                <TooltipOverlay content="Specify the job title or role of the primary contact." />
              </div>
              <Form.Control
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
                <Form.Label>Phone Number</Form.Label>
              </div>
              <Form.Control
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
                <Form.Label>Department</Form.Label>
                <TooltipOverlay content="The department linked with the primary contact for this organization" />
              </div>

              <Form.Control
                placeholder="Enter Department"
                {...register("department")}
              />
              <Form.Text className="text-danger">
                {errors.department?.message}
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
                    <span className="ps-2">Adding...</span>
                  </>
                ) : (
                  <span>Add Contact</span>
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
        message={isSuccess ? "Contact Added" : "Error Adding"}
        type={isSuccess ? "success" : "danger"}
      />
    </>
  );
};

export default AddContact;
