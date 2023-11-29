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
import { useGetAllOrgContractsQuery } from "@/store/features/api/apiSlice";

const ContractsList = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const { data: contracts } = useGetAllOrgContractsQuery(partnerOrgId);
  const [searchTerm, setSearchTerm] = useState("");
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
        {contracts?.data.listOfPartnerOrganizationContracts
          .filter((val: any) => {
            if (searchTerm === "") {
              return val;
            } else if (
              val.contractName
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
              val.contractType.toLowerCase().includes(searchTerm.toLowerCase())
            ) {
              return val;
            }
          })
          .map((contract: any) => {
            return (
              <Card body className="my-4 shadow" key={contract.contractName}>
                <div className="d-flex justify-content-between">
                  <div className="d-flex">
                    <Form.Check checked />
                    <div className="mx-3">
                      <span className={styles.contract__title}>
                        {contract.contractName}
                      </span>
                      <div className="d-flex mt-2">
                        {contract.contractType === "Exchange" ? (
                          <Badge className={styles.type__exchange}>
                            Exchange
                          </Badge>
                        ) : (
                          <Badge className={styles.type__general}>
                            General
                          </Badge>
                        )}
                        {contract.trackBalance ? (
                          <span className={`${styles.status__active} mx-4`}>
                            <i className="bi bi-circle-fill pe-2"></i>Active
                          </span>
                        ) : (
                          <span className={`${styles.status__expired} mx-4`}>
                            <i className="bi bi-circle-fill pe-2"></i>Expired
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="mx-4">
                      <div
                        className={`${styles.label__container} d-flex flex-column`}
                      >
                        <span className={styles.label}>Effective:</span>
                        <span>{contract.effectiveDate}</span>
                      </div>
                      <div
                        className={`${styles.label__container} d-flex flex-column`}
                      >
                        <span className={styles.label}>Expires On:</span>
                        <span>{contract.expiryDate}</span>
                      </div>
                    </div>
                    <div className="mx-4">
                      <div
                        className={`${styles.label__container} d-flex flex-column`}
                      >
                        <span className={styles.label}>Assigned To:</span>
                        <span>{contract.assignedTo}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mx-4 d-flex align-items-center gap-4">
                    <div>
                      <span className={styles.label}>Incoming</span>
                      <div className={styles.in__out__status}>
                        <span>{contract.balance.incomingBalance}</span>
                      </div>
                    </div>
                    <div>
                      <span className={styles.label}>Outgoing</span>
                      <div className={styles.in__out__status}>
                        <span>{contract.balance.outgoingBalance}</span>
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
