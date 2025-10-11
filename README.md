<!-- # DevfestHackathon

 -
uvicorn app.main:app --reload



twillo recovery code
5VT82Z6166N3KCR1D3B5ALLM


block-train

pip install python-multipart
pip install twilio


deploy the backend
docker build -t saheed338/datagrind-backend:latest .
docker run -p 8000:8000 saheed338/datagrind-backend:latest
docker push saheed338/datagrind-backend:latest


meta = 

    EAAMG7e86Ov4BPpf7pQ4dlr2dU1upd0n7ZC8jwOCikeUUhcNZCeDZAggQa8bsN3XveqP4UBORfoebZAbaZADamKy9B65xbTbiQScKZA5opCy56AoZCaqZBR54Uqy3WfAvxljM42GTXuisizufOGIbV7FL1nWnZBLCK3MxH878ZAEKPDMF9yTiKLIKsgrdZCuaS2A4w0SKAWAZBexKHA4OSkbij0GI31tzpVjSZBVZBeAjSYkZAjyrwZDZD








curl -i -X POST `
  https://graph.facebook.com/v22.0/771049116100937/messages `
  -H 'Authorization: Bearer EAAMG7e86Ov4BPpf7pQ4dlr2dU1upd0n7ZC8jwOCikeUUhcNZCeDZAggQa8bsN3XveqP4UBORfoebZAbaZADamKy9B65xbTbiQScKZA5opCy56AoZCaqZBR54Uqy3WfAvxljM42GTXuisizufOGIbV7FL1nWnZBLCK3MxH878ZAEKPDMF9yTiKLIKsgrdZCuaS2A4w0SKAWAZBexKHA4OSkbij0GI31tzpVjSZBVZBeAjSYkZAjyrwZDZD
' `
-H 'Content-Type: application/json' `
  -d '{ \"messaging_product\": \"whatsapp\", \"to\": \"2347071591552\", \"type\": \"template\", \"template\": { \"name\": \"hello_world\", \"language\": { \"code\": \"en_US\" } } }'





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
        {/* <div className="chart-card">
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
        </div> */}

        <div>
          <LookerDashboard/>
        </div>

      </div>
    </div>
  );
}

export default Dashboard; -->
