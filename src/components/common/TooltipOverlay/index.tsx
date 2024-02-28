import { Button, OverlayTrigger, Tooltip } from "react-bootstrap";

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
        <Button variant="link" className="p-0 text-dark" aria-label={content}>
          <span aria-hidden="true" className="bi bi-info-circle ps-2"></span>
        </Button>
      </OverlayTrigger>
    </div>
  );
};

export default TooltipOverlay;
