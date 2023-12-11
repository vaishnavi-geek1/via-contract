import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { ExpContracts } from "@/components/svgs";
import React, { useState } from "react";
import { AgChartsReact } from "ag-charts-react";

const ActiveContracts = () => {
  const optionData = [
    { month: "Jan", general: 20, exchange: 30 },
    { month: "Mar", general: 30, exchange: 40 },
    { month: "May", general: 40, exchange: 50 },
    { month: "Jul", general: 30, exchange: 40 },
    { month: "Sep", general: 20, exchange: 30 },
    { month: "Nov", general: 40, exchange: 50 },
  ];

  const [options, setOptions] = useState<any>({
    data: optionData,
    animation: {
      enabled: true,
    },
    series: [
      {
        type: "line",
        xKey: "month",
        yKey: "general",
        yName: "General",
      },
      {
        type: "line",
        xKey: "month",
        yKey: "exchange",
        yName: "Exchange",
      },
    ],
    axes: [
      {
        type: "number",
        position: "right",
        min: 20,
        max: 100,
        tick: {
          interval: 20,
        }
      },
    ],
    legend: {
      position: "bottom",
      item: {
        label: {
          fontSize: 16,
          maxLength: 25,
        },
        marker: {
          size: 16,
          shape: "",
        },
      },
    },
  });
  return (
    <div className="bg-body rounded-4 shadow mt-4">
      <div className="border-bottom px-3 py-2 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <div className={styles.icon__container}>
            <ExpContracts />
          </div>
          <h6 className={`${nunito.className} ${styles.card__heading} mt-2`}>
            Active Contracts
          </h6>
        </div>
      </div>
      <div className={`${styles.active__contracts__container} px-3 py-2`}>
        <AgChartsReact options={options} />
      </div>
    </div>
  );
};

export default ActiveContracts;
