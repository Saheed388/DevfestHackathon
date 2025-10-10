import React, { useEffect, useState } from "react";
import Plot from "react-plotly.js";
import Papa from "papaparse";
import "./FacilityByRegion.css"; // Import the CSS file

function FacilityByRegion() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    Papa.parse("/phc_data.csv", {
      download: true,
      header: true,
      complete: (result) => {
        const data = result.data;

        const grouped = {};
        data.forEach((row) => {
          const region = row.Region || "Unknown";
          if (!grouped[region]) grouped[region] = 0;
          grouped[region]++;
        });

        const labels = Object.keys(grouped);
        const values = Object.values(grouped);

        setChartData({ labels, values });
      },
    });
  }, []);

  return (
    <div className="facility-dashboard" style={{
        width: "65%",
        position: "relative",
        padding: "0px",
        right: "40px",
        top: "-100px",
      }}>
      {/* <h5 className="title">
        Facility Distribution by Region
      </h5> */}

      {chartData.labels ? (
        <Plot
          data={[
            {
              type: "pie",
              labels: chartData.labels,
              values: chartData.values,
              hole: 0.4,
              textinfo: "none",
              hoverinfo: "label+percent+value",
              pull: 0.05,
              marker: {
                line: { color: "#fff", width: 2 },
              },
            },
          ]}
          layout={{
      showlegend: true,
      paper_bgcolor: "rgba(0,0,0,0)",
      plot_bgcolor: "rgba(0,0,0,0)",
      width: 400,
      height: 400,
      transition: {
        duration: 500,
        easing: "cubic-in-out",
      },
      annotations: [
        {
          text: "Facilities",
          x: 0.5,
          y: 0.5,
          font: { size: 8 },
          showarrow: false,
        },
      ],
      legend: {
        x: 1,              // Moves legend to the right of chart
        y: 0.5,            // Vertically center legend
        xanchor: "left",   // Anchor legend to left side
        yanchor: "middle", // Anchor legend to middle for vertical centering
        font: {
          size: 10         // Smaller font for better fit
        },
        traceorder: "normal",
        itemclick: false,  // Disable item click effects if needed
        itemdoubleclick: false,
      },
    }}
      config={{ responsive: true, displayModeBar: false }}
        />
      ) : (
        <p className="loadingText">Loading data...</p>
      )}
    </div>
  );
}

export default FacilityByRegion;
