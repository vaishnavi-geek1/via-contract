import React from "react";
import {
  Button,
  Dropdown,
  DropdownButton,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import styles from "./styles.module.css";

type ExportGridButtonProps = {
  onCSVExport: () => void;
  onExcelExport: () => void;
};

const ExportGridButton = ({
  onCSVExport,
  onExcelExport,
}: ExportGridButtonProps) => {
  const renderTooltip = (props: any) => (
    <Tooltip id="button-tooltip" {...props}>
      Export
    </Tooltip>
  );

  return (
    <OverlayTrigger
      placement="auto"
      delay={{ show: 250, hide: 400 }}
      overlay={renderTooltip}
    >
      <Dropdown className="mb-2 mb-sm-0 mb-xxl-0">
      <Dropdown.Toggle
        variant="outline-primary"
        id="dropdown-toggle"
        className="exportCsvButton"
        aria-label="Export"
      >
        <span
          aria-hidden="true"
          className="bi bi-cloud-download-fill text-dark"
        >
        </span>
      </Dropdown.Toggle>
      
      <Dropdown.Menu className="w-100">
      <Dropdown.Item className={`text-dark ${styles.menuItem}`} onClick={onCSVExport}>
        <span aria-hidden="true" className="bi bi-filetype-csv pe-2"></span>
          CSV Export
      </Dropdown.Item>
      <Dropdown.Item className={`text-dark ${styles.menuItem}`} onClick={onExcelExport}>
        <span aria-hidden="true" className="bi bi-file-earmark-excel pe-2"></span>
        Excel Export
      </Dropdown.Item>
      
      </Dropdown.Menu>
      </Dropdown>
    </OverlayTrigger>
  );
};

export default ExportGridButton;
