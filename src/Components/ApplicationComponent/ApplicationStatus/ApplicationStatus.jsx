// Updated ApplicationStatus.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getApplicationStatus } from "../../../Bakend/apis"; // Assuming this is the correct import path
import styles from "./ApplicationStatus.module.css";
import searchIcon from "../../../Asserts/ApplicationStatus/Group.svg";
import filterIcon from "../../../Asserts/ApplicationStatus/Filter.svg";
import appliedFilterIcon from "../../../Asserts/ApplicationStatus/Vector.svg";
import exportIcon from "../../../Asserts/ApplicationStatus/Arrow up.svg";
import FilterPanel from "../FilterComponent/FilterPanel";
import FileExport from "../ExportComponent/FileExport";
import ApplicationStatusTable from "../ApplicationStatusTable/ApplicationStatusTable";
import SearchCards from "../SearchComponent/SearchCards";
// import ApplicationStatusForm from "../ApplicationStatusForm/ApplicationStatusForm"; // Commented out if not needed, as per your description

const ApplicationStatus = () => {
  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [isFilterApplied, setIsFilterApplied] = useState(false);
  const [data, setData] = useState([]); // Moved data fetching here
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("zone");
  const [selectedZone, setSelectedZone] = useState("All Zones");
  const [selectedDgm, setSelectedDgm] = useState("All DGMs");
  const [selectedCampus, setSelectedCampus] = useState("All Campuses");
  const [studentCategory, setStudentCategory] = useState({
    all: true,
    sold: false,
    conformed: false,
    unsold: false,
    withPro: false,
    damaged: false,
  });

  // Fetch data once on mount (moved from ApplicationStatusTable)
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getApplicationStatus();
        console.log("API Result:", result);
        const normalized = (Array.isArray(result) ? result : []).map((item) => ({
          ...item,
          isSelected: !!item.isSelected,
        }));
        setData(normalized);
      } catch (err) {
        console.error("Error fetching application status:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Compute filteredData based on all filters, including search (moved and centralized filtering logic here)
  useEffect(() => {
    let filtered = data;

    // Apply search filter (by applicationNo)
    if (search) {
      filtered = filtered.filter((item) =>
        String(item.applicationNo ?? "")
          .toLowerCase()
          .includes(String(search).toLowerCase())
      );
    }

    // Apply zone filter
    if (selectedZone !== "All Zones") {
      filtered = filtered.filter(
        (item) => (item.zonal_name ?? item.zone ?? "") === selectedZone
      );
    }

    // Apply DGM filter
    if (selectedDgm !== "All DGMs") {
      filtered = filtered.filter(
        (item) => (item.dgm_name ?? item.dgm ?? "") === selectedDgm
      );
    }

    // Apply campus filter
    if (selectedCampus !== "All Campuses") {
      filtered = filtered.filter(
        (item) => (item.cmps_name ?? item.campus ?? "") === selectedCampus
      );
    }

    // Apply student category filter
    const isAllSelected =
      studentCategory.all &&
      !studentCategory.sold &&
      !studentCategory.conformed &&
      !studentCategory.unsold &&
      !studentCategory.withPro &&
      !studentCategory.damaged;
    if (!isAllSelected) {
      filtered = filtered.filter((item) => {
        const status = item.status ?? "";
        return (
          studentCategory.all ||
          (studentCategory.sold && status === "Sold") ||
          (studentCategory.conformed && status === "Confirmed") ||
          (studentCategory.unsold && status === "Unsold") ||
          (studentCategory.withPro && status === "With PRO") ||
          (studentCategory.damaged && status === "Damaged")
        );
      });
    }

    setFilteredData(filtered);
    console.log("Computed filteredData:", filtered); // Debugging
  }, [data, search, selectedZone, selectedDgm, selectedCampus, studentCategory]);

  // Existing useEffect for isFilterApplied
  useEffect(() => {
    const applied =
      selectedZone !== "All Zones" ||
      selectedDgm !== "All DGMs" ||
      selectedCampus !== "All Campuses" ||
      !studentCategory.all ||
      studentCategory.sold ||
      studentCategory.conformed ||
      studentCategory.unsold ||
      studentCategory.withPro ||
      studentCategory.damaged;
    setIsFilterApplied(applied);
  }, [selectedZone, selectedDgm, selectedCampus, studentCategory]);

  // Existing useEffect for click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const exportPanel = document.querySelector(`[class*="exportContainer"]`);
      const filterPanel = document.querySelector(`[class*="filter_panel"]`);
      const filterButton = event.target.closest(
        `.${styles["application-status__filter-btn"]}`
      );
      const exportButton = event.target.closest(
        `.${styles["application-status__export-btn"]}`
      );
      if (
        showExport &&
        exportPanel &&
        !exportPanel.contains(event.target) &&
        !exportButton
      ) {
        setShowExport(false);
      }
      if (
        showFilter &&
        filterPanel &&
        !filterPanel.contains(event.target) &&
        !filterButton
      ) {
        setShowFilter(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showExport, showFilter]);

  const handleCardClick = (item) => {
    const applicationNo = item?.applicationNo;
    if (applicationNo) {
      navigate(`/application/${applicationNo}/sale`);
    }
  };

  if (loading) return <div>Loading applications...</div>;
  if (error) return <div>Error loading data. Check console for details.</div>;

  return (
    <div className={styles["application-status"]}>
      {(showFilter || showExport) && (
        <div
          className={styles["application-status__overlay"]}
          onClick={() => {
            setShowFilter(false);
            setShowExport(false);
          }}
        />
      )}
      <div className={styles["application-status__card"]}>
        <h2 className={styles["application-status__title"]}>Application Status</h2>
        <p className={styles["application-status__subtitle"]}>
          Access and manage comprehensive student details seamlessly. View
          personalized profiles tailored to your campus.
        </p>
        <div className={styles["application-status__actions"]}>
          <div className={styles["application-status__search"]}>
            <figure className={styles["application-status__search-icon"]}>
              <img src={searchIcon} alt="Search" />
            </figure>
            <input
              type="text"
              placeholder="Search with application no"
              value={search}
              onChange={(e) => setSearch(e.target.value.trim())}
            />
          </div>
          {!search && (
            <div className={styles["application-status__filter"]}>
              <button
                className={styles["application-status__filter-btn"]}
                onClick={() => setShowFilter((prev) => !prev)}
              >
                <span className={styles["application-status__filter-icon-wrapper"]}>
                  <img
                    src={isFilterApplied ? appliedFilterIcon : filterIcon}
                    alt="Filter"
                  />
                  {isFilterApplied && (
                    <span className={styles["application-status__filter-dot"]}></span>
                  )}
                </span>
                Filter
              </button>
              {showFilter && (
                <FilterPanel
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  selectedZone={selectedZone}
                  setSelectedZone={setSelectedZone}
                  selectedDgm={selectedDgm}
                  setSelectedDgm={setSelectedDgm}
                  selectedCampus={selectedCampus}
                  setSelectedCampus={setSelectedCampus}
                  studentCategory={studentCategory}
                  setStudentCategory={setStudentCategory}
                />
              )}
            </div>
          )}
          {!search && (
            <div className={styles["application-status__export"]}>
              <button
                className={styles["application-status__export-btn"]}
                onClick={() => setShowExport((prev) => !prev)}
              >
                <img src={exportIcon} alt="Export" /> Export
              </button>
              {showExport && (
                <FileExport onExport={(type) => console.log("Export:", type)} />
              )}
            </div>
          )}
        </div>
        {search ? (
          <SearchCards
            data={filteredData} // Now passes correctly filtered data (including search)
            maxResults={5}
            onCardClick={handleCardClick}
          />
        ) : (
          <ApplicationStatusTable
            filteredData={filteredData} // Pass pre-filtered data
            setData={setData} // Pass setData for updating selections in original data
            // Remove props like search, selectedZone, etc., since filtering is now in parent
          />
        )}
      </div>
    </div>
  );
};
export default ApplicationStatus;