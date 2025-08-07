import { nunito } from "@/app/fonts";
import styles from "../ContractSidebar/styles.module.css";
import Link from "next/link";
import React, { useState } from "react";
import { Button, Card, Badge } from "react-bootstrap";
import { useGetConDetailsQuery } from "@/store/features/api/apiSlice";

const ContractInfoMobile = ({ contractId }: { contractId: string }) => {
  const { data: contractData } = useGetConDetailsQuery(contractId);
  const [extended, setExtended] = useState(false);
  let createdDateModify = contractData?.data?.contractDetailsMetaDataResponseDTO?.createDate
  let modifyDateModification = contractData?.data?.contractDetailsMetaDataResponseDTO?.modifiedDate
  let startDate = contractData?.data?.startDate
  let expiryDate = contractData?.data?.expiryDate

  return (
    <div className="d-block d-lg-none my-4">
      <Card className="shadow rounded-4 border-0">
        <Card.Body className="p-4">
          <div>
            <div className="d-flex justify-content-between">
              <div className={`${nunito.className} mb-2`}>
                <h4 className={`mx-0 px-0 ${styles.longText}`}>{contractData?.data?.contractName}</h4>
                <div className="mb-3 d-flex justify-content-between">
                  <Badge className={styles.type__exchange}>
                    {contractData?.data?.contractType?.name}
                  </Badge>
                  <span className={`${styles.status__active} mx-4`}>
                    <span aria-hidden="true" className="bi bi-circle-fill pe-2"></span>{contractData?.data?.contractStatusDTO?.name}
                  </span>
                </div>
              </div>
              <div className="d-flex align-items-start justify-content-end mb-3">
                <Link
                  className={styles.edit__details__btn}
                  href={{
                    pathname: `/contracts/${contractId}`,
                    query: { tab: "contract-details" },
                  }}
                >
                  <span aria-hidden="true" className="bi bi-pencil"></span>
                </Link>
              </div>
            </div>

            {extended ?
              <>
                <div className="d-flex flex-column mb-3">
                  <span className={`${nunito.className} ${styles.label}`}>
                    Partner Organization
                  </span>
                  <span className={`${styles.link}`}>
                    <span aria-hidden="true" className={`bi bi-link pe-2`}></span>
                    <Link target="_blank" href={`/organizations/${contractData?.data?.partnerOrg?.guid}`}>
                      {contractData?.data?.partnerOrg?.name}
                    </Link>
                    <span aria-hidden="true" className="bi bi-box-arrow-up-right ps-2"></span>
                  </span>
                </div>
                <div className="d-flex flex-column mb-3">
                  <span className={`${nunito.className} ${styles.label}`}>
                    Effective On - Expires On
                  </span>
                  <span className={`${styles.link}`}>
                    <span aria-hidden="true" className="bi bi-calendar3 pe-2"></span>
                    {`${startDate} - ${expiryDate}`}
                  </span>
                </div>
                {contractData?.data?.primaryContactResponse?.firstName || contractData?.data?.primaryContactResponse?.lastName ?
                  <div>
                    <span className={`${nunito.className} ${styles.label}`}>Contract Primary Contact</span>
                    <div className="d-flex align-items-start">
                      {contractData?.data?.primaryContactResponse?.firstName && <span aria-hidden="true" className="bi bi-person-circle pe-2"></span>}
                      <div className={`d-flex flex-column ${styles.link}`}>
                        <span className={`${styles.text__wrap}`}>
                          {(contractData?.data?.primaryContactResponse?.title || "") +
                          " " +
                          (contractData?.data?.primaryContactResponse?.firstName || "") +
                          " " +
                          (contractData?.data?.primaryContactResponse?.lastName || "")}
                        </span>
                        <Link href="#" className={`${styles.text__wrap}`}>{contractData?.data?.primaryContactResponse?.email}</Link>
                        <span className="mb-3">{contractData?.data?.primaryContactResponse?.contactNumber}</span>
                      </div>
                    </div>
                  </div> :
                  <div className="mb-2">
                    No primary contact associated
                  </div>
                }
                <>
                  <div className="d-flex">
                    <span>Assigned To:</span>
                  </div>
                  <span>
                    {contractData?.data?.assignedTo ? (
                      contractData?.data?.assignedTo?.firstName.length > 1
                        ? `${contractData?.data?.assignedTo?.email} (${contractData?.data?.assignedTo?.firstName} ${contractData?.data?.assignedTo?.lastName})`
                        : `${contractData?.data?.assignedTo?.email}`
                    ) : (
                      <span>NA</span>
                    )}
                  </span>
                </>
                <div className="pt-2">
                  <div>
                    <span className={`${nunito.className} ${styles.label}`}>Total Value</span>
                    {contractData?.data && <p>
                      {`${contractData?.data?.totalValue}`}
                    </p>}
                  </div>
                  <div>
                    <span className={`${nunito.className} ${styles.label}`}>Created On</span>
                    <p>
                      <span aria-hidden="true" className="bi bi-calendar3 pe-2"></span>
                      <span>{createdDateModify}</span>
                    </p>
                  </div>
                  <div>
                    <span className={`${nunito.className} ${styles.label}`}>Last Modified</span>
                    <p>
                      <span aria-hidden="true" className="bi bi-calendar3 pe-2"></span>
                      <span>{modifyDateModification}</span>
                    </p>
                  </div>
                </div>
              </>
              : ''
            }
          </div>

          <div className="text-center">
            <Button
              variant="link"
              className={nunito.className}
              onClick={() => setExtended(!extended)}
            >
              {!extended ? "View More" : "View Less"}
              {!extended ? (
                <span aria-hidden="true" className="bi bi-chevron-down ps-2"></span>
              ) : (
                <span aria-hidden="true" className="bi bi-chevron-up ps-2"></span>
              )}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ContractInfoMobile;
