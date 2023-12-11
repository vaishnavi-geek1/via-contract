import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { AgChartsReact } from "ag-charts-react";
import { useState } from "react";
import { Team } from "@/components/svgs";

const BalanceTracker = () => {
  const optionData = [
    { type: "Incoming", noOfStudents: 1800 },
    { type: "Outgoing", noOfStudents: 1000 },
  ];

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
            text: "2300",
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
          <span className={styles.card__subhead}>Last 30 Days</span>
        </div>
      </div>
      <div className={`${styles.balance__tracker__container} px-3 py-2`}>
        <AgChartsReact options={options} />
      </div>
    </div>
  );
};

export default BalanceTracker;
