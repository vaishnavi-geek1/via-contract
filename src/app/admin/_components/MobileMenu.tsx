import { nunito } from "@/app/fonts";
import { Button, Col, Container, Dropdown, Row, Stack } from "react-bootstrap";
import styles from "@/app/admin/dashboard/styles.module.css";
import Link from "next/link";
import { SideNavData } from "./SideNavData";
import { usePathname } from "next/navigation";
import { GearFill, List } from "react-bootstrap-icons";
import { AppLauncherData } from "./AppLauncherData";

const MobileMenu = () => {
  const currentPath = usePathname();
  return (
    <Dropdown>
      <Dropdown.Toggle variant="link" id="dropdown-toggle">
        <div
          role="button"
          aria-label="app launcher"
          className={`${styles.menu__icon} d-flex align-items-center justify-content-center`}
        >
          <List fill="#373737" size={27} />
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu className={`${styles.mobile__menu} pt-0 bg-light`}>
        <Stack gap={2}>
          {SideNavData.map((item) => {
            return (
              <div
                key={item.label}
                className={`${
                  currentPath === item.route
                    ? `${styles.active__link}`
                    : "bg-body"
                } d-flex align-items-center py-3 px-4 `}
              >
                <Link
                  className={`${
                    currentPath === item.route ? "text-light" : "text-dark"
                  } text-decoration-none`}
                  href={item.route}
                >
                  <item.icon />
                  <span className="ps-2">{item.label}</span>
                </Link>
              </div>
            );
          })}
        </Stack>
        <Container className="px-3">
        <Row className="pt-4">
            {AppLauncherData.map((item) => {
              return (
                <Col key={item.label} xs={4}>
                  <Link
                    href={item.route}
                    className="d-flex flex-column align-items-center text-decoration-none shadow-sm bg-body rounded-3 py-3 mb-4"
                  >
                    <item.icon fill="#373737" size={32} />
                    <span className="text-center text-dark mt-2">
                      {item.label}
                    </span>
                  </Link>
                </Col>
              );
            })}
          </Row>
        </Container>
        <div className="d-flex justify-content-center align-items-center bg-body py-4 border-top">
          <Button
            variant="link"
            className="d-flex justify-content-center border border-dark rounded-3 p-2 flex-grow-1 mx-3 text-decoration-none"
          >
            <GearFill fill="#373737" size={20} />
            <span className={`${nunito.className} ps-2 text-dark`}>
              Organization Settings
            </span>
          </Button>
        </div>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default MobileMenu;
