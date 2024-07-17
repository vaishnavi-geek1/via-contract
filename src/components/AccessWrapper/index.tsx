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

  // const findPageName = (pageName: string) => {
  //   let isUserAuthorized;
  //   features?.data?.featureList?.some((feature: IFeature) => {
  //     const featureObject = feature?.featureName === pageName;
  //     if (featureObject) {
  //       featureObject.isUserAuthorised;
  //       return true;
  //     }
  //     const menu = feature?.menus?.find(
  //       (menu: IMenu) => menu?.menu === pageName
  //     );
  //     if (menu) {
  //       isUserAuthorized = menu.isUserAuthorised;
  //       return true;
  //     }
  //     feature?.subFeatures?.some((subFeature: IFeature) => {
  //       const subMenu = subFeature?.menus?.find(
  //         (menu) => menu?.menu === pageName
  //       );
  //       if (subMenu) {
  //         isUserAuthorized = subMenu.isUserAuthorised;
  //         return true;
  //       }
  //       return false;
  //     });
  //     return false;
  //   });

  //   return isUserAuthorized;
  // };

  // const isUserAuthorized = findPageName(pageName);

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
          <p className={`${nunito.className} pt-4`}>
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
