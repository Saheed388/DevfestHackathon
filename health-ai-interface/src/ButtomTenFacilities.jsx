import React, { useEffect, useState } from "react";
import Plot from "react-plotly.js";
import Papa from "papaparse";

function ButtomTenFacilities() {
  const [chartData, setChartData] = useState(null);
  const [rawData, setRawData] = useState([]);
  const [selectedColumn, setSelectedColumn] = useState("State");

  useEffect(() => {
    Papa.parse("/phc_data.csv", {
      download: true,
      header: true,
      complete: (result) => {
        const data = result.data;
        setRawData(data);
        updateChart(data, selectedColumn);
      },
    });
  }, []);

  const updateChart = (data, column) => {
    if (!data || data.length === 0) return;

    const counts = {};
    data.forEach((row) => {
      const value = row[column] || "Unknown";
      counts[value] = (counts[value] || 0) + 1;
    });

    // ✅ Sort ascending for the least facilities
    const sorted = Object.entries(counts)
      .sort((a, b) => a[1] - b[1]) // Changed this line
      .slice(0, 10);

    const labels = sorted.map(([key]) => key);
    const values = sorted.map(([, val]) => val);

    setChartData({ labels, values });
  };

  const handleDropdownChange = (e) => {
    const column = e.target.value;
    setSelectedColumn(column);
    updateChart(rawData, column);
  };

  if (!chartData) {
    return <p style={{ textAlign: "center" }}>Loading data...</p>;
  }

  return (
    <div facility-dashboard
      style={{
        width: "65%",
        position: "relative",
        padding: "0px",
        right: "50px",
        top: "-100px",
      }}
    >
      {/* Dropdown menu */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "10px",
          position: "relative",
          top: "70px",
          left: "279px",
          zIndex: 10, // ensure it's clickable
        }}
      >
        <label
          htmlFor="columnSelect"
          style={{ color: "#fff", fontWeight: "bold", marginRight: "10px" }}
        >
          Select Category:
        </label>
        <select
          id="columnSelect"
          value={selectedColumn}
          onChange={handleDropdownChange}
          style={{
            padding: "6px 10px",
            borderRadius: "8px",
            border: "1px solid #00BFA6",
            outline: "none",
            backgroundColor: "#fff",
            fontWeight: "500",
            position: "absolute",
            left: "30px",
            top: "-42px",
            zIndex: 20,
          }}
        >
          <option value="State">State</option>
          <option value="Region">Region</option>
          <option value="LGA">LGA</option>
          <option value="Ward">Ward</option>
        </select>
      </div>

      {/* Chart */}
      <Plot
        data={[
          {
            type: "bar",
            x: chartData.labels,
            y: chartData.values,
            marker: {
              color: chartData.values.map(() => "#FF6347"), // tomato color for least
              line: { color: "rgba(58, 71, 80, 1.0)", width: 2 },
            },
            hoverinfo: "x+y",
            text: chartData.values.map((v) => `${v} PHCs`),
            textposition: "auto",
          },
        ]}
        layout={{
          width: 450,
          height: 300,
          xaxis: { title: selectedColumn, tickangle: -30 },
          yaxis: { title: "Number of PHCs" },
          title: `Bottom 10 ${selectedColumn}s with Least PHCs`,
          paper_bgcolor: "transparent",
          plot_bgcolor: "#fff",
        }}
        config={{ responsive: true, displayModeBar: false }}
      />
    </div>
  );
}

export default ButtomTenFacilities;
