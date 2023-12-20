import React from "react";
import { Dropdown, DropdownButton } from "react-bootstrap";

type ExportGridButtonProps = {
  onCSVExport: () => void;
  onExcelExport: () => void;
};

const ExportGridButton = ({
  onCSVExport,
  onExcelExport,
}: ExportGridButtonProps) => {
  return (
    <DropdownButton
      role="button"
      aria-label="export"
      title={<i className="bi bi-cloud-download-fill text-dark"></i>}
      align="end"
      variant="link"
      id="dropdown-toggle"
    >
      <Dropdown.Item className="text-dark" onClick={onCSVExport}>
        <i className="bi bi-filetype-csv pe-2"></i>
        CSV Export
      </Dropdown.Item>
      <Dropdown.Item className="text-dark" onClick={onExcelExport}>
        <i className="bi bi-file-earmark-excel pe-2"></i>
        Excel Export
      </Dropdown.Item>
    </DropdownButton>
  );
};

export default ExportGridButton;
