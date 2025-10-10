import React, { useEffect, useState } from "react";
import Plot from "react-plotly.js";
import Papa from "papaparse";

function PhcTrendChart() {
  const [trendData, setTrendData] = useState(null);

  useEffect(() => {
    Papa.parse("/phc_data.csv", {
      download: true,
      header: true,
      complete: (result) => {
        const data = result.data;

        // Extract and clean up Start Dates
        const yearCounts = {};
        data.forEach((row) => {
          const date = row["Start Date"] || row["Start_Date"];
          if (date && date.trim() !== "" && date !== "Unknown") {
            // Extract year (handles formats like 10/5/2003 or 2003-05-10)
            const match = date.match(/\d{4}/);
            if (match) {
              const year = match[0];
              if (!yearCounts[year]) yearCounts[year] = 0;
              yearCounts[year]++;
            }
          }
        });

        // Sort by year
        const sortedYears = Object.keys(yearCounts)
          .map(Number)
          .sort((a, b) => a - b);

        const counts = sortedYears.map((year) => yearCounts[year]);

        setTrendData({ years: sortedYears, counts });
      },
    });
  }, []);

  if (!trendData) {
    return <p style={{ textAlign: "center" }}>Loading PHC trend data...</p>;
  }

  return (
    <div style={{ width: "85%", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", color: "#333", marginBottom: "10px" }}>
        🏥 Trend of PHC Establishment Over the Years
      </h2>

      <Plot
        data={[
          {
            type: "scatter",
            mode: "lines+markers",
            x: trendData.years,
            y: trendData.counts,
            line: { color: "rgb(99, 110, 250)", width: 3 },
            marker: { size: 8, color: "rgba(255,99,132,0.8)" },
            hoverinfo: "x+y",
          },
        ]}
        layout={{
          title: {
            text: "Number of PHCs Built per Year",
            font: { size: 22 },
            xref: "paper",
            x: 0.5,
          },
          xaxis: {
            title: "Year",
            tickmode: "linear",
            dtick: 1,
          },
          yaxis: {
            title: "Number of PHCs",
          },
          margin: { t: 60, b: 80, l: 80, r: 20 },
          paper_bgcolor: "rgba(0,0,0,0)",
          plot_bgcolor: "rgba(0,0,0,0)",
          transition: { duration: 1000, easing: "ease-in-out" },
        }}
        config={{ responsive: true }}
      />
    </div>
  );
}

export default PhcTrendChart;
