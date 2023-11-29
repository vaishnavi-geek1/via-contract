import Search from "@/components/common/Forms/Search";
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  Dropdown,
  Form,
} from "react-bootstrap";
import styles from "./styles.module.css";
import { useState } from "react";

const ContractsList = ({ orgId }: { orgId: string }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const contracts = [
    {
      title: "Really Looooong Contract Name",
    },
    {
      title: "Really Looooong Contract Name",
    },
    {
      title: "Really Looooong Contract Name",
    },
    {
      title: "Really Looooong Contract Name",
    },
    {
      title: "Really Looooong Contract Name",
    },
    {
      title: "Really Looooong Contract Name",
    },
  ];
  return (
    <section>
      <div className="d-flex align-items-end justify-content-between">
        <div className="d-flex">
          <Search placeholder="Search Balances" setSearchTerm={setSearchTerm} />
          <Form.Group className={`${styles.contract__type__container} mb-3`}>
            <Form.Label>Contract Type</Form.Label>
            <Form.Select>
              <option value="1" selected>
                All
              </option>
              <option value="2">General</option>
              <option value="3">Exchange</option>
            </Form.Select>
          </Form.Group>
        </div>
        <div>
          <ButtonGroup className="mb-3">
            <Button variant="primary">
              <span>All</span>
            </Button>
            <Button variant="outline-primary">
              <span>Active</span>
            </Button>
            <Button variant="outline-primary">
              <span>Expired</span>
            </Button>
          </ButtonGroup>
        </div>
      </div>
      <div className="d-flex align-items-center justify-content-between">
        <div className="d-flex">
          <Form.Check checked className="me-3" />
          <span>Select All | </span>
          <Button variant="link" className="p-0 ms-1">
            Deselect All
          </Button>
        </div>
        <div>
          <Button variant="link-danger">
            <i className="bi bi-trash-fill pe-2"></i>
            <span>Delete Contracts</span>
          </Button>
        </div>
      </div>
      <div>
        {contracts.map((contract, index) => {
          return (
            <Card body className="my-4 shadow" key={index}>
              <div className="d-flex justify-content-between">
                <div className="d-flex">
                  <Form.Check checked />
                  <div className="mx-3">
                    <span className={styles.contract__title}>
                      {contract.title}
                    </span>
                    <div className="d-flex mt-2">
                      <Badge className={styles.badge__container}>
                        Exchange
                      </Badge>
                      <span className={`${styles.status} mx-4`}>
                        <i className="bi bi-circle-fill pe-2"></i>Active
                      </span>
                    </div>
                  </div>
                  <div className="mx-4">
                    <div
                      className={`${styles.label__container} d-flex flex-column`}
                    >
                      <span className={styles.label}>Effective:</span>
                      <span>MMM DD, YYYY</span>
                    </div>
                    <div
                      className={`${styles.label__container} d-flex flex-column`}
                    >
                      <span className={styles.label}>Expires On:</span>
                      <span>MMM DD, YYYY</span>
                    </div>
                  </div>
                  <div className="mx-4">
                    <div
                      className={`${styles.label__container} d-flex flex-column`}
                    >
                      <span className={styles.label}>Assigned To:</span>
                      <span>{"{{First Last Name}}..."}</span>
                    </div>
                  </div>
                </div>
                <div className="mx-4 d-flex align-items-center gap-4">
                  <div>
                    <span className={styles.label}>Incoming</span>
                    <div className={styles.in__out__status}>
                      <span>3/5</span>
                    </div>
                  </div>
                  <div>
                    <span className={styles.label}>Outgoing</span>
                    <div className={styles.in__out__status}>
                      <span>3/5</span>
                    </div>
                  </div>
                  <div>
                    <i className="bi bi-trash-fill ms-4 me-3"></i>
                    <Button variant="outline-primary">View</Button>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default ContractsList;
