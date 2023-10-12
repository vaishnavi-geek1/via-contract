"use client";

import { Button, Col, Container, Dropdown, Row } from "react-bootstrap";
import styles from "@/app/(admin)/dashboard/styles.module.css";
import Link from "next/link";
import { AppLauncherData } from "./AppLauncherData";
import { GearFill, Grid3x3GapFill } from "react-bootstrap-icons";

const AppLauncher = () => {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="link" id="dropdown-toggle">
        <div
          className={`${styles.menu__icon} d-flex align-items-center justify-content-center`}
        >
          <Grid3x3GapFill fill="#666666" size={21} />
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu className={`${styles.app__launcher__container} shadow`}>
        <Container className="border-bottom pb-4">
          <Row className="p-4">
            {AppLauncherData.map((item) => {
              return (
                <Col key={item.label} md={4}>
                  <Link
                    href={item.route}
                    className="d-flex flex-column align-items-center py-4 text-decoration-none"
                  >
                    <item.icon fill="#373737" size={50} />
                    <span className="text-center text-dark mt-2">
                      {item.label}
                    </span>
                  </Link>
                </Col>
              );
            })}
          </Row>
        </Container>
        <div className="d-flex justify-content-end p-4">
          <Button variant="link" className="d-flex text-dark">
            <GearFill fill="#373737" size={20} />
            <span className="ps-2">Organization Settings</span>
          </Button>
        </div>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default AppLauncher;
