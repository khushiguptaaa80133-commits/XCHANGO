import React from "react";
import "./ChatOptions.css";
import { useNavigate } from "react-router-dom";

function ChatOptions() {
  const navigate = useNavigate();

  const handleBackgroundClick = (e) => {
    // only redirect if user didn’t click a button
    if (!e.target.closest("button")) {
      navigate("/feedback");
    }
  };

  return (
    <div className="chat-options-container" onClick={handleBackgroundClick}>
      <h2>💬 Choose How You Want to Connect</h2>
      <div className="chat-buttons">
        <button
          className="chat-btn"
          onClick={() => navigate("/chatwindow")}
        >
          Start Chat
        </button>

        <button
          className="video-btn"
          onClick={() => navigate("/videocall")}
        >
          Start Video Call
        </button>

        <button
          className="schedule-btn"
          onClick={() => navigate("/schedule")}
        >
          Schedule Learning
        </button>
      </div>
    </div>
  );
}

export default ChatOptions;
