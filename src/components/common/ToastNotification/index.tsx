import { Toast, ToastContainer } from "react-bootstrap";
import styles from "./styles.module.css";

type PropType = {
  title: string;
  message: string;
  type: string;
  show: boolean;
  toggleShow: () => void;
};

const ToastNotification = ({
  title,
  message,
  type,
  show,
  toggleShow,
}: PropType) => {
  return (
    <ToastContainer
      className={`${styles.toast__container}`}
    >
      <Toast show={show} onClose={toggleShow} delay={2500} autohide bg={type}>
        <Toast.Header>
          <strong className="me-auto">{title}</strong>
        </Toast.Header>
        <Toast.Body className="text-light ">{message}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
};

export default ToastNotification;
