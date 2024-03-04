import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";
import { AgChartsReact } from "ag-charts-react";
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
            calloutLabel: {
              enabled: false,
            },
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
          // position: "right",
          // item: {
          //   label: {
          //     fontSize: 16,
          //     maxLength: 25,
          //   },
          //   marker: {
          //     size: 16,
          //     shape: "circle",
          //   },
          // },
        },
      };
      setOptions(initialOptions);
    }
  }, [balanceTracker]);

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
            <Col className={`${styles.pie__chart}`}><AgChartsReact options={options} /></Col>
            <Col className={styles.legend_container}>
              <div>
                <div className="d-flex gap-3 mb-2">
                  <div className={styles.legend__incoming}></div>
                  <div className={styles.legend__wrapper}>
                    <span>Incoming</span>
                    <span>000% • 00</span>
                  </div>
                </div>
                <div className="d-flex gap-3">
                  <div className={styles.legend__outgoing}></div>
                  <div className={styles.legend__wrapper}>
                    <span>Outgoing</span>
                    <span>000% • 00</span>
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
