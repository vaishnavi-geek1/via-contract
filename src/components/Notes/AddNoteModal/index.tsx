import { Button, Form, Offcanvas } from "react-bootstrap";
import styles from "./styles.module.css";

type PropType = {
  show: boolean;
  handleClose: () => void;
};

const AddNoteModal = ({ show, handleClose }: PropType) => {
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
              as="textarea"
              rows={8}
              placeholder="Enter Internal Note"
            />
          </Form.Group>
        </Form>
        <div className="d-flex align-items-center gap-4">
          <Button variant="outline-primary" onClick={handleClose}>
            Cancle
          </Button>
          <Button variant="primary">Create</Button>
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default AddNoteModal;
