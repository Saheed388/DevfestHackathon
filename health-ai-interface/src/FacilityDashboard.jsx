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
        console.log("CSV Data Loaded:", result.data.slice(0, 5));

        // Normalize all rows and clean unknowns or empty values
        const cleanedData = result.data.filter((row) => {
          const rawStatus = row["Operational Status"];
          if (!rawStatus) return false; // remove undefined or null
          const status = rawStatus.toString().trim().toLowerCase();

          // remove all forms of "unknown", "n/a", "none", or blanks
          return (
            status &&
            status !== "unknown" &&
            status !== "n/a" &&
            status !== "none" &&
            status !== "nil" &&
            status !== "-"
          );
        });

        // Count operational vs non-operational
        const statusCounts = cleanedData.reduce(
          (acc, row) => {
            const status = row["Operational Status"]
              ?.toString()
              .trim()
              .toLowerCase();

            if (status === "operational") acc.operational += 1;
            else acc.nonOperational += 1;
            return acc;
          },
          { operational: 0, nonOperational: 0 }
        );

        console.log("Final Filtered Status Counts:", statusCounts);
        setChartData(statusCounts);
      },
    });
  }, []);

  if (!chartData) return <p>Loading chart...</p>;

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
