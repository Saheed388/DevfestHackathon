import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";
import ChatModal from "./ChatModel"; // make sure path is correct

// 🧩 Replaced Font Awesome icons with MUI icons
import BarChartIcon from "@mui/icons-material/BarChart";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

function LandingPage() {
  const navigate = useNavigate();
  const [showChatModal, setShowChatModal] = useState(false);

  const handleOpenChat = () => setShowChatModal(true);
  const handleCloseChat = () => setShowChatModal(false);

  return (
    <div className="landing-page">
      <div className="container">
        <div className="minicontainer">
          <h1>Empowering African Primary Healthcare Through Data, Intelligence, and Innovation</h1>
          <p>
            Empowering primary health care with AI-driven insights,
            predictive dashboards, and intelligent decision-support tools
            that help policymakers identify where to build PHCs,
            allocate resources effectively, and enhance access to healthcare across Africa.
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
            <span>Chat on WhatsApp</span>
          </div>
        </div>

        {/* Render Chat Modal */}
        {showChatModal && <ChatModal onClose={handleCloseChat} />}
      </div>
    </div>
  );
}

export default LandingPage;
