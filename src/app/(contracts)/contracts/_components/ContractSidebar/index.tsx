"use client";

import { Button, Card, Form, Badge } from "react-bootstrap";
import styles from "./styles.module.css";
import { nunito } from "@/app/fonts";
import Link from "next/link";
import TooltipOverlay from "@/components/common/TooltipOverlay";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { useGetConDetailsQuery } from "@/store/features/api/apiSlice";
import moment from "moment";

const ContractSidebar = ({ contractId }: { contractId: string }) => {
  const {
    control,
    formState: { errors, isSubmitSuccessful },
    handleSubmit,
    register,
  } = useForm();

  const { data: contractData } = useGetConDetailsQuery(contractId);

  let createdDate = contractData?.data?.contractDetailsMetaDataResponseDTO?.createDate?.split('T')
  let lastModifiedDate = contractData?.data?.contractDetailsMetaDataResponseDTO?.lastModifiedDate?.split('T')
  let createdDateModify = moment(createdDate?.[0]).format('MM/DD/YYYY')
  let modifyDateModification = moment(lastModifiedDate?.[0]).format('MM/DD/YYYY')
  let startDate = contractData?.data?.startDate?.split('T')
  let expiryDate =  contractData?.data?.expiryDate?.split('T')
  console.log(contractData?.data,startDate,'contractData?.data')

  return (
    <aside className={`${styles.sidebar} d-none d-lg-block h-100`}>
      <div className="h-100">
        <div className="p-4">
          <Button variant="outline-primary" href="/contracts">
            <i className="bi bi-chevron-left pe-1"></i>
            <span className="fw-bold">All Contracts</span>
          </Button>
        </div>
        <div className="px-3 py-4 border-top border-bottom">
          <Card className="shadow rounded-4 border-0">
            <Card.Body className="p-4">
              <div className="d-flex align-items-start justify-content-end mb-3">
                <Button variant="outline-primary" size="sm" className={styles.edit__details__btn}>
                  <i className="bi bi-pencil-fill pe-2"></i>
                  <span>Edit Details</span>
                </Button>
              </div>
              <div>
                <div className={`${nunito.className} mb-2`}>
                  <h4 className="mx-0 px-0">{contractData?.data?.contractName}</h4>
                </div>
                <div className="mb-3 d-flex justify-content-between">
                  <Badge className={styles.type__exchange}>
                    {contractData?.data?.contractType?.name}
                  </Badge>
                  <span className={`${styles.status__active} mx-4`}>
                    <i className="bi bi-circle-fill pe-2"></i>Active
                  </span>
                </div>
                <div className="d-flex flex-column mb-3">
                  <span className={`${nunito.className} ${styles.label}`}>
                    Partner Organization
                  </span>
                  <span>
                    <i className="bi bi-link pe-2"></i>
                    <Link href={contractData?.data?.partnerOrg?.links ? contractData?.data?.partnerOrg?.links : '#'}>  
                      {contractData?.data?.partnerOrg?.name}
                    </Link>
                    <i className="bi bi-box-arrow-up-right ps-2"></i>
                  </span>
                </div>

                <div className="d-flex flex-column mb-3">
                  <span className={`${nunito.className} ${styles.label}`}>
                    Effective On - Expires On
                  </span>
                  <span>
                    <i className="bi bi-calendar3 pe-2"></i>
                    <Link href="#">{`${startDate?.[0]}`}</Link>
                  </span>
                </div>

                <div>
                  <span className={`${nunito.className} ${styles.label}`}>Contract Primary Contact</span>
                  <div className="d-flex align-items-start">
                    {contractData?.data?.primaryContactResponse?.firstName && <i className="bi bi-person-circle pe-2"></i>}
                    <div className="d-flex flex-column">
                      <span>{contractData?.data?.primaryContactResponse?.firstName}</span>
                      <Link href="#">{contractData?.data?.primaryContactResponse?.email}</Link>
                      <span className="mb-3">{contractData?.data?.primaryContactResponse?.contactNumber}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
          <Form.Group className="pt-3 mt-2">
            <div className="d-flex">
              <Form.Label className="required-field">Assigned To</Form.Label>
              <TooltipOverlay content="Categorize the organization for internal sorting and reference." />
            </div>
            <Select
              defaultValue={{ value: "Jessica Jones", label: "Jessica Jones" }}
              options={[{ value: "Jessica Jones", label: "Jessica Jones" }]}
            />
          </Form.Group>
        </div>
        <div className="p-4">
          {contractData?.data?.totalValue && <div>
            <span className={`${nunito.className} ${styles.label}`}>Total Value</span>
            <p>
              {`$${contractData?.data?.totalValue}`}
            </p>
          </div>}
          <div>
            <span className={`${nunito.className} ${styles.label}`}>Created On</span>
            <p>
              <i className="bi bi-calendar3 pe-2"></i>
              <span>{createdDateModify}</span>
            </p>
          </div>
          <div>
            <span className={`${nunito.className} ${styles.label}`}>Last Modified</span>
            <p>
              <i className="bi bi-calendar3 pe-2"></i>
              <span>{modifyDateModification}</span>
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ContractSidebar;
