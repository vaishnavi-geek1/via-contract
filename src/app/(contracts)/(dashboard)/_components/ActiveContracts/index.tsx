import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { ExpContracts } from "@/components/svgs";
import React, { useEffect, useState } from "react";
import { AgCharts } from 'ag-charts-react';
import { useGetActiveContractsQuery } from "@/store/features/api/apiSlice";

const ActiveContracts = () => {
  const {
    data: activeContracts,
    isLoading,
    isError,
  } = useGetActiveContractsQuery({});

  const [options, setOptions] = useState<any>({});

  useEffect(() => {
    if (activeContracts) {
      const initialOptions = {
        data: activeContracts?.data.monthlyContractCount.map((item: any) => ({
          month: item.month.slice(0, 3),
          general: item.generalContractCount ? item.generalContractCount : 0,
          exchange: item.exchangeContractCount ? item.exchangeContractCount : 0,
        })),
        // animation: {
        //   enabled: true,
        // },
        series: [
          {
            type: "line",
            xKey: "month",
            yKey: "general",
            yName: "General",
            marker: {
              enabled: true, // Enable markers for better visibility
            },
            tooltip: {
              enabled: true,
              renderer: (params: any) => {
                // Dynamically display General contracts for the hovered month
                return {
                  content: `General contracts in ${params.datum.general}`,
                };
              },
            },
          },
          {
            type: "line",
            xKey: "month",
            yKey: "exchange",
            yName: "Exchange",
            marker: {
              enabled: true, // Enable markers for better visibility
            },
            tooltip: {
              enabled: true,
              renderer: (params:any) => {
                return {
                  content: `Exchange contracts in ${params.datum.exchange}`,
                };
              },
            },
          },
        ],
        // axes: [
        //   {
        //     type: "number",
        //     position: "right",
        //     min: 20,
        //     max: 100,
        //     tick: {
        //       interval: 20,
        //     },
        //   },
        // ],
        axes: [
          {
            type: "category",
            position: "bottom",
          },
          {
            type: "number",
            position: "left",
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
              size: 25,
              shape: "square",
            },
          },
        },
      };
      setOptions(initialOptions);
    }
  }, [activeContracts]);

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
        {isError ? (
          <div className="d-flex justify-content-center align-items-center h-100">
            Error fetching contracts. Please try again later.
          </div>
        ) : (
          <AgCharts options={options} />
        )}
      </div>
    </div>
  );
};

export default ActiveContracts;
