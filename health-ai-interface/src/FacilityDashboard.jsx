import React, { useEffect, useState } from "react";
import Plot from "react-plotly.js";
import Papa from "papaparse";
import "./FacilityDashboard.css";

function FacilityDashboard() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    Papa.parse("/phc_data.csv", {
      download: true,
      header: true,
     complete: (result) => {
      console.log("CSV Data Loaded:", result.data.slice(0, 5)); // show first 5 rows
      const data = result.data;
      const statusCounts = data.reduce(
        (acc, row) => {
          const status = row["Operational Status"]?.trim().toLowerCase();
          if (status === "operational") acc.operational += 1;
          else if (status && status !== "operational") acc.nonOperational += 1;
          return acc;
        },
        { operational: 0, nonOperational: 0 }
  );
  console.log("Status counts:", statusCounts);
  setChartData(statusCounts);
},

    });
  }, []);

  if (!chartData) return <p>Loading chart...</p>;

  return (
    <div className="facility-dashboard" style={{
        width: "65%",
        position: "relative",
        padding: "0px",
        right: "40px",
        top: "-100px",
      }}>
      {/* <h2>Operational Status of PHCs</h2> */}
      <Plot
        data={[
          {
            type: "pie",
            values: [chartData.operational, chartData.nonOperational],
            labels: ["Operational", "Non-Operational"],
            textinfo: "label+percent",
            hoverinfo: "label+value+percent",
            marker: {
              colors: ["#00BFA6", "#FF6B6B"],
            },
          },
        ]}
        layout={{
          // title: "Operational vs Non-Operational PHCs",
          height: 400,
          width: 400,
          showlegend: true,
          paper_bgcolor: "transparent",
          plot_bgcolor: "transparent",
        }}
        config={{ responsive: true, displayModeBar: false }}
      />
    </div>
  );
}

export default FacilityDashboard;
