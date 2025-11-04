import React from "react";
import "./VideoCall.css";
import { useNavigate } from "react-router-dom";

function VideoCall() {
  const navigate = useNavigate();

  return (
    <div className="video-call-container">
      <h2>📹 Video Call Window</h2>
      <div className="video-frame">
        <p>Camera Stream Placeholder 🎥</p>
      </div>
      <button className="end-call-btn" onClick={() => navigate("/chat")}>
        End Call
      </button>
    </div>
  );
}

export default VideoCall;
