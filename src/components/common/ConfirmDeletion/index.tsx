import { nunito } from "@/app/fonts";
import React, { useEffect, useState } from "react";
import Group from "@/images/Group.png";
import Image from "next/image";
import { Button, Col, Form, Modal, Row, Spinner } from "react-bootstrap";
import styles from "./styles.module.css";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import ToastNotification from "../ToastNotification";

type PropType = {
  show: boolean;
  handleClose: () => void;
  item?: string;
  deleteArgs: any;
  handleDelete: (orgId: string | { orgId: string; id: string }) => void;
  isLoading: boolean;
  isSuccess: boolean;
  title: string;
  message: string;
  redirectPath?: string;
  type?: string;
};

const ConfirmDeletion = ({
  show,
  handleClose,
  item,
  deleteArgs,
  handleDelete,
  isLoading,
  isSuccess,
  title,
  message,
  redirectPath,
  type,
}: PropType) => {
  const router = useRouter();
  const { register, handleSubmit, reset, setFocus } = useForm();
  const onSubmit = async () => {
    try {
      await handleDelete(deleteArgs);
      if (redirectPath) {
        router.push(redirectPath);
      }
      handleClose();
      reset();
      toggleShowToast();
    } catch (error) {
      console.log(error);
    }
  };
  const [deleteMessage, setDeleteMessage] = useState("");
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  const [showToast, setShowToast] = useState(false);
  const toggleShowToast = () => {
    setShowToast(!showToast);
  };

  const handleChange = (event: any) => {
    const inputValue = event.target.value;
    setDeleteMessage(inputValue);
    setIsButtonDisabled(inputValue !== "DELETE");
  };

  useEffect(() => {
    setFocus("deleteMessage");
  });

  const renderHeader = () => {
    if(type === "contractNote" || type === "note"){
      return "Confirm Note Deletion"
    }else if(type === "contractDocument"){
      return "Confirm Document Deletion"
    }else if(type === "contract"){
      return "Confirm Contract Deletion"
    }else if(type === "student"){
      return "Confirm Student Deletion"
    }
    else if(type === "contact"){
      return "Confirm Contact Deletion"
    }else if(type === "orgDocument"){
      return "Confirm Document Deletion"
    }else if(type === "organization"){
      return "Confirm Organization Deletion"
    }else if(type === "tag"){
      return "Confirm Tag Deletion"
    }else{
      return "Confirm Deletion"
    }
  }

  return (
    <>
      <Modal
        show={show}
        onHide={handleClose}
        dialogClassName={styles.delete__modal}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title className={nunito.className}>
            {renderHeader()}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex justify-content-center gap-5 p-4">
            <div>
              <Image src={Group} alt="Delete_logo" />
            </div>
            <div>
              <p>
                Are you sure you want to delete this {item ? item : "item"}?
                <br />
                <br />
                {type === "contractNote"
                  ? `This action will permanently remove this
                  ${item ? item : "item"} from this contract.`
                  : `This action is irreversible and will permanently remove the 
                  ${item ? item : "item"} from the system.`}
                <br />
                <br />
                <strong>Deleted data can not be recovered.</strong>
              </p>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="px-5" style={{ backgroundColor: "#EBEBEB" }}>
          <div className="w-100 px-4">
            {" "}
            <Form
              onSubmit={handleSubmit(onSubmit)}
              onReset={reset}
              autoComplete="off"
            >
              <Form.Group>
                <Form.Label for="delete" className="py-2 required-field">
                  {type === "contractNote"
                    ? `Type "DELETE" name to delete.`
                    : `Type DELETE to delete this ${item ? item : "ITEM"}`}
                </Form.Label>
                <Form.Control
                  {...register("deleteMessage", { required: true })}
                  onChange={handleChange}
                  id="delete"
                  className={
                    isButtonDisabled
                      ? "form-control errorBorder"
                      : "form-control"
                  }
                  placeholder={
                    type === "contractNote" ? `Type DELETE to confirm` : ""
                  }
                />
              </Form.Group>
              {deleteMessage !== "DELETE" && (
                <Form.Text className={styles.errorLogo}>Required</Form.Text>
              )}
              <div className="py-4 px-5 d-flex align-items-center justify-content-center gap-5">
                <Button variant="" onClick={handleClose}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="danger"
                  disabled={isButtonDisabled || isLoading}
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
                      <span className="ps-2">Deleting...</span>
                    </>
                  ) : (
                    <span>Delete</span>
                  )}
                </Button>
              </div>
            </Form>
          </div>
        </Modal.Footer>
      </Modal>
      <ToastNotification
        show={showToast}
        toggleShow={toggleShowToast}
        title={title}
        message={isSuccess ? `${message}` : "Error Deleting"}
        type={isSuccess ? "success" : "danger"}
      />
    </>
  );
};

export default ConfirmDeletion;
