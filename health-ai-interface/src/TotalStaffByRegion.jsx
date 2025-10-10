import React, { useEffect, useState } from "react";
import Plot from "react-plotly.js";
import Papa from "papaparse";

function TotalStaffByRegion() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    Papa.parse("/phc_data.csv", {
      download: true,
      header: true,
      complete: (result) => {
        const data = result.data;
        processData(data);
      },
    });
  }, []);

  const processData = (data) => {
    if (!data || data.length === 0) return;

    // List of staff-related columns in your dataset
    const staffColumns = [
      "Number of Doctors",
      "Number of Pharmacists",
      "Number of Pharmacy Technicians",
      "Pharmacy Workers",
      "Number of Dentists",
      "Number of Dental Technicians",
      "Dental Heath Workers",
      "Number of Nurses",
      "Number of Midwifes",
      "Number of Nurses/Midwifes",
      "Nurses/Midwives",
      "Number of Lab Scientists",
      "Number of Health Records/HIM Officers",
      "Number of Community Health Officers",
      "Number of Community Health Extension Workers",
      "Number of Junior Com Health Extension Worker",
      "Number of Environmental Health Workers",
      "Number of Health Attendant/Assistant",
      "CHEW and Other Health workers",
    ];

    const regionTotals = {};

    data.forEach((row) => {
      const region = row["Region"]?.trim() || "Unknown";
      if (!regionTotals[region]) regionTotals[region] = 0;

      // Sum up all numeric staff columns for this row
      staffColumns.forEach((col) => {
        const value = parseFloat(row[col]) || 0;
        regionTotals[region] += value;
      });
    });

    // Convert to arrays for plotting
    const regions = Object.keys(regionTotals);
    const totals = Object.values(regionTotals);

    // Sort by total staff descending
    const sorted = regions
      .map((r, i) => [r, totals[i]])
      .sort((a, b) => b[1] - a[1]);

    const sortedRegions = sorted.map(([r]) => r);
    const sortedTotals = sorted.map(([, t]) => t);

    setChartData({
      x: sortedRegions,
      y: sortedTotals,
    });
  };

  if (!chartData) {
    return <p style={{ textAlign: "center" }}>Loading data...</p>;
  }

  return (
    <div
      style={{
        width: "65%",
        position: "relative",
        top: "-80px",
        right: "30px",
        background: "transparent",
      }}
    >

        
      <Plot
        data={[
          {
            type: "bar",
            x: chartData.x,
            y: chartData.y,
            marker: {
              color: "#00BFA6",
              line: { color: "rgba(58,71,80,1.0)", width: 1 },
            },
            text: chartData.y.map((v) => v.toLocaleString()),
            textposition: "auto",
          },
        ]}
        layout={{
          title: "Total Staff Count by Region",
          xaxis: { title: "Region" },
          yaxis: { title: "Total Number of Staff" },
          width: 450,
          height: 300,
          paper_bgcolor: "transparent",
          plot_bgcolor: "#fff",
        }}
        config={{ responsive: true, displayModeBar: false }}
      />
    </div>
  );
}

export default TotalStaffByRegion;
