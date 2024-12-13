import { Button, Dropdown } from "react-bootstrap";
import styles from "./styles.module.css";
import Image from "next/image";
import Link from "next/link";
import { nunito } from "@/app/fonts";
import UserDefault from "@/svg/UserDefault";
import { useCookies } from "react-cookie";
import { useRouter } from "next/navigation";
import cookie from "@/lib/cookie";
import { useGetUserDetailsQuery } from "@/store/features/api/apiSlice";

const AdminAvatar = () => {
  const { data: user } = useGetUserDetailsQuery(null);
  const [setCookie, removeCookie] = useCookies();
  const router = useRouter();
  const { subdomain } = cookie;

  const handleSignOut = () => {
    removeCookie("jwt-token", { path: "/" });
    localStorage.clear();
    router.push(`https://${subdomain}.${process.env.NEXT_PUBLIC_LOGOUT_URL}`);
  };

  return (
    <Dropdown>
      <Dropdown.Toggle
        variant="link"
        id="dropdown-toggle"
        className="header-toggle pe-0"
      >
        <div className="avatar">
          {user?.data?.profilePictureURI &&
          !user?.data?.profilePictureURI?.endsWith("svg") ? (
            <Image
              priority
              src={user?.data?.profilePictureURI}
              alt="avatar"
              fill
              className="rounded-5"
            />
          ) : (
            <UserDefault />
          )}
        </div>
      </Dropdown.Toggle>

      <Dropdown.Menu
        align={"end"}
        className={` ${styles.admin__avatar} bg-light shadow rounded-4 border-0`}
      >
        <div className="d-flex flex-column align-items-center my-3">
          <div className={`mb-2 ${styles.admin__avatar__img}`}>
            {user?.data?.profilePictureURI &&
            !user?.data?.profilePictureURI?.endsWith("svg") ? (
              <Image
                src={user?.data?.profilePictureURI}
                alt="avatar"
                width={80}
                height={80}
                priority
              />
            ) : (
              <UserDefault />
            )}
          </div>
          <span className={` ${nunito.className} pt-2 fw-bold`}>
            {user ? `Hi, ${user?.data?.firstName} ${user?.data?.lastName}` : ""}
          </span>
          <span className="pb-2">{user?.data?.permissionGroup?.name}</span>
          <Button
            variant="link"
            onClick={() =>
              router.push(
                `https://${subdomain}.${process.env
                  .NEXT_PUBLIC_ACCOUNT_SETTINGS_URL!}`
              )
            }
            className="my-2 py-1 px-3 d-flex align-items-center bg-body text-decoration-none text-dark"
          >
            <span aria-hidden="true" className="bi bi-gear-fill"></span>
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
          <Button
            variant="link"
            onClick={handleSignOut}
            className="pt-1 text-dark"
          >
            <span>Sign Out</span>
          </Button>
        </div>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default AdminAvatar;
