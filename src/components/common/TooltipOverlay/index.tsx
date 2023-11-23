import { useRef } from "react";
import { Overlay, OverlayTrigger, Tooltip } from "react-bootstrap";
import styles from "./styles.module.css";

type PropType = {
  content: string;
};

const TooltipOverlay = ({ content }: PropType) => {
  const renderTooltip = (props: any) => <Tooltip {...props}>{content}</Tooltip>;
  return (
    <div>
      <OverlayTrigger
        placement="right"
        delay={{ show: 250, hide: 400 }}
        overlay={renderTooltip}
      >
        <i className="bi bi-info-circle ps-2"></i>
      </OverlayTrigger>
    </div>
  );
};

export default TooltipOverlay;
