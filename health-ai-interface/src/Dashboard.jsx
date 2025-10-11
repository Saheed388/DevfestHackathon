import React from "react";
import "./Dashboard.css";
import FacilityDashboard from "./FacilityDashboard";
import FacilityByRegion from "./FacilityByRegion";
import TopStatesBarChart from "./TopStatesBarChart";
import ButtomTenFacilities from "./ButtomTenFacilities";
import StaffStrengthByRegion from "./StaffStrengthByRegion";
import TotalStaffByRegion from "./TotalStaffByRegion";
import Card from "./DashboardCard";
import LookerDashboard from "./LookerDashboard";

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
    <div className="dashboard-container" style={{backgroundColor: "#D3D3D3"}}>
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

        {/* <Card/> */}
      </div>

      {/* Dashboard row layout */}
      <div className="charts-row">

        <div style={{   width: "1000px",
        height: "700px", // adjust this value
        padding: "20px",
        boxSizing: "border-box",
        overflow: "hidden", }}>
      <LookerDashboard />
      </div>


      </div>
    </div>
  );
}

export default Dashboard;
