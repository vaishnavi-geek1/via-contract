import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { AgCharts } from 'ag-charts-react';
import { useEffect, useMemo, useState } from "react";
import { Team } from "@/components/svgs";
import { useGetBalanceTrackerQuery } from "@/store/features/api/apiSlice";
import { Col, Row } from "react-bootstrap";

const BalanceTracker = () => {
  const {
    data: balanceTracker,
    isLoading,
    isError,
  } = useGetBalanceTrackerQuery([]);

  const [options, setOptions] = useState<any>({});

  useEffect(() => {
    if (balanceTracker) {
      const initialOptions = {
        data: [
          {
            type: "Incoming",
            noOfStudents:
              balanceTracker?.data?.studentExchangeBalances
                .incomingExchangeBalanceCount,
          },
          {
            type: "Outgoing",
            noOfStudents:
              balanceTracker?.data.studentExchangeBalances
                .outgoingExchangeBalanceCount,
          },
        ],
        // animation: {
        //   enabled: true,
        // },
        title: {
          text: "Active Exchange Tracking",
          fontSize: 14,
          fontWeight: 600,
          // margin: 20
        },
        series: [
          {
            type: "donut",
            calloutLabelKey: "type",
            calloutLabel: {
              enabled: false,
            },
            angleKey: "noOfStudents",
            innerRadiusRatio: 0.7,
            fills: ['#DDAF64', '#6DA6C2'],
            innerLabels: [
              {
                text: "Students",
                fontSize: 16,
                color: "#666",
                // margin: 8,
              },
              {
                text: `${balanceTracker?.data?.studentExchangeBalances?.totalStudentBalanceCount.toString()}`,
                fontSize: 25,
              },
            ],
            innerCircle: {
              fill: "#EEE",
            },
          },
        ],
        legend: {
          enabled: false
        },
      };
      setOptions(initialOptions);
    }
  }, [balanceTracker]);
  
  const total = options?.data?.[0]?.noOfStudents + options?.data?.[1]?.noOfStudents

  const incomingPercent:any = options?.data?.[0]?.noOfStudents > 0 ? ((options?.data?.[0]?.noOfStudents / total) * 100).toFixed(2) : 0
  const outgoingPercent:any = options?.data?.[1]?.noOfStudents > 0 ? ((options?.data?.[1]?.noOfStudents / total) * 100).toFixed(2) : 0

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
        {/* <div className="d-flex align-items-center">
          <span className={styles.card__subhead}>
            Last {balanceTracker?.data.numberOfDaysConsidered} Days
          </span>
        </div> */}
      </div>
      <div className="px-3 py-2">
        {isError ? (
          <div className={styles.fetch__message}>
            Error fetching balance. Please try again later.
          </div>
        ) : (
          <Row className="d-flex align-items-center justify-content-center pb-2">
            <Col className={styles.pie__chart}>
              <AgCharts options={options} />
            </Col>
            <Col className={styles.legend_container}>
              <div>
                <div className="d-flex gap-3 mb-2">
                  <div className={styles.legend__incoming}></div>
                  <div className={styles.legend__wrapper}>
                    <span>Incoming</span>
                    <span>
                      {incomingPercent > 0 ?
                        `${incomingPercent}% • ${options?.data?.[0]?.noOfStudents}`
                      :
                        `0 • ${options?.data?.[0]?.noOfStudents}`
                      }
                    </span>
                  </div>
                </div>
                <div className="d-flex gap-3">
                  <div className={styles.legend__outgoing}></div>
                  <div className={styles.legend__wrapper}>
                    <span>Outgoing</span>
                    <span>
                      {outgoingPercent > 0 ?
                        `${outgoingPercent}% • ${options?.data?.[1]?.noOfStudents}`
                      :
                        `0 • ${options?.data?.[1]?.noOfStudents}`
                      }
                    </span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        )}
      </div>
    </div>
  );
};

export default BalanceTracker;
