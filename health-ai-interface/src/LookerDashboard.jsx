import React from "react";

const LookerDashboard = () => {
  return (
    <div style={{ position: "relative", paddingTop: "56.25%", height: "100%", overflow: "hidden" }}>
      <iframe
        src="https://lookerstudio.google.com/embed/reporting/7929a696-e4c5-41f1-b503-d0590af5e930/page/Mm0aF"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          border: 0,
        }}
        allowFullScreen
        sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        title="Looker Dashboard"
      ></iframe>
    </div>
  );
};

export default LookerDashboard;
