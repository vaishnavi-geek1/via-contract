import { useRef } from "react";
import { Overlay, OverlayTrigger, Tooltip } from "react-bootstrap";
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
        <button className={styles.tooltipBtn}>
          <i className="bi bi-info-circle ps-2"></i>
        </button>
      </OverlayTrigger>
    </div>
  );
};

export default TooltipOverlay;
