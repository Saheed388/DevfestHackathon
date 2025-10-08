import React, { useState } from "react";
<<<<<<< HEAD
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
=======
// import { FaHospital, FaBars, FaTimes } from "react-icons/fa";
>>>>>>> 59e78c9841611db43e565f7ba3f36d4a62bcf257
import "./Navbar.css";

// Simple GroupMembersModal component
function GroupMembersModal({ onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Group Members</h2>
        <ul>
          <li>Jimoh Saheed Tunde</li>
          <li>Isah Abdul 2</li>
          <li>Shefiat Ololade Ajayi</li>
          <li>Ifeoluwa Adeniran</li>
        </ul>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const openGroupModal = () => setIsGroupModalOpen(true);
  const closeGroupModal = () => setIsGroupModalOpen(false);

  return (
    <>
      <nav className="navbar">
        {/* Logo */}
<<<<<<< HEAD
        <div
          className="navbar-logo"
          onClick={() => (window.location.href = "/")}
        >
          <LocalHospitalIcon sx={{ fontSize: 30 }} />
=======
        <div className="navbar-logo" onClick={() => window.location.href = "/"}>
          {/* <FaHospital size={30} /> */}
>>>>>>> 59e78c9841611db43e565f7ba3f36d4a62bcf257
        </div>

        {/* Title */}
        <div className="navbar-title">Datafest Datagrind PHC Solutions</div>

        {/* Desktop / Mobile Links */}
        <div className={`navbar-links ${isMobileMenuOpen ? "active" : ""}`}>
          <span
            className="navbar-link"
            onClick={() => {
              openGroupModal();
              setIsMobileMenuOpen(false); // close menu on mobile
            }}
          >
            Group Members
          </span>
        </div>

        {/* Hamburger */}
        <div className="mobile-menu-icon" onClick={toggleMobileMenu}>
<<<<<<< HEAD
          {isMobileMenuOpen ? (
            <CloseIcon sx={{ fontSize: 25 }} />
          ) : (
            <MenuIcon sx={{ fontSize: 25 }} />
          )}
=======
          {/* /* {isMobileMenuOpen ? <FaTimes size={25} /> : <FaBars size={25} />} */ */}
>>>>>>> 59e78c9841611db43e565f7ba3f36d4a62bcf257
        </div>
      </nav>

      {/* Group Members Modal rendered outside navbar */}
      {isGroupModalOpen && <GroupMembersModal onClose={closeGroupModal} />}
    </>
  );
}

export default Navbar;
