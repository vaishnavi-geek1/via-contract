import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { AgChartsReact } from "ag-charts-react";
import { useEffect, useMemo, useState } from "react";
import { Team } from "@/components/svgs";
import { useGetBalanceTrackerQuery } from "@/store/features/api/apiSlice";

const BalanceTracker = () => {
  const {
    data: balanceTracker,
    isLoading,
    isError,
  } = useGetBalanceTrackerQuery([]);

  const [noOfIncomingStudents, setNoOfIncomingStudents] = useState<number>(0);
  const [noOfOutgoingStudents, setNoOfOutgoingStudents] = useState<number>(0);

  const optionData = useMemo(() => {
    return [
      {
        type: "Incoming",
        noOfStudents: noOfIncomingStudents,
      },
      {
        type: "Outgoing",
        noOfStudents: noOfOutgoingStudents,
      },
    ];
  }, [noOfIncomingStudents, noOfOutgoingStudents]);

  const noOfTotalStudents = useMemo(() => {
    return balanceTracker?.data?.studentExchangeBalances?.totalExchangeBalance;
  }, [balanceTracker]);

  const [options, setOptions] = useState<any>({
    data: optionData,
    animation: {
      enabled: true,
    },
    title: {
      text: "Exchange Balances",
      fontSize: 14,
      fontWeight: 600,
    },
    series: [
      {
        type: "pie",
        calloutLabelKey: "type",
        angleKey: "noOfStudents",
        innerRadiusRatio: 0.7,
        innerLabels: [
          {
            text: "Students",
            fontSize: 16,
            color: "#666",
            margin: 8,
          },
          {
            text: `${noOfTotalStudents ? noOfTotalStudents : 267}`,
            fontSize: 25,
          },
        ],
        innerCircle: {
          fill: "#EEE",
        },
      },
    ],
    legend: {
      position: "right",
      item: {
        label: {
          fontSize: 16,
          maxLength: 25,
        },
        marker: {
          size: 16,
          shape: "circle",
        },
      },
    },
  });

  useEffect(() => {
    if (balanceTracker) {
      setNoOfIncomingStudents(
        balanceTracker?.data?.studentExchangeBalances
          ?.incomingExchangeBalanceCount
      );
      setNoOfOutgoingStudents(
        balanceTracker?.data?.studentExchangeBalances
          ?.outgoingExchangeBalanceCount
      );
      setOptions((prev: any) => ({
        ...prev,
        data: optionData,
      }));
    }
  }, [balanceTracker, optionData]);

  return (
    <div className="bg-body rounded-4 shadow mt-4">
      <div className="border-bottom px-3 py-2 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div className={styles.icon__container}>
            <Team />
          </div>
          <h6 className={`${nunito.className} ${styles.card__heading} mt-2`}>
            Balance Tracker
          </h6>
        </div>
        <div className="d-flex align-items-center">
          <span className={styles.card__subhead}>
            Last {balanceTracker?.data.numberOfDaysConsidered} Days
          </span>
        </div>
      </div>
      <div className={`${styles.balance__tracker__container} px-3 py-2`}>
        <AgChartsReact options={options} />
      </div>
    </div>
  );
};

export default BalanceTracker;
