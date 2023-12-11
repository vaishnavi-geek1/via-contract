import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { Button } from "react-bootstrap";
import ExportGridButton from "@/components/common/ExportGridButton";
import { ExpContracts, Org } from "@/components/svgs";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";
import { useMemo, useRef, useState } from "react";
import { useGetPartnerOrgsQuery } from "@/store/features/api/apiSlice";

const RecentOrgs = () => {
  const { data: orgs, isLoading, isError } = useGetPartnerOrgsQuery(null);

  const gridRef = useRef<AgGridReact>(null);

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      minWidth: 100,
    }),
    []
  );

  const [rowData, setRowData] = useState([{}]);

  const _mapOrgs = (data: any) => {
    let contractTypeSet = new Set();
    data?.partnerOrganizationContractResponseDTO.listOfPartnerOrganizationContracts.map(
      (contract: any) => {
        contractTypeSet.add(contract.contractType.name);
      }
    );
    let activeContractTypes = Array.from(contractTypeSet).join(", ");
    let primaryContact =
      data?.primaryContactResponse?.firstName +
      " " +
      data?.primaryContactResponse?.lastName;
    let assignedTo =
      data?.assigneeResponseDTO?.firstName +
      " " +
      data?.assigneeResponseDTO?.lastName;
    let org = {
      orgName: data?.orgName,
      activeContractTypes,
      primaryContact,
      assignedTo,
      activeContracts: data?.numberOfContract,
    };

    return org;
  };

  const [columnDefs, setColumnDefs] = useState([
    { field: "orgName", headerName: "Partner Organization", minWidth: 400 },
    { field: "activeContracts", headerName: "Active Contracts" },
    { field: "activeContractTypes", headerName: "Active Contract Types" },
    { field: "assignedTo", headerName: "Assigned To" },
  ]);

  useMemo(() => {
    if (orgs) {
      setRowData(orgs?.data.map((data: any) => _mapOrgs(data)));
    }
  }, [orgs]);

  return (
    <div
      className={`${styles.recent__orgs__container} bg-body rounded-4 shadow mt-4 mb-5`}
    >
      <div className="border-bottom px-3 py-2 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div className={styles.icon__container}>
            <Org />
          </div>
          <h6 className={`${nunito.className} ${styles.card__heading} mt-2`}>
            Recently Added Partner Organizations
          </h6>
        </div>
        <div className="d-flex align-items-center">
          <ExportGridButton
            onCSVExport={function (): void {
              throw new Error("Function not implemented.");
            }}
            onExcelExport={function (): void {
              throw new Error("Function not implemented.");
            }}
          />
        </div>
      </div>
      <div className="px-3 py-2 ag-theme-alpine" style={{ height: 235 }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          defaultColDef={defaultColDef}
          columnDefs={columnDefs}
          animateRows={true}
        />
      </div>
      <div>
        <Button href="/organizations" variant="link" className="px-4 pb-2">
          <span className={nunito.className}>
            View All<i className="bi bi-chevron-right ps-2"></i>
          </span>
        </Button>
      </div>
    </div>
  );
};

export default RecentOrgs;
