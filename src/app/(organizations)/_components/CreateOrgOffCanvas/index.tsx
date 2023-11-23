"use client";

import { Button, Form, Offcanvas, Overlay, Tooltip } from "react-bootstrap";
import FormDivider from "@/components/common/FormDivider";
import Select from "react-select";
import { useRef, useState } from "react";
import TooltipOverlay from "@/components/common/TooltipOverlay";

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
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label className="required-field">
                Partner Organization Name
              </Form.Label>
              <TooltipOverlay content="Enter the full legal name of the organization" />
            </div>
            <Form.Control placeholder="Enter Organization Name" />
          </Form.Group>
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label>Website URL</Form.Label>
              <TooltipOverlay content="Provide the official website link of the organization." />
            </div>
            <Form.Control placeholder="Enter Website URL" />
          </Form.Group>
          <FormDivider label="Organization Information" />
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label>Phone Number</Form.Label>
              <TooltipOverlay content="Primary contact for this organization." />
            </div>
            <Form.Control placeholder="+1 (888) 666-6666" />
          </Form.Group>
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label>Address 1</Form.Label>
              <TooltipOverlay content="Input the primary street address of the organization" />
            </div>
            <Form.Control placeholder="Enter Address 1" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Address 2</Form.Label>
            <Form.Control placeholder="Enter Address 2" />
          </Form.Group>
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label>City</Form.Label>
              <TooltipOverlay content="Specify the city where the organization is located." />
            </div>
            <Form.Control placeholder="Enter City" />
          </Form.Group>
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label>State/Region</Form.Label>
              <TooltipOverlay content="Indicate the state or region for the organization's address." />
            </div>
            <Form.Control placeholder="Enter State/Region" />
          </Form.Group>
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label>Country</Form.Label>
              <TooltipOverlay content="Select the country where the organization is based." />
            </div>
            <Form.Control placeholder="Enter Country" />
          </Form.Group>
          <FormDivider label="Primary Contact" />
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label className="required-field">First Name</Form.Label>
            </div>
            <Form.Control placeholder="Enter First Name" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="required-field">Last Name</Form.Label>
            <Form.Control placeholder="Enter Last Name" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="required-field">Email</Form.Label>
            <Form.Control placeholder="Enter Email Address" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Phone</Form.Label>
            <Form.Control placeholder="Enter Phone Number" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Job Title</Form.Label>
            <Form.Control placeholder="Enter Job Title" />
          </Form.Group>
          <FormDivider label="Additional Information" />
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label>Organization Tags</Form.Label>
              <TooltipOverlay content="Categorize the organization for internal sorting and reference." />
            </div>
            <Select />
          </Form.Group>
          <Form.Group className="mb-3">
            <div className="d-flex">
              <Form.Label>Internal Note</Form.Label>
              <TooltipOverlay content="Add any relevant notes for internal use about the organization." />
            </div>
            <Form.Control
              as="textarea"
              rows={4}
              placeholder="Enter Internal Note"
            />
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
