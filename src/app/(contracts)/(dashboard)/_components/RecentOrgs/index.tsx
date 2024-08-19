import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { Button } from "react-bootstrap";
import ExportGridButton from "@/components/common/ExportGridButton";
import { Org } from "@/components/svgs";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-enterprise";
import { useCallback, useMemo, useRef, useState } from "react";
import { useGetRecentOrgsQuery } from "@/store/features/api/apiSlice";
import { ProcessCellForExportParams } from "ag-grid-enterprise";
import Link from "next/link";
import { useRouter } from "next/navigation";

const RecentOrgs = () => {
  const router = useRouter();
  const { data: recentOrgs, isLoading, isError } = useGetRecentOrgsQuery([]);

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
    let assignedTo =
      data?.assignedTo &&
      data?.assignedTo?.firstName + " " + data?.assignedTo?.lastName;
    let recentOrg = {
      orgName: data?.orgName,
      activeContractTypes: data?.contractType,
      assignedTo,
      activeContracts: data?.numberOfActiveContracts,
      guid: data?.guid,
    };

    return recentOrg;
  };

  const renderOrgName = (params: any) => {
    const { orgName, guid } = params.data;
    return (
      <Link
        href={{
          pathname: `/organizations/${guid}`,
        }}
      >
        {orgName}
      </Link>
    );
  };

  const [columnDefs, setColumnDefs] = useState([
    {
      field: "orgName",
      headerName: "Partner Organization",
      minWidth: 400,
      cellRenderer: renderOrgName,
      getQuickFilterText: (params: any) => params.data?.orgName,
    },
    {
      field: "activeContracts",
      headerName: "Active Contracts",
      cellStyle: { textAlign: "center" },
    },
    {
      field: "activeContractTypes",
      headerName: "Active Contract Types",
      cellStyle: { textAlign: "center" },
    },
    {
      field: "assignedTo",
      headerName: "Assigned To",
      cellStyle: { textAlign: "center" },
    },
  ]);

  useMemo(() => {
    if (recentOrgs) {
      setRowData(
        recentOrgs?.data?.partnerOrgs?.map((data: any) => _mapOrgs(data))
      );
    }
  }, [recentOrgs]);

  const onCSVExport = useCallback(() => {
    const params = {
      fileName: "recent-orgs",
      processCellCallback: (params: any) => {
        return params.value;
      },
    };
    gridRef.current!.api.exportDataAsCsv(params);
  }, []);

  const onExcelExport = useCallback(() => {
    const params = {
      fileName: "recent-orgs",
      processCellCallback: (params: any) => {
        return params.value;
      },
    };
    gridRef.current!.api.exportDataAsExcel(params);
  }, []);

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
            onCSVExport={onCSVExport}
            onExcelExport={onExcelExport}
          />
        </div>
      </div>
      <div className="px-3 py-2 ag-theme-alpine" style={{ height: 235 }}>
        {isError ? (
          <div className="d-flex justify-content-center align-items-center h-100">
            Error fetching organizations. Please try again later.
          </div>
        ) : rowData?.length === 0 ? (
          <div className="d-flex justify-content-center align-items-center h-100">
            No organizations found.
          </div>
        ) : (
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            defaultColDef={defaultColDef}
            columnDefs={columnDefs}
            animateRows={true}
          />
        )}
      </div>
      <div>
        {(!isError || rowData?.length !== 0) && (
          <Button
            onClick={() => router.push("/organizations")}
            variant="link"
            className="px-4 pb-2"
          >
            <span className={nunito.className}>
              View All
              <span
                aria-hidden="true"
                className="bi bi-chevron-right ps-2"
              ></span>
            </span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default RecentOrgs;
