import { Button, Form, Offcanvas, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import ToastNotification from "@/components/common/ToastNotification";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import { on } from "events";
import { NoteSchema } from "@/schema/NoteSchema";
import FilesUpload from "@/components/FilesUpload";

type PropType = {
  show: boolean;
  handleClose: () => void;
  partnerOrgIds?: string[];
  orgNoteId?: string;
};

type NoteSchema = z.infer<typeof NoteSchema>;

const AddDocument = ({ show, handleClose, partnerOrgIds, orgNoteId }: PropType) => {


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

  const onSubmit: SubmitHandler<NoteSchema> = async (content) => {
   
  };

  const onCancel = () => {
    reset();
    handleClose();
  };

  const uploadDocuments = () => {

  }

  return (
    <>
        <Offcanvas className={`${styles.documentModal}`} placement="end" show={show} onHide={onCancel}>
            <Offcanvas.Header className="border-bottom" closeButton>
                <Offcanvas.Title>Add Documents</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
                <Form>
                    <Form.Group className="mb-4">
                    <div className="d-flex">
                        <Form.Label className={`${styles.label}`}>
                            <h5>Upload Documents</h5>
                            <h6>Select Your contract documents to add.</h6>
                        </Form.Label>
                    </div>
                    <FilesUpload />
                    </Form.Group>
                </Form>
                <div className="d-flex align-items-center gap-3 justify-content-end">
                    <Button variant="outline-primary" onClick={onCancel}>
                        Cancel
                    </Button>
                    <Button
                        variant="primary"
                        onClick={uploadDocuments}
                    >
                        Add Documents
                    </Button>
                </div>
            </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default AddDocument;
