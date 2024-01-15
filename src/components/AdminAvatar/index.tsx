import { Button, Dropdown } from "react-bootstrap";
import styles from "./styles.module.css";
import Image from "next/image";
import Link from "next/link";
import { useGetCurrentUserQuery } from "@/store/features/api/apiSlice";
import { nunito } from "@/app/fonts";

const AdminAvatar = () => {
  const { data } = useGetCurrentUserQuery(null);
  return (
    <Dropdown>
      <Dropdown.Toggle variant="link" id="dropdown-toggle" className="header-toggle">
        <div className="avatar">
          <Image
            src={data?.data?.viaAuthResponse?.avatar}
            alt="avatar"
            fill
            className="rounded-5"
          />
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu
        align={"end"}
        className={` ${styles.admin__avatar} bg-light shadow border-0`}
      >
        <div className="d-flex flex-column align-items-center my-3">
          <div className={`mb-2 ${styles.admin__avatar__img}`}>
            <Image src={data?.avatar} fill alt="avatar" />
          </div>
          <span className={` ${nunito.className} pt-2 fw-bold`}>
            {`Hi, ${data?.data?.userDetails?.firstName} ${data?.data?.userDetails?.lastName}`}
          </span>
          <span className="pb-2">
            {data?.data?.viaAuthResponse.admin_sign_in ? "Super User" : "Student"}
          </span>
          <Button
            variant="link"
            className="my-2 py-1 px-3 d-flex align-items-center bg-body text-decoration-none text-dark"
          >
            <i className="bi bi-gear-fill"></i>
            <span className="ps-2">Account Settings</span>
          </Button>
          <Link
            target="_blank"
            href={`${process.env.NEXT_PUBLIC_VIA_SPARKS_URL!}`}
            className="pt-1 text-dark"
          >
            <span className="px-3">ViaSparks</span>
            <i className="bi bi-box-arrow-up-right"></i>
          </Link>
          <Link
            target="_blank"
            href={`${process.env.NEXT_PUBLIC_KNOWLEDGE_BASE_URL!}`}
            className="pt-1 text-dark"
          >
            <span className="px-3">Knowledge Base</span>
            <i className="bi bi-box-arrow-up-right"></i>
          </Link>
          <Link
            href={`${process.env.NEXT_PUBLIC_LOGOUT_URL!}`}
            className="pt-1 text-dark"
          >
            <span>Sign Out</span>
          </Link>
        </div>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default AdminAvatar;
