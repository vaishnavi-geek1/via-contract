import { nunito } from "@/app/fonts";
import React, { useEffect, useState } from "react";
import Group from "public/Group.png";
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
  orgId: string;
  id?: string;
  handleDelete: (orgId: string | { orgId: string; id: string }) => void;
  isLoading: boolean;
  isSuccess: boolean;
  title: string;
  message: string;
  redirectPath?: string;
};

const ConfirmDeletion = ({
  show,
  handleClose,
  item,
  orgId,
  id,
  handleDelete,
  isLoading,
  isSuccess,
  title,
  message,
  redirectPath,
}: PropType) => {
  const router = useRouter();
  const { register, handleSubmit, reset, setFocus } = useForm();
  const onSubmit = async () => {
    try {
      if (!id) {
        await handleDelete(orgId);
        handleClose();
        reset();
        toggleShowToast();
      } else {
        await handleDelete({ orgId, id });
        handleClose();
        reset();
        toggleShowToast();
      }
      if (redirectPath) {
        router.push(redirectPath);
      }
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
            Confirm Deletion
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className="d-flex justify-content-center ">
            <Col md={4} className="p-4">
              <Image src={Group} alt="Delete_logo" />
            </Col>
            <Col md={8} className="pe-4">
              <p>
                Are you sure you want to delete this {item ? item : "item"}?
                <br />
                <br />
                This action is irreversible and will permanently remove the{" "}
                {item ? item : "item"} from the system.
                <br />
                <br />
                <b>Deleted data can not be recovered.</b>
              </p>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer className="px-5" style={{ backgroundColor: "#EBEBEB" }}>
          <div className=" w-100 px-4">
            {" "}
            <Form
              onSubmit={handleSubmit(onSubmit)}
              onReset={reset}
              autoComplete="off"
            >
              <Form.Group>
                <Form.Label htmlFor="delete" className="py-2 required-field">
                  Type DELETE to delete this {item ? item : "ITEM"}
                </Form.Label>
                <Form.Control
                  {...register("deleteMessage", { required: true })}
                  onChange={handleChange}
                  className={
                    isButtonDisabled
                      ? "form-control errorBorder"
                      : "form-control"
                  }
                />
              </Form.Group>
              {deleteMessage !== "DELETE" && (
                <Form.Text className={styles.errorLogo}>Required</Form.Text>
              )}
              <div className="py-3 px-5">
                <Button variant="" className="btn-lg" onClick={handleClose}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="danger"
                  className="btn-lg ms-5"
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
