"use client";

import { Breadcrumb } from "react-bootstrap";

const BreadcrumbNav = () => {
  return (
    <>
      <Breadcrumb className="pt-3">
        <Breadcrumb.Item>Level 1</Breadcrumb.Item>
        <Breadcrumb.Item>Level 2</Breadcrumb.Item>
        <Breadcrumb.Item active>Level 3</Breadcrumb.Item>
      </Breadcrumb>
    </>
  );
};

export default BreadcrumbNav;
