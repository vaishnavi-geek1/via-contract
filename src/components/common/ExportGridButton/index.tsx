import React from "react";
import {
  Dropdown,
  DropdownButton,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";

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
      placement="left"
      delay={{ show: 250, hide: 400 }}
      overlay={renderTooltip}
    >
      <DropdownButton
        role="button"
        title={
          <i
            aria-label="export"
            className="bi bi-cloud-download-fill text-dark"
          ></i>
        }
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
    </OverlayTrigger>
  );
};

export default ExportGridButton;
