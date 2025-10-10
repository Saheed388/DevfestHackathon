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
    "/phc7.jpg",
    "/phc8.jpg",
    "/phc9.jpg",
    "/phc10.jpg",
  ];

  return (
    <div className="dashboard-container">
      {/* Moving PHC image banner */}
      <div className="phc-slider-container">
      <div className="phc-slider">
        {/* Duplicate the images twice for perfect looping */}
        {phcImages.concat(phcImages, phcImages).map((img, index) => (
          <img key={index} src={img} alt={`phc-${index}`} className="phc-image" />
        ))}
      </div>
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
          <h3>Top 10 Locations with the Most PHCs</h3>
          <TopStatesBarChart />
        </div>

      <div className="chart-card">
          <h3>Top 10 locations with Least PHC </h3>
          <ButtomTenFacilities />
        </div>

      <div className="chart-card">
          <h3>Staff Strength Distribution by Region </h3>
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
