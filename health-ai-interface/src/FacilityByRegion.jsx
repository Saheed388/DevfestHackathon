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
        console.log("CSV Loaded:", result.data.slice(0, 5));

        const data = result.data.filter((row) => {
          const region = row.Region?.toString().trim().toLowerCase();
          // Remove rows with invalid or empty region
          return (
            region &&
            region !== "unknown" &&
            region !== "n/a" &&
            region !== "none" &&
            region !== "nil" &&
            region !== "-"
          );
        });

        // Group by region
        const grouped = {};
        data.forEach((row) => {
          const region = row.Region?.toString().trim();
          if (!grouped[region]) grouped[region] = 0;
          grouped[region]++;
        });

        const labels = Object.keys(grouped);
        const values = Object.values(grouped);

        console.log("Filtered Regions:", labels);
        setChartData({ labels, values });
      },
    });
  }, []);

  return (
    <div
      className="facility-dashboard"
      style={{
        width: "65%",
        position: "relative",
        padding: "0px",
        right: "40px",
        top: "-100px",
      }}
    >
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
              x: 1,
              y: 0.5,
              xanchor: "left",
              yanchor: "middle",
              font: { size: 10 },
              traceorder: "normal",
              itemclick: false,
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
