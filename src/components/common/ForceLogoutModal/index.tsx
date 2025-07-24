import { nunito } from "@/app/fonts";
import { useForceLogout } from "@/context/ForceLogoutContext";
import React from "react";
import { Button, Modal } from "react-bootstrap";

const ForceLogoutModal = () => {
  const { showModal, setShowModal, countdown, stayLoggedIn, logout } =
    useForceLogout();

  const minutes = String(Math.floor(countdown / 60)).padStart(2, "0");
  const seconds = String(countdown % 60).padStart(2, "0");
  return (
    <Modal show={showModal} onHide={() => setShowModal(false)} centered>
      <Modal.Header closeButton className="border-bottom-0">
        <Modal.Title className={nunito.className} style={{ fontWeight: 700 }}>
          Session will expire soon
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="p-0 ">
        <div style={{ height: 5, backgroundColor: "#BC8C3FB2" }}></div>

        <div className="d-flex flex-column align-items-center gap-2 px-5 py-4 mb-4">
          <div className="text-center px-5 mx-3">
            You will be automatically logged out for security reasons in:
          </div>
          <span style={{ fontSize: 48, fontWeight: 700 }}>
            {minutes}:{seconds}
          </span>
          <div>Would you like to keep working?</div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="d-flex gap-4 justify-content-end px-2 py-2">
          <Button variant="outline-primary" onClick={logout}>
            <span>Log out</span>
          </Button>
          <Button onClick={stayLoggedIn}>
            <span>Keep working</span>
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default ForceLogoutModal;
