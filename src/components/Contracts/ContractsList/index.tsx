import Search from "@/components/common/Forms/Search";
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  Form,
  Dropdown,
} from "react-bootstrap";
import styles from "./styles.module.css";
import { useEffect, useState } from "react";
import {
  useDeleteContractMutation,
  useGetAllOrgContractsQuery,
} from "@/store/features/api/apiSlice";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import { useRouter } from "next/navigation";
import ContractsFilter from "@/app/(contracts)/(organizations)/_components/ContractsFilter";

const ContractsList = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const {
    data: contracts,
    isLoading,
    isError,
  } = useGetAllOrgContractsQuery(partnerOrgId);
  const [deleteContract, { isLoading: isDeleting, isSuccess: isDeleted }] =
    useDeleteContractMutation();
  const [filteredResult, setFilteredResult] = useState([]);

  const [contractId, setContractId] = useState<string>();
  const [deleteArgs, setDeleteArgs] = useState({});

  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (contractId: string) => {
    setDeleteArgs({ contractId });
    setShowDelete(true);
  };

  const [showFilter, setShowFilter] = useState(false);
  const handleShowFilter = () => setShowFilter(true);
  const handleCloseFilter = () => setShowFilter(false);

  const searchParams = useSearchParams();

  const type = searchParams.get("type") ? searchParams.get("type") : "all";

  const status = searchParams.get("status")
    ? searchParams.get("status")
    : "all";

  const router = useRouter();

  useEffect(() => {
    if (contracts && status === "all") {
      return setFilteredResult(
        contracts?.data?.listOfPartnerOrganizationContracts
      );
    } else if (status === "active") {
      return setFilteredResult(
        contracts?.data?.listOfPartnerOrganizationContracts.filter(
          (contract: any) => contract.contractStatusDTO.id === 1
        )
      );
    } else if (status === "expired") {
      return setFilteredResult(
        contracts?.data?.listOfPartnerOrganizationContracts.filter(
          (contract: any) => contract.contractStatusDTO.id === 2
        )
      );
    }
  }, [contracts, status]);

  const handleSearchChange = (e: any) => {
    if (!e.target.value)
      return setFilteredResult(
        contracts?.data?.listOfPartnerOrganizationContracts
      );
    const result = contracts?.data?.listOfPartnerOrganizationContracts.filter(
      (contract: any) =>
        contract.contractName
          .toLowerCase()
          .includes(e.target.value.toLowerCase())
    );
    setFilteredResult(result);
  };

  useEffect(() => {
    if (contracts && type === "all") {
      return setFilteredResult(
        contracts?.data?.listOfPartnerOrganizationContracts
      );
    } else if (type === "general") {
      return setFilteredResult(
        contracts?.data?.listOfPartnerOrganizationContracts.filter(
          (contract: any) => contract.contractType.id === 1
        )
      );
    } else if (type === "exchange") {
      return setFilteredResult(
        contracts?.data?.listOfPartnerOrganizationContracts.filter(
          (contract: any) => contract.contractType.id === 2
        )
      );
    }
  }, [contracts, type]);

  const handleFilterChange = (e: any) => {
    if (e.target.value === "all") {
      router.push(
        `/organizations/${partnerOrgId}/?tab=contracts&type=all&status=${status}`
      );
    } else if (e.target.value === "general") {
      router.push(
        `/organizations/${partnerOrgId}/?tab=contracts&type=general&status=${status}`
      );
    } else if (e.target.value === "exchange") {
      router.push(
        `/organizations/${partnerOrgId}/?tab=contracts&type=exchange&status=${status}`
      );
    }
  };

  const handleAddContract = () => {
    window.open(`/contracts/new-contract?orgId=${partnerOrgId}`)
    //router.push(`/contracts/new-contract?orgId=${partnerOrgId}`);
  };

  const renderAddContracts = () => {
    return <Dropdown.Toggle
      variant="primary"
      id="dropdown-toggle"
      onClick={handleAddContract}
    >
      <span className="fw-bold">
        <span aria-hidden="true" className="bi bi-plus pe-2"></span>
        Add Contracts
      </span>
    </Dropdown.Toggle>
  }

  return (
    <section className="bg-body p-4 border-start border-end border-bottom rounded-bottom rounded-end shadow">
      <div className="d-block d-xl-flex align-items-end justify-content-between">
        <div className="d-flex align-items-end mb-2">
          <Search
            placeholder="Search Contracts"
            handleSearchChange={handleSearchChange}
          />

          <Form.Group
            className={`${styles.contract__type__container} d-none d-sm-block`}
          >
            {/* <Form.Label aria-label="contract-type" htmlFor="contract-type">Contract Type</Form.Label> */}
            <Form.Select id="contract-type" aria-label="contract-type" defaultValue={"all"} onChange={handleFilterChange}>
              <option value="all">All</option>
              <option value="general">General</option>
              <option value="exchange">Exchange</option>
            </Form.Select>
          </Form.Group>
        </div>
        <div className="d-flex d-sm-none align-self-end">
          <Button variant="outline-primary" onClick={handleShowFilter}>
            <i className="bi bi-filter"></i>
          </Button>
        </div>
        <div className="d-none d-sm-block ms-3 mt-3 mt-xl-0">
          <div className="d-flex">
            <ButtonGroup className="mb-2">
              <Link
                className={`${styles.status__toggle__btn} rounded-start ${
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
                className={`${styles.status__toggle__btn} ${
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
                className={`${styles.status__toggle__btn} rounded-end ${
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
            <div className="mx-2">
              {renderAddContracts()}
            </div>
          </div>
        </div>
        <div className={`d-lg-none d-md-none d-sm-block mt-2 mt-xl-0 ${styles.orgAddContract}`}>{renderAddContracts()}</div>
      </div>
      <div>
        {isLoading ? (
          <div className={styles.fetch__message}>Loading. Please wait...</div>
        ) : isError ? (
          <div className={styles.fetch__message}>
            Error fetching contracts. Please try again later.
          </div>
        ) : filteredResult?.length === 0 ? (
          <div className={styles.fetch__message}>No contracts found.</div>
        ) : (
          <div>
            {filteredResult?.map((contract: any) => {
              return (
                <Card body className="my-4 shadow" key={contract.guid}>
                  <div className="d-xl-flex justify-content-between">
                    <div className="d-md-flex">
                      <div className="mx-sm-4 mx-2">
                        <div className={styles.contract__title}>
                          <span>{contract.contractName}</span>
                        </div>
                        <div className="d-flex my-2">
                          {contract.contractType.id === 1 ? (
                            <Badge className={styles.type__general}>
                              General
                            </Badge>
                          ) : (
                            <Badge className={styles.type__exchange}>
                              Exchange
                            </Badge>
                          )}
                          {contract.contractStatusDTO.id === 1 ? (
                            <span className={`${styles.status__active} mx-4`}>
                              <span aria-hidden="true" className="bi bi-circle-fill pe-2"></span>Active
                            </span>
                          ) : (
                            <span className={`${styles.status__expired} mx-4`}>
                              <span aria-hidden="true" className="bi bi-circle-fill pe-2"></span>Expired
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="d-flex d-md-block mb-2 mb-md-0">
                        <div
                          className={`${styles.label__container} mx-sm-4 mx-2 d-flex flex-column`}
                        >
                          <span className={styles.label}>Effective:</span>
                          <span>{contract.startDate}</span>
                        </div>
                        <div
                          className={`${styles.label__container} mx-4 d-flex flex-column`}
                        >
                          <span className={styles.label}>Expires On:</span>
                          <span>{contract.expiryDate}</span>
                        </div>
                      </div>
                      <div className="mx-2 mx-sm-4 mb-2 mb-sm-0">
                        <div
                          className={`${styles.label__container} d-flex flex-column `}
                        >
                          <span className={styles.label}>Assigned To:</span>
                          <span>{`${contract.assignedTo.firstName} ${contract.assignedTo.lastName}`}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`mx-2 mx-sm-4 d-flex align-items-center gap-4 justify-content-between ${styles.orgViewBtn}`}>
                      {contract.contractType.id === 2 && (
                        <div className="d-flex gap-4">
                          <div>
                            <span className={styles.label}>Incoming</span>
                            <div className={styles.in__out__status}>
                              <span>{contract.incomingBalance}</span>
                            </div>
                          </div>
                          <div>
                            <span className={styles.label}>Outgoing</span>
                            <div className={styles.in__out__status}>
                              <span>{contract.outgoingBalance}</span>
                            </div>
                          </div>
                        </div>
                      )}
                      <div className="d-flex">
                        <Button
                          aria-label="delete contract"
                          variant="outline-danger"
                          className="ms-sm-4 me-3"
                          onClick={() => handleShowDelete(contract.guid)}
                        >
                          <span aria-hidden="true" className="bi bi-trash-fill"></span>
                        </Button>
                        <Link
                          className={styles.view__btn}
                          target="_blank"
                          replace={true}
                          href={{
                            pathname: `/contracts/${contract.guid}`,
                          }}
                        >
                          <span className="d-none d-sm-block">View</span>
                          <span className="d-block d-md-none">
                            <i className="bi bi-eye-fill px-1"></i>
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
      <ContractsFilter
        show={showFilter}
        handleClose={handleCloseFilter}
        handleFilterChange={handleFilterChange}
        partnerOrgId={partnerOrgId}
      />
      <ConfirmDeletion
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDelete={deleteContract}
        deleteArgs={deleteArgs}
        isLoading={isDeleting}
        isSuccess={isDeleted}
        item="contract"
        title="Contracts"
        message="Contract Deleted"
        type="Contract"
      />
    </section>
  );
};

export default ContractsList;
