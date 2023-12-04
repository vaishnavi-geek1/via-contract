import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import {
  useAddOrgNotesMutation,
  useGetOrgNoteDetailsQuery,
} from "@/store/features/api/apiSlice";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import { on } from "events";
import { NoteSchema } from "@/schema/NoteSchema";

type PropType = {
  show: boolean;
  handleClose: () => void;
  partnerOrgIds?: string[];
  orgNoteId?: string;
};

type NoteSchema = z.infer<typeof NoteSchema>;

const AddNote = ({
  show,
  handleClose,
  partnerOrgIds,
  orgNoteId,
}: PropType) => {
  const partnerOrgCount = partnerOrgIds?.length;

  const isAddMode = !orgNoteId
  console.log(isAddMode, orgNoteId)

  const [addNote, { isLoading, isSuccess }] = useAddOrgNotesMutation();
  const { data: note } = useGetOrgNoteDetailsQuery({
    partnerOrgId: partnerOrgIds?.at(0),
    orgNoteId,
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
  } = useForm<NoteSchema>({
    resolver: zodResolver(NoteSchema),
  });

  const onSubmit: SubmitHandler<NoteSchema> = async (note) => {
    try {
      if (isAddMode) {
        console.log(note)
        await addNote({ ...note, partnerOrgIds }).unwrap();
        toggleShowToast();
        reset();
        handleClose();
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    if (!isAddMode) {
      setValue("content", note?.data.content);
    } else {
      reset();
    }
  }, [isAddMode, note?.data.content, setValue, reset]);

  const onCancel = () => { 
    reset()
    handleClose()
  }

  return (
    <>
      <Offcanvas placement="end" show={show} onHide={onCancel}>
        <Offcanvas.Header className="border-bottom" closeButton>
          <Offcanvas.Title>Add Note</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {partnerOrgCount! > 1 ? (
            <div className="text-center py-2 mb-3">
              <span className={styles.org__count}>
                Adding note to {partnerOrgCount} Organizations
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
                <span>Add Note</span>
              )}
            </Button>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Internal Note"
        message={isSuccess ? "Note Added" : "Error Adding"}
        type={isSuccess ? "success" : "danger"}
      />
    </>
  );
};

export default AddNote;
