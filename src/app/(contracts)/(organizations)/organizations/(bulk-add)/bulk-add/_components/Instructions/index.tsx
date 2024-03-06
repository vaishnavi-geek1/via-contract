import React from "react";
import "ag-grid-enterprise";
import { Offcanvas } from "react-bootstrap";

type PropType = {
    show: boolean;
    handleClose: () => void;
};
const Instructions = ({ show, handleClose }: PropType) => {

    const onCancel = () => {
        handleClose();
    };

    return (
        <Offcanvas
            placement="end"
            show={show}
            backdrop="static"
            onHide={onCancel}
        >
            <Offcanvas.Header className="border-bottom" closeButton>
                <Offcanvas.Title>Bulk Upload Instructions</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
                <div>
                    <p>
                        Instruction to bulk upload of organizations will come here
                    </p>
                </div>
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default Instructions;
