import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import { useAddNoteMutation } from "@/store/features/api/apiSlice";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";

type PropType = {
  show: boolean;
  handleClose: () => void;
  orgResponse?: any;
};

const NoteSchema = z.object({
  content: z.string(),
});

type NoteSchema = z.infer<typeof NoteSchema>;

const AddNoteModal = ({ show, handleClose, orgResponse }: PropType) => {
  const partnerOrgId = orgResponse?.at(0)?.guid;
  const [addNote, { isLoading }] = useAddNoteMutation();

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
  } = useForm<NoteSchema>({
    resolver: zodResolver(NoteSchema),
  });

  const onSubmit: SubmitHandler<NoteSchema> = async (note) => {
    try {
      console.log(note);
      await addNote({partnerOrgId, note}).unwrap();
      toggleShowToast();
      reset()
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <Offcanvas placement="end" show={show} onHide={handleClose}>
      <Offcanvas.Header className="border-bottom" closeButton>
        <Offcanvas.Title>Add Internal</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <Form>
          <Form.Group className="mb-4">
            <Form.Label>Internal Note</Form.Label>
            <Form.Control
              className="mb-1"
              as="textarea"
              rows={8}
              placeholder="Enter Internal Note"
              {...register("content")}
            />
            <Form.Text className="text-danger">
              {errors.content?.message}
            </Form.Text>
          </Form.Group>
        </Form>
        <div className="d-flex align-items-center gap-4">
          <Button variant="outline-primary" onClick={handleClose}>
            Cancle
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
              <span>Create</span>
            )}
          </Button>
        </div>
      </Offcanvas.Body>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Partner Organization"
        message="Internal Note Created"
        type="success"
      />
    </Offcanvas>
  );
};

export default AddNoteModal;
