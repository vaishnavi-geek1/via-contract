import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import { useAddNoteMutation } from "@/store/features/api/apiSlice";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import TooltipOverlay from "@/components/common/TooltipOverlay";

type PropType = {
  show: boolean;
  handleClose: () => void;
  orgResponse?: any;
  orgId?: string;
};

const NoteSchema = z.object({
  content: z.string(),
});

type NoteSchema = z.infer<typeof NoteSchema>;

const AddNoteModal = ({ show, handleClose, orgResponse }: PropType) => {
  const orgCount = orgResponse?.length;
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
      await addNote({ partnerOrgId, note }).unwrap();
      toggleShowToast();
      reset();
    } catch (error) {
      reset();
      console.log("error", error);
    }
  };

  const onCancle = () => {
    handleClose();
    reset();
  };

  return (
    <Offcanvas placement="end" show={show} onHide={handleClose}>
      <Offcanvas.Header className="border-bottom" closeButton>
        <Offcanvas.Title>Add Note</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        {orgCount > 1 ? (
          <div className="text-center py-2 mb-3">
            <span className={styles.org__count}>
              Adding note to {orgCount} Organizations
            </span>
          </div>
        ) : (
          ""
        )}
        <Form>
          <Form.Group className="mb-4">
            <div className="d-flex">
              <Form.Label>Internal Note</Form.Label>
              <TooltipOverlay content="Add any relevant notes for internal use about the organization." />
            </div>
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
        <div className="d-flex align-items-center gap-3 justify-content-end">
          <Button variant="outline-primary" onClick={onCancle}>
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
              <span>Add Note</span>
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
