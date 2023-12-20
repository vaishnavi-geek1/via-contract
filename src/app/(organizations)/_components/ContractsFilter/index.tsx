import React from "react";
import styles from "./styles.module.css";
import { ButtonGroup, Form, Offcanvas } from "react-bootstrap";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type PropType = {
  show: boolean;
  handleClose: () => void;
  handleFilterChange: any;
  partnerOrgId: string;
};

const ContractsFilter = ({
  show,
  handleClose,
  handleFilterChange,
  partnerOrgId,
}: PropType) => {
  const searchParams = useSearchParams();

  const type = searchParams.get("type") ? searchParams.get("type") : "all";

  const status = searchParams.get("status")
    ? searchParams.get("status")
    : "all";

  return (
    <Offcanvas
      show={show}
      onHide={handleClose}
      backdrop="static"
      placement="end"
    >
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Filters</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <div className="d-flex flex-column align-items-center gap-4">
          <Form.Group className="mb-2 px-2 w-100">
            <Form.Label aria-label="contract-type">Contract Type</Form.Label>
            <Form.Select defaultValue={status!} onChange={handleFilterChange}>
              <option value="all">All</option>
              <option value="general">General</option>
              <option value="exchange">Exchange</option>
            </Form.Select>
          </Form.Group>
          <div className="w-100 px-2">
            <Form.Label aria-label="contract-status">
              Contract Status
            </Form.Label>
            <ButtonGroup className="mb-2 w-100">
              <Link
                className={`${styles.status__toggle__btn} rounded-start w-100 ${
                  status === "all" ? `${styles.active} text-light` : ""
                }`}
                replace={true}
                href={{
                  pathname: `${partnerOrgId}`,
                  query: { tab: "contracts", type: type, status: "all" },
                }}
              >
                <span>All</span>
              </Link>
              <Link
                className={`${styles.status__toggle__btn} w-100 ${
                  status === "active" ? `${styles.active} text-light` : ""
                }`}
                replace={true}
                href={{
                  pathname: `${partnerOrgId}`,
                  query: { tab: "contracts", type: type, status: "active" },
                }}
              >
                <span>Active</span>
              </Link>
              <Link
                className={`${styles.status__toggle__btn} w-100 rounded-end ${
                  status === "expired" ? `${styles.active} text-light` : ""
                }`}
                replace={true}
                href={{
                  pathname: `${partnerOrgId}`,
                  query: { tab: "contracts", type: type, status: "expired" },
                }}
              >
                <span>Expired</span>
              </Link>
            </ButtonGroup>
          </div>
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default ContractsFilter;
