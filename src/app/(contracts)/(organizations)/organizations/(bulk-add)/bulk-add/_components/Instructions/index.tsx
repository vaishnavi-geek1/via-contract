import React from "react";
import "ag-grid-enterprise";
import { Offcanvas } from "react-bootstrap";
import Link from "next/link";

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
                <Offcanvas.Title>Instruction to bulk upload of organizations</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
               <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras lacinia justo non tortor pulvinar, a euismod sapien sodales. Morbi id ante eros. Interdum et malesuada fames ac ante ipsum primis in faucibus.</p>

                <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vestibulum eu placerat eros.</p>

                <ul>
                    <li>Pellentesque habitant morbi tristique senectus et netus et malesuada.</li>
                    <li>Cras pellentesque lacus a massa ultricies consequat. </li>
                    <li>Integer tempor in mauris vehicula accumsan.</li>
                </ul>
                Click on <Link href="https://help.viatrm.com/" target="_blank">https://help.viatrm.com/</Link> to see more details.
                
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default Instructions;
