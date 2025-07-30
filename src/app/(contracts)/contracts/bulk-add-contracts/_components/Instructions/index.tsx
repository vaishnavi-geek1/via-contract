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
                <Offcanvas.Title>Instruction to bulk upload of contracts</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
                <p><strong>Bulk Uploading Contracts in Via Contracts</strong></p>

                <p>Bulk uploading contracts enables administrators to efficiently add multiple provider agreements at once, streamlining the process of onboarding and maintaining institutional partnerships. This feature is especially valuable for teams managing large volumes of contracts across multiple programs or terms. To ensure a successful upload, please avoid these common mistakes:</p>

                <ul>
                    <li><strong>Column K - Associated Partner Organization:</strong> This column requires the Organization ID, not the name. The organization IDs can be located and exported from your <strong>Organizations tab</strong> of Via Contracts.</li>
                    <li><strong>Column L - Contract Primary Contact:</strong> This column requires an email address that has already been added to the associated partner organization.</li>
                </ul>

                <p>This ensures proper system matching and prevents import errors. Upload templates should be carefully reviewed for accuracy and completeness, and file formatting must adhere to the required column structure outlined in the example CSV template.</p>

                <p><strong>What to Expect When Uploading</strong></p>
                <p>After uploading your completed contract spreadsheet, Via automatically verifies each row for formatting issues or unmatched IDs. The following screen provides a validation summary—flagging any rows that require correction and confirming which contracts are ready to be added. A successful upload displays a green confirmation message and moves all approved contracts into your Contracts List. From there, you can view, edit, or add additional information to your contracts.</p>

                Click on <Link href="https://help.viatrm.com/" target="_blank">https://help.viatrm.com/</Link> to see more details.

            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default Instructions;
