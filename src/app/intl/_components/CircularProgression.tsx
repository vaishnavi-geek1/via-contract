"use client";

import {
  CircularProgressbar,
  // CircularProgressbarWithChildren,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import styles from "../dashboard/workflow/page.module.css"

const CircularProgression = () => {
  const value = 20;
  return (
    <CircularProgressbar
      value={value}
      className={`${styles.circular__progression}`}
      // maxValue={1}
      text={"88 of 88"}
      strokeWidth={12}
      styles={buildStyles({
        strokeLinecap: "butt",
        pathColor: "#4AC6A8",
        textSize: "16px",
        textColor: "#446372"
      })}
    />
  );
};

export default CircularProgression;
