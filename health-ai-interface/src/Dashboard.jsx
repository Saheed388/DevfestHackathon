import React from "react";
import "./Dashboard.css";
import FacilityDashboard from "./FacilityDashboard";
import FacilityByRegion from "./FacilityByRegion";
import TopStatesBarChart from "./TopStatesBarChart";
import ButtomTenFacilities from "./ButtomTenFacilities";
import StaffStrengthByRegion from "./StaffStrengthByRegion";
import TotalStaffByRegion from "./TotalStaffByRegion";
import Card from "./DashboardCard";

function Dashboard() {
  const phcImages = [
    "/phc1.jpg",
    "/phc2.jpg",
    "/phc3.jpg",
    "/phc4.jpg",
    "/phc5.jpg",
    "/phc6.jpg",
  ];

  return (
    <div className="dashboard-container">
      {/* Moving PHC image banner */}
      <div className="phc-slider">
        {phcImages.concat(phcImages).map((img, index) => (
          <img key={index} src={img} alt={`phc-${index}`} className="phc-image" />
        ))}
      </div>

      <div className="card-container">

        <Card/>
      </div>

      {/* Dashboard row layout */}
      <div className="charts-row">
        <div className="chart-card">
          <h3>Operational vs Non-Operational PHCs</h3>
          <FacilityDashboard />
        </div>

        <div className="chart-card">
          <h3>Facility Distribution by Region</h3>
          <FacilityByRegion />
        </div>

        <div className="chart-card">
          <h3>Top 10 States by PHC Count</h3>
          <TopStatesBarChart />
        </div>

      <div className="chart-card">
          <h3>Top 10 States with Least PHC </h3>
          <ButtomTenFacilities />
        </div>

      <div className="chart-card">
          <h3>TStaff Strength Distribution by Region </h3>
          <StaffStrengthByRegion />
        </div>

       <div className="chart-card">
          <h3>Total Staff Count by Region </h3>
          <TotalStaffByRegion />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
