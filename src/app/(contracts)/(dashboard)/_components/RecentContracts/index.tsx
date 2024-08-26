import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { ExpContracts } from "@/components/svgs";
import React from "react";
import { Badge } from "react-bootstrap";
import { useGetRecentContractsQuery } from "@/store/features/api/apiSlice";

const RecentContracts = () => {
  const {
    data: recentContracts,
    isLoading,
    isError,
  } = useGetRecentContractsQuery([]);

  return (
    <div className="bg-body rounded-4 shadow mt-4">
      <div className="border-bottom px-3 py-2 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div className={styles.icon__container}>
            <ExpContracts />
          </div>
          <h6 className={`${nunito.className} ${styles.card__heading} mt-2`}>
            Recently Added Contracts
          </h6>
        </div>
      </div>
      <div className={`${styles.recent__contracts__container} px-3 py-2`}>
        {isError ? (
          <div className="d-flex justify-content-center align-items-center h-100">
            Error fetching contracts. Please try again later.
          </div>
        ) : (
          <>
            {recentContracts?.data.contracts.map((contract: any) => {
              return (
                <div
                  key={contract.guid}
                  style={{
                    height: 46,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    wordBreak: "break-all",
                  }}
                  className="d-flex justify-content-between border-bottom pt-3 pb-2"
                >
                  <span className={styles.content}>{contract.name}</span>
                  <Badge
                    className={
                      contract.contractType.contractTypeId === 1
                        ? styles.type__exchange
                        : styles.type__general
                    }
                  >
                    {contract.contractType.name}
                  </Badge>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
};

export default RecentContracts;
