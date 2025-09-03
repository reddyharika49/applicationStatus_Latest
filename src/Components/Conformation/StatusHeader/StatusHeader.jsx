import React from "react";
import styles from "./StatusHeader.module.css"; 
 
const StatusHeader = () => {
  const headerItems = [
    { label: "Application No", value: "246189267" },
    { label: "Campus", value: "Kavurii_Hills 1" },
    { label: "Zone", value: "HyderbadCentral" },
  ];
 
  return (
    <div className={styles.status_info_header}>
      <div className={styles.status_text_header}>
        {headerItems.map((item) => (
          <div key={item.label} className={styles.status_info_item}>
            <div className={styles.status_label}>{item.label}</div>
            <div className={styles.status_value}>{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
 
export default StatusHeader;