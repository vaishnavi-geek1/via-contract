import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { ExpContracts } from "@/components/svgs";
import React from "react";
import { Badge } from "react-bootstrap";

const RecentContracts = () => {
  return (
    <div className="bg-body rounded-4 shadow mt-4">
      <div className="border-bottom px-3 py-2 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div className={styles.icon__container}>
            <ExpContracts />
          </div>
          <h6 className={`${nunito.className} ${styles.card__heading} mt-2`}>
            Recently Viewed Contracts
          </h6>
        </div>
      </div>
      <div className="px-3 py-2">
        <div className="d-flex justify-content-between border-bottom pb-2 pt-3">
          <span>Contract Name</span>
          <Badge className={styles.type__exchange}>Exchange</Badge>
        </div>
        <div className="d-flex justify-content-between border-bottom pb-2 pt-3">
          <span>Contract Name</span>
          <Badge className={styles.type__exchange}>Exchange</Badge>
        </div>
        <div className="d-flex justify-content-between border-bottom pb-2 pt-3">
          <span>Contract Name</span>
          <Badge className={styles.type__general}>General</Badge>
        </div>
        <div className="d-flex justify-content-between border-bottom pb-2 pt-3">
          <span>Contract Name</span>
          <Badge className={styles.type__exchange}>Exchange</Badge>
        </div>
        <div className="d-flex justify-content-between border-bottom pb-2 pt-3 mb-3">
          <span>Contract Name</span>
          <Badge className={styles.type__general}>General</Badge>
        </div>
      </div>
    </div>
  );
};

export default RecentContracts;
