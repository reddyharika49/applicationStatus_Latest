import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ApplicationStatusDataTable from "../../../Widgets/ApplicationStatusDataTable/ApplicationStatusDataTable";
import styles from "./ApplicationStatusTable.module.css";

const ApplicationStatusTable = ({ filteredData, setData }) => {
  const navigate = useNavigate();
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 10;

  const columns = React.useMemo(
    () => [
      { accessorKey: "applicationNo", header: "Application No" },
      { accessorKey: "pro", header: "PRO" },
      { accessorKey: "campus", header: "Campus" },
      { accessorKey: "dgm", header: "DGM" },
      { accessorKey: "zone", header: "Zone" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const backendStatus = row?.original?.status ?? "";
          // Display "Sold" for "not confirmed", "With PRO" for "Available", otherwise use backend status
          const displayStatus = backendStatus.toLowerCase().trim() === "not confirmed"
            ? "Sold"
            : backendStatus.toLowerCase().trim() === "available"
            ? "With PRO"
            : backendStatus;
          return (
            <span
              className={`${styles.Application_Status_Table_status_badge} ${
                styles[displayStatus.replace(/\s+/g, "").toLowerCase()] || ""
              }`}
            >
              {displayStatus}
            </span>
          );
        },
      },
    ],
    [styles]
  );

  const unwrapRow = (rowOrRowObject) => rowOrRowObject?.original ?? rowOrRowObject ?? {};
  const extractId = (rowObj) => rowObj?.applicationNo ?? rowObj?.id ?? null;

  const handleSelectRow = (row, checked) => {
    const rowObj = unwrapRow(row);
    const idToToggle = extractId(rowObj);
    if (idToToggle == null) return;
    setData((prevData) =>
      prevData.map((item) => {
        const itemId = extractId(item);
        if (itemId === idToToggle) {
          return { ...item, isSelected: checked };
        }
        return item;
      })
    );
  };

  const handleNavigateToSale = (row) => {
    const id = extractId(unwrapRow(row));
    if (id != null) navigate(`/application/${id}/sale`);
  };

  const handleNavigateToConfirmation = (row) => {
    const id = extractId(unwrapRow(row));
    if (id != null) navigate(`/application/${id}/confirmation`);
  };

  const handleNavigateToDamage = (row) => {
    const id = extractId(unwrapRow(row));
    if (id != null) navigate(`/application/${id}/damaged`);
  };

  const paginatedData = filteredData.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);

  return (
    <div className={styles.Application_Status_Table_application_status_table}>
      <ApplicationStatusDataTable
        columns={columns}
        data={paginatedData}
        onSelectRow={handleSelectRow}
        onNavigateToSale={handleNavigateToSale}
        onNavigateToConfirmation={handleNavigateToConfirmation}
        onNavigateToDamage={handleNavigateToDamage}
        pageIndex={pageIndex}
        setPageIndex={setPageIndex}
        pageSize={pageSize}
        totalData={filteredData.length}
      />
    </div>
  );
};

export default ApplicationStatusTable;