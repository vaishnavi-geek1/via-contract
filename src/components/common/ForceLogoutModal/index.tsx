import { nunito } from "@/app/fonts";
import { useForceLogout } from "@/context/ForceLogoutContext";
import cookie from "@/lib/cookie";
import { useRouter } from "next/navigation";
import React from "react";
import { Button, Modal } from "react-bootstrap";
import { useCookies } from "react-cookie";

const { subdomain } = cookie;

const ForceLogoutModal = () => {
  const { showModal, setShowModal, countdown, stayLoggedIn } = useForceLogout();

  const [cookies, setCookie, removeCookie] = useCookies(["jwt-token"]);

  const router = useRouter();

  const onLogout = () => {
    removeCookie("jwt-token", {
      path: "/",
    });
    localStorage.clear();

    router.push(`https://${subdomain}.${process.env.NEXT_PUBLIC_LOGOUT_URL}`);
  };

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
          <Button variant="outline-primary" onClick={onLogout}>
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
