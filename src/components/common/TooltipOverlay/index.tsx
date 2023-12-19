import { useRef } from "react";
import { Button, Overlay, OverlayTrigger, Tooltip } from "react-bootstrap";
import styles from "./styles.module.css";

type PropType = {
  content: string;
  placement?: "top" | "bottom" | "left" | "right";
};

const TooltipOverlay = ({ content, placement }: PropType) => {
  const renderTooltip = (props: any) => <Tooltip {...props}>{content}</Tooltip>;
  return (
    <div>
      <OverlayTrigger
        placement={placement ? placement : "right"}
        delay={{ show: 250, hide: 400 }}
        overlay={renderTooltip}
      >
        <Button variant="link" className="p-0 text-dark" aria-label="tooltip">
          <i className="bi bi-info-circle ps-2"></i>
        </Button>
      </OverlayTrigger>
    </div>
  );
};

export default TooltipOverlay;
