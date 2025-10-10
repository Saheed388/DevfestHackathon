import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";
import ChatModal from "./ChatModel"; // ✅ ensure correct path

// 🧩 Icons
import BarChartIcon from "@mui/icons-material/BarChart";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

function LandingPage() {
  const navigate = useNavigate();
  const [showChatModal, setShowChatModal] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  const handleCloseChat = () => setShowChatModal(false);
  const handleOpenChat = () => setShowWarning(true);

  return (
    <div className="landing-page">
      <div className="landing-container">
        <div className="minicontainer">
          <h1>
            Empowering African Primary Healthcare Through Data, Intelligence, and Innovation
          </h1>
          <p>
            Driving smarter primary healthcare in Africa with AI insights and predictive tools
            that help plan PHC locations, allocate resources, and improve access for communities.
          </p>
        </div>

        <div className="icon-links">
          {/* Navigate to Dashboard */}
          <div className="icon-item" onClick={() => navigate("/dashboard")}>
            <BarChartIcon className="icon" />
            <span>Analytics</span>
          </div>

          {/* Open Chat Modal */}
          <div className="icon-item" onClick={handleOpenChat}>
            <SmartToyIcon className="icon" />
            <span>Chat with AI</span>
          </div>

          {/* WhatsApp */}
          <div
            className="icon-item"
            onClick={() =>
              window.open(
                "https://wa.me/14155238886?text=Hello%20I%20want%20to%20chat%20about%20PHC",
                "_blank"
              )
            }
          >
            <WhatsAppIcon className="icon whatsapp" />
            <span>Chat AI on WhatsApp</span>
          </div>
        </div>

        {/* ⚠️ Warning Modal - styled like ChatModal */}
        {showWarning && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h2>Server Sleeping 😴</h2>
              <p>
                You may likely get a timeout error because this project is hosted on a free Render
                server.
              </p>
              <p>
                Please try <b>3–4 times</b> to wake the server — once it’s awake, everything will
                work fine .
              </p>

              <div className="modal-buttons">
                <button
                  className="continue"
                  onClick={() => {
                    setShowWarning(false);
                    setShowChatModal(true);
                  }}
                >
                  Continue to Chat
                </button>
                <button className="cancel" onClick={() => setShowWarning(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 🧠 Chat Modal */}
        {showChatModal && <ChatModal onClose={handleCloseChat} />}
      </div>
    </div>
  );
}

export default LandingPage;
