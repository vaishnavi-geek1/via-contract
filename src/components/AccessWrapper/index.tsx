import { useGetProductFeaturesQuery } from "@/store/features/api/apiSlice";
import React from "react";
import styles from "./styles.module.css";
import { Button } from "react-bootstrap";
import { NoAccessSticker } from "../svgs";
import { useRouter } from "next/navigation";
import { nunito } from "@/app/fonts";

type PropType = {
  pageName: string;
  featureName: string;
  children: React.ReactNode;
};

interface IFeature {
  featureName: string;
  pathLocation: string;
  guid: string;
  isUserAuthorised: boolean;
  menus: IMenu[];
  subFeatures: IFeature[];
}

interface IMenu {
  menu: string;
  pathLocation: string;
  route: string;
  isUserAuthorised: boolean;
}

const AccessWrapper = ({ children, featureName, pageName }: PropType) => {
  const router = useRouter();
  const { data: features, isLoading } = useGetProductFeaturesQuery({});

  if (isLoading) {
    return <div className={styles.fetch__message}>Loading. Please wait...</div>;
  }

  return (
    <>
      {features?.data?.featureList?.find(
        (feature: IFeature) => feature?.featureName === featureName
      )?.isUserAuthorised ? (
        <main style={{ width: "100%" }}>{children}</main>
      ) : (
        <main
          className={`${styles.no__access_container} bg-light d-flex flex-column justify-content-center align-items-center`}
        >
          <NoAccessSticker />
          <p className={`${nunito.className} text-center pt-4`}>
            Your role does not have permission to access {pageName}
          </p>
          <Button
            className="bi bi-chevron-left m-0"
            onClick={() => router.push("/dashboard")}
          >
            <span className="ps-2">Back to dashboard</span>
          </Button>
        </main>
      )}
    </>
  );
};

export default AccessWrapper;
