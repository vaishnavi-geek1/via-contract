"use client";

import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { Button, Form, Offcanvas } from "react-bootstrap";
import FormDivider from "@/components/common/FormDivider";
import Select from "react-select";

type PropType = {
  show: boolean;
  handleClose: () => void;
};

const CreateOrgOffCanvas = ({ show, handleClose }: PropType) => {
  return (
    <Offcanvas placement="end" show={show} onHide={handleClose}>
      <Offcanvas.Header className="border-bottom" closeButton>
        <Offcanvas.Title>Create Organization</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <Form>
          <Form.Group className="mb-4">
            <Form.Label className="required-field">
              Partner Organization Name
              <i className="bi bi-info-circle ps-2"></i>
            </Form.Label>
            <Form.Control placeholder="Enter Organization Name" />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label>
              Website URL
              <i className="bi bi-info-circle ps-2"></i>
            </Form.Label>
            <Form.Control placeholder="Enter Website URL" />
          </Form.Group>
          <FormDivider label="Primary Contact" />
          <Form.Group className="mb-4">
            <Form.Label className="required-field">
              First Name
              <i className="bi bi-info-circle ps-2"></i>
            </Form.Label>
            <Form.Control placeholder="Enter First Name" />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label className="required-field">
              Last Name
              <i className="bi bi-info-circle ps-2"></i>
            </Form.Label>
            <Form.Control placeholder="Enter Last Name" />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label className="required-field">
              Email
              <i className="bi bi-info-circle ps-2"></i>
            </Form.Label>
            <Form.Control placeholder="Enter Email Address" />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label>
              Phone
              <i className="bi bi-info-circle ps-2"></i>
            </Form.Label>
            <Form.Control placeholder="Enter Phone Number" />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label>
              Job Title
              <i className="bi bi-info-circle ps-2"></i>
            </Form.Label>
            <Form.Control placeholder="Enter Job Title" />
          </Form.Group>
          <FormDivider label="Additional Information" />
          <Form.Group className="mb-4">
            <Form.Label>
              Organization Tags
              <i className="bi bi-info-circle ps-2"></i>
            </Form.Label>
            <Select />
            <div className="border mt-1 rounded text-center ">
              <Button variant="">
                <span className="">
                  <i className="bi bi-plus-circle-fill pe-1"></i>
                  Create New Tag
                </span>
              </Button>
            </div>
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label>
              Internal Note
              <i className="bi bi-info-circle ps-2"></i>
            </Form.Label>
            <Form.Control as="textarea" rows={4} placeholder="Enter Internal Note"/>
          </Form.Group>
          <div className="d-flex align-items-center gap-4">
            <Button variant="outline-primary">Cancle</Button>
            <Button variant="primary">Create</Button>
          </div>
        </Form>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default CreateOrgOffCanvas;
