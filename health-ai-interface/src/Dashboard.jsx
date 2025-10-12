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
import MapComponent from "./MapComponent";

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
        height: "850px", 
        padding: "20px",
        boxSizing: "border-box",
        overflow: "hidden", }}>
      <p className="map-title" style={{fontSize:"25px", 
                            color:"#006d77", 
                            textAlign: "center",
                            fontWeight:"bold"}}>Nigeria Primary Healthcare Insights Dashboard.</p>
      <LookerDashboard />
      </div>

      <div className="map"
      style={{
          width: "1000px",
          height: "600px",
          marginTop: "40px",
          borderTop: "3px solid #ccc",
          boxShadow: "0 -4px 10px rgba(0, 0, 0, 0.1)",
          overflow: "hidden",
          backgroundColor: "#fff",
          marginBottom: "40px"}}>
        <p className="map-title" style={{fontSize:"25px", 
                            color:"#006d77", 
                            textAlign: "center",
                            fontWeight:"bold"}}>Regional Health Forecast Dashboard for Lassa Fever across Nigeria.</p>
          <MapComponent />
      </div>


      </div>
    </div>
  );
}

export default Dashboard;
