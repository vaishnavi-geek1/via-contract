import React from "react";
import {
  Button,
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
      placement="auto"
      delay={{ show: 250, hide: 400 }}
      overlay={renderTooltip}
    >
      <DropdownButton
        role="button"
        title={
          <Button aria-label="export" className="exportBtn">
            <span
              aria-hidden="true"
              aria-label="export"
              className="bi bi-cloud-download-fill text-dark"
            ></span>
          </Button>
        }
        align="end"
        variant="link"
        id="dropdown-toggle"
      >
        <Dropdown.Item className="text-dark" onClick={onCSVExport}>
          <span aria-hidden="true" className="bi bi-filetype-csv pe-2"></span>
          CSV Export
        </Dropdown.Item>
        <Dropdown.Item className="text-dark" onClick={onExcelExport}>
          <span aria-hidden="true" className="bi bi-file-earmark-excel pe-2"></span>
          Excel Export
        </Dropdown.Item>
      </DropdownButton>
    </OverlayTrigger>
  );
};

export default ExportGridButton;
