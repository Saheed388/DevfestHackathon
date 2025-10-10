import React, { useState, useEffect } from "react";
import Papa from "papaparse";
import "./DashboardCard.css"

function DashboardCard() {
  const [rawData, setRawData] = useState([]);
  const [region, setRegion] = useState("All");
  const [state, setState] = useState("All");
  const [lga, setLga] = useState("All");

  // ✅ Load CSV using PapaParse
  useEffect(() => {
    Papa.parse("/phc_data.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        setRawData(result.data);
      },
    });
  }, []);

  // ✅ Dynamic filtering
  const filteredData = rawData.filter((row) => {
    return (
      (region === "All" || row.Region === region) &&
      (state === "All" || row.State === state) &&
      (lga === "All" || row.LGA === lga)
    );
  });

  // ✅ Calculations
  const totalPHC = filteredData.filter(
    (f) => f["Facility Level"] === "Primary"
  ).length;

  const totalDoctors = filteredData.reduce(
    (sum, r) => sum + (parseInt(r["Number of Doctors"]) || 0),
    0
  );

  const totalProfessionals = filteredData.reduce(
    (sum, r) =>
      sum +
      (parseInt(r["Number of Doctors"]) || 0) +
      (parseInt(r["Number of Nurses"]) || 0) +
      (parseInt(r["Number of Pharmacists"]) || 0) +
      (parseInt(r["Number of Community Health Extension Workers"]) || 0),
    0
  );

  // ✅ Extract dynamic options
  const uniqueRegions = ["Region", ...new Set(rawData.map((r) => r.Region))];
  const uniqueStates = [
    "State",
    ...new Set(rawData.filter((r) => region === "All" || r.Region === region).map((r) => r.State)),
  ];
  const uniqueLgas = [
    "LGA",
    ...new Set(rawData.filter((r) => state === "All" || r.State === state).map((r) => r.LGA)),
  ];

  return (
    <div className="dashboard" style={{ padding: "20px", color: "#fff", }}>
      {/* Filters */}
      <div className="filters">
        <select value={region} onChange={(e) => setRegion(e.target.value)}>
          {uniqueRegions.map((r, i) => (
            <option key={i}>{r}</option>
          ))}
        </select>

        <select value={state} onChange={(e) => setState(e.target.value)}>
          {uniqueStates.map((s, i) => (
            <option key={i}>{s}</option>
          ))}
        </select>

        <select value={lga} onChange={(e) => setLga(e.target.value)}>
          {uniqueLgas.map((l, i) => (
            <option key={i}>{l}</option>
          ))}
        </select>
      </div>

      {/* Cards */}
      <div className="cards" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <Card title="Total PHC Facilities" value={totalPHC} />
        <Card title="Total Professionals" value={totalProfessionals} />
        <Card title="Total Doctors" value={totalDoctors} />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div
      className="card"
      
    >
      <h3 style={{ fontSize: "1rem", marginBottom: "2px" }}>{title}</h3>
      <p style={{ fontSize: "1.4rem", fontWeight: "bold" }}>
        {isNaN(value) ? 0 : value.toLocaleString()}
      </p>
    </div>
  );
}

export default DashboardCard;
