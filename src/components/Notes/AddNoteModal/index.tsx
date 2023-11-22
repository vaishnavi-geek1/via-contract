import { Button, Modal, Form } from "react-bootstrap";
import styles from "./styles.module.css";

type PropType = {
  show: boolean;
  handleClose: () => void;
};

const AddNoteModal = ({ show, handleClose }: PropType) => {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add Internal</Modal.Title>
      </Modal.Header>
      <Modal.Body className="mx-4 mb-4 mt-2">
        <Form>
          <Form.Group>
            <Form.Label>Internal Note</Form.Label>
            <Form.Control as="textarea" rows={8} placeholder="Enter Internal Note" />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer className={`${styles.modal__footer} py-3`}>
        <Button variant="" onClick={handleClose} className="px-4">
          Cancle
        </Button>
        <Button variant="primary" onClick={handleClose} className="px-4">
          Create
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AddNoteModal;
