"use client";

import { useSyncExternalStore } from "react";
import { getTodayInNepali, getTomorrowInNepali } from "@/lib/nepali_calendar";
import styles from "./mrp_print.module.css";

const MRP_PRICE = "Rs 150";
const BATCH_NO = "001";
const EMPTY_DATE = "----/--/--";

// check the date every minute so it rolls over at midnight
function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
}

export function MrpPrint() {
  const mfgDate = useSyncExternalStore(
    subscribe,
    getTodayInNepali,
    () => EMPTY_DATE,
  );

  const expDate = useSyncExternalStore(
    subscribe,
    getTomorrowInNepali,
    () => EMPTY_DATE,
  );

  const lines = [
    { label: "MFG", value: mfgDate },
    { label: "EXP", value: expDate },
    { label: "MRP", value: MRP_PRICE },
    { label: "BATCH NO", value: BATCH_NO },
  ];

  return (
    <div className={styles.carton}>
      <div className={styles.printArea}>
        <p className={styles.code}>
          <span className={styles.line}>YOUR PRODUCTION MATTERS</span>
          {lines.map((line) => (
            <span key={line.label} className={styles.line}>
              {`${line.label.padEnd(8)} : ${line.value}`}
            </span>
          ))}
        </p>
        <span className={styles.printHead} aria-hidden="true" />
      </div>
    </div>
  );
}