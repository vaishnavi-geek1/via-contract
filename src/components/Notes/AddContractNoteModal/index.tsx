import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import {
  useAddConNotesMutation,
  useGetConNoteDetailsQuery,
  useUpdateConNoteMutation,
} from "@/store/features/api/apiSlice";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import TooltipOverlay from "@/components/common/TooltipOverlay";

type PropType = {
  show: boolean;
  handleClose: () => void;
  contractsIds?: string[];
  conNoteId?: string;
  pageType?: string;
};

const NoteSchema = z.object({
  content: z.string().min(1, "Note cannot be empty"),
});

type NoteSchema = z.infer<typeof NoteSchema>;

const AddContractNoteModal = ({
  show,
  handleClose,
  contractsIds,
  conNoteId,
  pageType,
}: PropType) => {
  const contractCount:any = contractsIds?.length;

  const isAddMode = !conNoteId;

  const [skip, setSkip] = useState(true);
  const [apiResponseMsg, setApiResponseMsg] = useState<string>("");
  useEffect(() => {
    if (contractsIds && conNoteId) {
      setSkip(false);
    }
  }, [contractsIds, conNoteId]);

  const { data: note } = useGetConNoteDetailsQuery(
    {
      contractId: contractsIds?.at(0),
      conNoteId,
    },
    { skip: skip }
  );

  const [addNote, { isLoading: isAdding, isSuccess: isAdded }] =
    useAddConNotesMutation();
  const [updateConNote, { isLoading: isUpdating, isSuccess: isUpdated }] =
    useUpdateConNoteMutation();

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
    setError,
    setFocus
  } = useForm<NoteSchema>({
    resolver: zodResolver(NoteSchema),
  });

  const onSubmit: SubmitHandler<NoteSchema> = async (content) => {
    try {
      if (/^\s*$/.test(content.content)) {
        setError("content", { message: "Note cannot be empty" });
        setFocus("content")
      } else {
        if (isAddMode) {
          const response = await addNote({ ...content, contractsIds }).unwrap();
          if(contractCount > 1){
            setApiResponseMsg(`Note added for ${contractCount} contracts`);
          }else{
            setApiResponseMsg(response?.message);
          }
          toggleShowToast();
          onCancel()
        } else {
          let note = {
            ...content,
            guid: conNoteId,
          };
          const response = await updateConNote({
            note,
            contractId: contractsIds?.at(0),
          }).unwrap();
          setApiResponseMsg(response?.message);
          toggleShowToast();
          onCancel();
        }
      }
    } catch (error: any) {
      console.log("error", error);
      setApiResponseMsg(error?.data?.error[0]?.message);
      toggleShowToast();
      onCancel();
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
    reset();
    handleClose();
  };

  return (
    <>
      <Offcanvas placement="end" show={show} onHide={onCancel}>
        <Offcanvas.Header className="border-bottom" closeButton>
          <Offcanvas.Title>{isAddMode ? "Add" : "Edit"} Note</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {contractCount! > 1 ? (
            <div className="text-center py-2 mb-3">
              <span className={styles.org__count}>
                Adding note to {contractCount} contracts
              </span>
            </div>
          ) : (
            ""
          )}
          <Form>
            <Form.Group className="mb-4">
              <div className="d-flex">
                <Form.Label>Internal Note</Form.Label>
                <TooltipOverlay content="Add any relevant notes for internal use about the contract." />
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
                  <span className="ps-2">Adding...</span>
                </>
              ) : (
                <span>{isAddMode ? "Add Note" : "Save"}</span>
              )}
            </Button>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title={pageType === "contracts" ? "Contracts" : "Internal Note"}
        message={apiResponseMsg}
        type={isAdded || isUpdated ? "success" : "danger"}
      />
    </>
  );
};

export default AddContractNoteModal;
