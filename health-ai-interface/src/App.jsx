import React from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import Dashboard from "./Dashboard";
import Navbar from "./Navbar";

function App() {
  return (
    <>
      <Navbar /> {/* Always visible */}

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* <Route path="/group-members" element={<GroupMembers />} /> */}
      </Routes>
    </>
  );
}

export default App;
