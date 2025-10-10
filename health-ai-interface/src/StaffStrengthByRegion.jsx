import React, { useEffect, useState } from "react";
import Plot from "react-plotly.js";
import Papa from "papaparse";

function StaffStrengthByRegion() {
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

    // Create a nested count: { Region: { Staff strength: count } }
    const regionStaffCounts = {};

    data.forEach((row) => {
      const region = row["Region"]?.trim();
      const staff = row["Staff strength"]?.trim();

      if (!regionStaffCounts[region]) regionStaffCounts[region] = {};
      regionStaffCounts[region][staff] =
        (regionStaffCounts[region][staff] || 0) + 1;
    });

    // Extract unique regions and staff strength categories
    const regions = Object.keys(regionStaffCounts);
    const staffCategories = Array.from(
      new Set(data.map((row) => row["Staff strength"]?.trim() ))
    );

    // Prepare traces for Plotly (one for each staff category)
    const traces = staffCategories.map((category) => ({
      type: "bar",
      name: category,
      x: regions,
      y: regions.map((region) => regionStaffCounts[region][category] || 0),
    }));

    setChartData(traces);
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
        data={chartData}
        layout={{
          barmode: "group",
          width: 450,
          height: 300,
          title: "Staff Strength Distribution by Region",
          xaxis: { title: "Region" },
          yaxis: { title: "Number of Facilities" },
          paper_bgcolor: "transparent",
          plot_bgcolor: "#fff",
        }}
        config={{ responsive: true, displayModeBar: false }}
      />
    </div>
  );
}

export default StaffStrengthByRegion;
