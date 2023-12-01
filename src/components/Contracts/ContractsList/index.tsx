import Search from "@/components/common/Forms/Search";
import { Badge, Button, ButtonGroup, Card, Form } from "react-bootstrap";
import styles from "./styles.module.css";
import { useEffect, useState } from "react";
import {
  useDeleteContractMutation,
  useGetAllOrgContractsQuery,
} from "@/store/features/api/apiSlice";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";

const ContractsList = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const { data: contracts } = useGetAllOrgContractsQuery(partnerOrgId);
  const [deleteContract, { isLoading, isSuccess }] =
    useDeleteContractMutation();
  const [filteredResult, setFilteredResult] = useState([]);

  const [contractId, setContractId] = useState<string>();
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (id: string) => {
    setContractId(id);
    setShowDelete(true);
  };

  const searchParams = useSearchParams();
  const status = searchParams.get("status")
    ? searchParams.get("status")
    : "all";

  useEffect(() => {
    if (contracts && status === "all") {
      return setFilteredResult(
        contracts?.data.listOfPartnerOrganizationContracts
      );
    } else if (status === "active") {
      return setFilteredResult(
        contracts?.data.listOfPartnerOrganizationContracts.filter(
          (contract: any) => contract.trackBalance
        )
      );
    } else if (status === "expired") {
      return setFilteredResult(
        contracts?.data.listOfPartnerOrganizationContracts.filter(
          (contract: any) => !contract.trackBalance
        )
      );
    }
  }, [contracts, status]);

  const handleSearchChange = (e: any) => {
    if (!e.target.value)
      return setFilteredResult(
        contracts?.data.listOfPartnerOrganizationContracts
      );
    const result = contracts?.data.listOfPartnerOrganizationContracts.filter(
      (contract: any) =>
        contract.contractName
          .toLowerCase()
          .includes(e.target.value.toLowerCase())
    );
    setFilteredResult(result);
  };

  const handleFilterChange = (e: any) => {
    if (e.target.value === "all" || !e.target.value)
      return setFilteredResult(
        contracts?.data.listOfPartnerOrganizationContracts
      );
    const result = contracts?.data.listOfPartnerOrganizationContracts.filter(
      (contract: any) => contract.contractType.toLowerCase() === e.target.value
    );
    setFilteredResult(result);
  };
  return (
    <section>
      <div className="d-flex align-items-end justify-content-between">
        <div className="d-flex">
          <Search
            placeholder="Search Balances"
            handleSearchChange={handleSearchChange}
          />
          <Form.Group
            className={`${styles.contract__type__container} mb-2 d-none d-sm-block`}
          >
            <Form.Label>Contract Type</Form.Label>
            <Form.Select defaultValue={"all"} onChange={handleFilterChange}>
              <option value="all">All</option>
              <option value="general">General</option>
              <option value="exchange">Exchange</option>
            </Form.Select>
          </Form.Group>
        </div>
        <div className="d-none d-sm-block ms-3">
          <ButtonGroup className="mb-2">
            <Link
              className={`${styles.status__toggle__btn} rounded-start ${
                status === "all" ? `${styles.active} text-light` : ""
              }`}
              replace={true}
              href={{
                pathname: `${partnerOrgId}`,
                query: { tab: "contracts", status: "all" },
              }}
            >
              <span>All</span>
            </Link>
            <Link
              className={`${styles.status__toggle__btn} ${
                status === "active" ? `${styles.active} text-light` : ""
              }`}
              replace={true}
              href={{
                pathname: `${partnerOrgId}`,
                query: { tab: "contracts", status: "active" },
              }}
            >
              <span>Active</span>
            </Link>
            <Link
              className={`${styles.status__toggle__btn} rounded-end ${
                status === "expired" ? `${styles.active} text-light` : ""
              }`}
              replace={true}
              href={{
                pathname: `${partnerOrgId}`,
                query: { tab: "contracts", status: "expired" },
              }}
            >
              <span>Expired</span>
            </Link>
          </ButtonGroup>
        </div>
      </div>
      {/* <div className="d-none d-sm-flex align-items-center justify-content-between"> */}
      {/* <div className="d-flex">
          <Form.Check className="me-3" />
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
        </div> */}
      {/* </div> */}
      <div>
        {filteredResult?.map((contract: any) => {
          return (
            <Card body className="my-4 shadow" key={contract.guid}>
              <div className="d-xl-flex justify-content-between">
                <div className="d-md-flex">
                  {/* <Form.Check className="d-none d-md-block" /> */}
                  <div className="mx-4">
                    <span className={styles.contract__title}>
                      {contract.contractName}
                    </span>
                    <div className="d-flex my-2">
                      {contract.contractType.id === 1 ? (
                        <Badge className={styles.type__general}>General</Badge>
                      ) : (
                        <Badge className={styles.type__exchange}>
                          Exchange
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
                  <div className="d-flex d-md-block mb-2 mb-md-0">
                    <div
                      className={`${styles.label__container} mx-4 d-flex flex-column`}
                    >
                      <span className={styles.label}>Effective:</span>
                      <span>{contract.startDate?.slice(0, 10)}</span>
                    </div>
                    <div
                      className={`${styles.label__container} mx-4 d-flex flex-column`}
                    >
                      <span className={styles.label}>Expires On:</span>
                      <span>{contract.expiryDate?.slice(0, 10)}</span>
                    </div>
                  </div>
                  <div className="mx-4 mb-2 mb-sm-0">
                    <div
                      className={`${styles.label__container} d-flex flex-column`}
                    >
                      <span className={styles.label}>Assigned To:</span>
                      <span>{`${contract.assignedTo.firstName} ${contract.assignedTo.lastName}`}</span>
                    </div>
                  </div>
                </div>
                <div className="mx-4 d-flex align-items-center gap-4">
                  {contract.contractType.id === !1 && (
                    <>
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
                    </>
                  )}
                  <div className="d-flex">
                    <Button
                      variant="outline-danger"
                      className="ms-4 me-3"
                      onClick={() => handleShowDelete(contract.guid)}
                    >
                      <i className="bi bi-trash-fill"></i>
                    </Button>
                    <Link
                      className={styles.view__btn}
                      target="_blank"
                      replace={true}
                      href={{
                        pathname: `/contracts/${contract.guid}`,
                        query: { tab: "exchange-balance" },
                      }}
                    >
                      <span>View</span>
                    </Link>
                    {/* <Button
                      variant="outline-primary"
                      className="d-block d-sm-none"
                    >
                      <i className="bi bi-eye-fill"></i>
                    </Button> */}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      <ConfirmDeletion
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDelete={deleteContract}
        orgId={contractId!}
        isLoading={isLoading}
        isSuccess={isSuccess}
        item="contract"
        title="Contracts"
        message="Contract Deleted"
      />
    </section>
  );
};

export default ContractsList;
