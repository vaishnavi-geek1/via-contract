import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import {
  useAddOrgNotesMutation,
  useGetOrgNoteQuery,
  useUpdateOrgNoteMutation,
} from "@/store/features/api/apiSlice";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import { NoteSchema } from "@/schema/NoteSchema";

type PropType = {
  show: boolean;
  handleClose: () => void;
  partnerOrgIds?: string[];
  orgNoteId?: string;
};

type NoteSchema = z.infer<typeof NoteSchema>;

const AddNote = ({ show, handleClose, partnerOrgIds, orgNoteId }: PropType) => {
  const partnerOrgCount:any = partnerOrgIds?.length;

  const isAddMode = !orgNoteId;

  const [addNote, { isLoading: isAdding, isSuccess: isAdded }] =
    useAddOrgNotesMutation();

  // API won't be called untill the params are available.

  const [apiResponseMsg, setApiResponseMsg] = useState<string>("");
  const [skip, setSkip] = useState(true);

  useEffect(() => {
    if (partnerOrgIds && orgNoteId) {
      setSkip(false);
    }
  }, [orgNoteId, partnerOrgIds]);

  const {
    data: note,
    isLoading: isNoteLoading,
    isFetching: isNoteFetching,
  } = useGetOrgNoteQuery(
    {
      partnerOrgId: partnerOrgIds?.at(0),
      orgNoteId,
    },
    { skip: skip }
  );

  const [updateNote, { isLoading: isUpdating, isSuccess: isUpdated }] =
    useUpdateOrgNoteMutation();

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
    setError,
    setFocus
  } = useForm<NoteSchema>({
    values: {
      content: !isAddMode ? note?.data.content : "",
    },
    resolver: zodResolver(NoteSchema),
  });

  const onSubmit: SubmitHandler<NoteSchema> = async (content) => {
    try {
      if (/^\s*$/.test(content.content)) {
        setError("content", { message: "Note cannot be empty" });
        setFocus("content")
      } else {
        if (isAddMode) {
          const response = await addNote({
            ...content,
            partnerOrgIds,
          }).unwrap();
          setApiResponseMsg(response?.message);
          if(partnerOrgCount > 1){
            setApiResponseMsg(`Note added for ${partnerOrgCount} partner organizations`);
          }else{
            setApiResponseMsg(response?.message);
          }
          toggleShowToast();
          reset();
          handleClose();
        } else {
          let note = {
            ...content,
            guid: orgNoteId,
          };
          const response = await updateNote({
            note,
            partnerOrgId: partnerOrgIds?.at(0),
          }).unwrap();
          setApiResponseMsg(response?.message);
          toggleShowToast();
          reset();
          handleClose();
        }
      }
    } catch (error: any) {
      console.log("error", error);
      setApiResponseMsg(error?.data?.error[0]?.message);
      toggleShowToast();
    }
  };

  const onCancel = () => {
    reset();
    handleClose();
  };

  return (
    <>
      <Offcanvas
        placement="end"
        show={show}
        backdrop="static"
        onHide={onCancel}
      >
        <Offcanvas.Header className="border-bottom" closeButton>
          <Offcanvas.Title>{isAddMode ? "Add" : "Edit"} Note</Offcanvas.Title>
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
          {isNoteLoading || isNoteFetching ? (
            <div className="h-25 d-flex justify-content-center align-items-center">
              Loading...
            </div>
          ) : (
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
                <Form.Text aria-live="assertive" className="text-danger">
                  {errors.content?.message}
                </Form.Text>
              </Form.Group>
            </Form>
          )}

          <div className="d-flex align-items-center gap-3 justify-content-end">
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
                <span>{isAddMode ? "Add Note" : "Save"}</span>
              )}
            </Button>
          </div>
        </Offcanvas.Body>
        <ToastNotification
          show={showToast}
          toggleShow={toggleShowToast}
          title="Internal Note"
          message={apiResponseMsg}
          type={isAdded || isUpdated ? "success" : "danger"}
        />
      </Offcanvas>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title="Internal Note"
        message={apiResponseMsg}
        type={isAdded || isUpdated ? "success" : "danger"}
      />
    </>
  );
};

export default AddNote;
