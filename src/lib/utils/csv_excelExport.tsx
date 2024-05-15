import { useCallback } from "react";
import { AgGridReact } from "ag-grid-react";

const useExportData = () => {
  const exportData = useCallback(
    (fileName: string, fileType: string, columnDefs: any[], gridRef: React.MutableRefObject<AgGridReact | null>) => {
      const filteredColumnDefs = columnDefs.filter(
        (column) => column.field !== "actions"
      );

      const params = {
        fileName: fileName,
        processCellCallback: (params: any) => {
          const { value } = params;
          return value === undefined || null ? "" : value;
        },
        columnKeys: filteredColumnDefs.map((column) => column.field),
      };

      if (fileType === "csv") {
        gridRef.current!.api.exportDataAsCsv(params);
      } else if (fileType === "excel") {
        gridRef.current!.api.exportDataAsExcel(params);
      }
    },
    []
  );

  return exportData;
};

export default useExportData;
