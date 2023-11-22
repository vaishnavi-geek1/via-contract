import { nunito } from "@/app/fonts";
import { Col, Container, Dropdown, Row, Stack } from "react-bootstrap";
// import styles from "@/app/admin/styles.module.css";
import Link from "next/link";
import { SideNavData } from "./Sidebar/SideNavData";
import { usePathname } from "next/navigation";
import { useGetCurrentUserQuery } from "@/store/features/api/apiSlice";
import ClientFeatureList from "@/components/AppLauncher/ClientFeatureList";

const MobileMenu = () => {
  const currentPath = usePathname();
  const { data } = useGetCurrentUserQuery(null);
  const featureList = ClientFeatureList();
  return (
    <Dropdown>
      {/* <Dropdown.Toggle variant="link" id="dropdown-toggle">
        <div
          role="button"
          aria-label="app launcher"
          className={`menu__icon d-flex align-items-center justify-content-center`}
        >
          <i className="bi bi-list"></i>
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu className={`${styles.mobile__menu} pt-0 bg-light`}>
        <Stack gap={2}>
          {SideNavData.map((item) => {
            return (
              <Dropdown.Item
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
                  href={`${item.route}`}
                >
                  <i className={item.icon}></i>
                  <span className="ps-2">{item.label}</span>
                </Link>
              </Dropdown.Item>
            );
          })}
        </Stack>
        <Container className="px-3">
          <Row className="pt-4">
            {featureList.map((item) => {
              return (
                <Col key={item.label} xs={4}>
                  <Link
                    href={`${item.route}`}
                    className="d-flex flex-column align-items-center text-decoration-none shadow-sm bg-body rounded-3 py-3 mb-4"
                  >
                    <i className={item.icon}></i>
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
          <Link
            href={`${process.env.NEXT_PUBLIC_SETTINGS_URL}`}
            className="d-flex justify-content-center align-items-center border border-dark rounded-3 p-2 flex-grow-1 mx-3 text-decoration-none text-dark"
          >
            <i className="bi bi-gear-fill"></i>
            <span className={`${nunito.className} ps-2`}>
              Organization Settings
            </span>
          </Link>
        </div>
      </Dropdown.Menu> */}
    </Dropdown>
  );
};

export default MobileMenu;
