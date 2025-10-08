import React, { useState } from "react";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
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
        <div
          className="navbar-logo"
          onClick={() => (window.location.href = "/")}
        >
          <LocalHospitalIcon sx={{ fontSize: 30 }} />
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
          {isMobileMenuOpen ? (
            <CloseIcon sx={{ fontSize: 25 }} />
          ) : (
            <MenuIcon sx={{ fontSize: 25 }} />
          )}
        </div>
      </nav>

      {/* Group Members Modal rendered outside navbar */}
      {isGroupModalOpen && <GroupMembersModal onClose={closeGroupModal} />}
    </>
  );
}

export default Navbar;
