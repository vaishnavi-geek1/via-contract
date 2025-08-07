"use client";

import { Button, Card, Form, Badge } from "react-bootstrap";
import styles from "./styles.module.css";
import { nunito } from "@/app/fonts";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { useGetConDetailsQuery } from "@/store/features/api/apiSlice";
import { useRouter } from "next/navigation";

const ContractSidebar = ({ contractId }: { contractId: string }) => {
  const router = useRouter();
  const {
    control,
    formState: { errors, isSubmitSuccessful },
    handleSubmit,
    register,
  } = useForm();

  const { data: contractData } = useGetConDetailsQuery(contractId);

  let createdDateModify =
    contractData?.data?.contractDetailsMetaDataResponseDTO?.createDate;
  let modifyDateModification =
    contractData?.data?.contractDetailsMetaDataResponseDTO?.modifiedDate;
  let startDate = contractData?.data?.startDate;
  let expiryDate = contractData?.data?.expiryDate;

  return (
    <aside className={`${styles.sidebar} d-none d-lg-block h-100`}>
      <div className="h-100">
        <div className="p-4">
          <Button
            variant="outline-primary"
            onClick={() => router.push("/contracts")}
          >
            <span aria-hidden="true" className="bi bi-chevron-left pe-1"></span>
            <span className="fw-bold">All Contracts</span>
          </Button>
        </div>
        <div className="px-3 py-4 border-top border-bottom">
          <Card className="shadow rounded-4 border-0">
            <Card.Body className="p-4">
              <div className="d-flex align-items-start justify-content-end mb-3">
                <Link
                  className={styles.edit__details__btn}
                  href={{
                    pathname: `/contracts/${contractId}`,
                    query: { tab: "contract-details" },
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="bi bi-pencil-fill pe-2"
                  ></span>
                  <span>Edit Details</span>
                </Link>
              </div>

              <div>
                <div className={`${nunito.className} mb-2`}>
                  <h4 className="mx-0 px-0">
                    {contractData?.data?.contractName}
                  </h4>
                </div>
                <div className="mb-3 d-flex justify-content-between">
                  <Badge
                    className={
                      contractData?.data?.contractType?.name === "Exchange"
                        ? styles.type__exchange
                        : styles.type__general
                    }
                  >
                    {contractData?.data?.contractType?.name}
                  </Badge>
                  <span className={`${styles.status__active} mx-4`}>
                    <span
                      aria-hidden="true"
                      className="bi bi-circle-fill pe-2"
                    ></span>
                    {contractData?.data?.contractStatusDTO?.name}
                  </span>
                </div>
                <div className="d-flex flex-column mb-3">
                  <span className={`${nunito.className} ${styles.label}`}>
                    Partner Organization
                  </span>
                  <span className={`${styles.link}`}>
                    <span
                      aria-hidden="true"
                      className={`bi bi-link pe-2`}
                    ></span>
                    <Link
                      target="_blank"
                      href={`/organizations/${contractData?.data?.partnerOrg?.guid}`}
                    >
                      {contractData?.data?.partnerOrg?.name}
                    </Link>
                    <span
                      aria-hidden="true"
                      className="bi bi-box-arrow-up-right ps-2"
                    ></span>
                  </span>
                </div>

                <div className="d-flex flex-column mb-3">
                  <span className={`${nunito.className} ${styles.label}`}>
                    Effective On - Expires On
                  </span>
                  <span className={`${styles.link}`}>
                    <span
                      aria-hidden="true"
                      className="bi bi-calendar3 pe-2"
                    ></span>
                    {`${startDate} - ${expiryDate}`}
                  </span>
                </div>

                {contractData?.data?.primaryContactResponse?.firstName ||
                contractData?.data?.primaryContactResponse?.lastName ? (
                  <div>
                    <span className={`${nunito.className} ${styles.label}`}>
                      Contract Primary Contact
                    </span>
                    <div className="d-flex align-items-start">
                      {contractData?.data?.primaryContactResponse
                        ?.firstName && (
                        <span
                          aria-hidden="true"
                          className="bi bi-person-circle pe-2"
                        ></span>
                      )}
                      <div className={`d-flex flex-column ${styles.link}`}>
                       <span className={styles.text__wrap}>
                        {(contractData?.data?.primaryContactResponse?.title || "") +
                          " " +
                          (contractData?.data?.primaryContactResponse?.firstName || "") +
                          " " +
                          (contractData?.data?.primaryContactResponse?.lastName || "")}
                        </span>
                        <Link href="#" className={`${styles.text__wrap}`}>
                          {contractData?.data?.primaryContactResponse?.email}
                        </Link>
                        <span className="mb-3">
                          {
                            contractData?.data?.primaryContactResponse
                              ?.contactNumber
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mb-2">No primary contact associated</div>
                )}
              </div>
            </Card.Body>
          </Card>

          <div className="px-2 pt-4 mt-2">
            <div className="d-flex">
              <span>Assigned To:</span>
            </div>
            <span>
              {contractData?.data?.assignedTo ? (
                contractData?.data?.assignedTo?.firstName.length > 1 ? (
                  `${contractData?.data?.assignedTo?.email} (${contractData?.data?.assignedTo?.firstName} ${contractData?.data?.assignedTo?.lastName})`
                ) : (
                  `${contractData?.data?.assignedTo?.email}`
                )
              ) : (
                <span>NA</span>
              )}
            </span>
          </div>
        </div>
        <div className="p-4">
          <div>
            <span className={`${nunito.className} ${styles.label}`}>
              Total Value
            </span>
            {contractData?.data && <p>{`${contractData?.data?.totalValue}`}</p>}
          </div>
          <div>
            <span className={`${nunito.className} ${styles.label}`}>
              Created On
            </span>
            <p>
              <span aria-hidden="true" className="bi bi-calendar3 pe-2"></span>
              <span>{createdDateModify}</span>
            </p>
          </div>
          <div>
            <span className={`${nunito.className} ${styles.label}`}>
              Last Modified
            </span>
            <p>
              <span aria-hidden="true" className="bi bi-calendar3 pe-2"></span>
              <span>{modifyDateModification}</span>
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ContractSidebar;
