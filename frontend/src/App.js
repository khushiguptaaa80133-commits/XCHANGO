import React, { useState } from "react";
import "./App.css";
import SkillExchange from "./SkillExchange";
import AdPage from "./AdPage";
import SubscriptionPlan from "./SubscriptionPlan";
import ChatOptions from "./ChatOptions";
import ChatWindow from "./ChatWindow";
import VideoCall from "./VideoCall";
import ScheduleMeeting from "./ScheduleMeeting";
import FeedbackPage from "./FeedbackPage";
import ThankYouPage from "./ThankYouPage";
import { Routes, Route } from "react-router-dom"; // ⬅️ only Routes now

function App() {
  const [showModal, setShowModal] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleJoinClick = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(false);
    setRegistered(true);
  };

  if (registered) {
    return (
      // ✅ removed the <Router> here
      <Routes>
        <Route path="/" element={<SkillExchange />} />
        <Route path="/ad" element={<AdPage />} />
        <Route path="/subscription" element={<SubscriptionPlan />} />
        <Route path="/chat" element={<ChatOptions />} />
        <Route path="/chatwindow" element={<ChatWindow />} />
        <Route path="/videocall" element={<VideoCall />} />
        <Route path="/schedule" element={<ScheduleMeeting />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/thankyou" element={<ThankYouPage />} />

      </Routes>
    );
  }

  return (
    <div className="App">
      <header className="hero-section">
        <h1 className="title">XCHANGO</h1>
        <p className="subtitle">
          Connect • Learn • Exchange Skills — Anonymously
        </p>
        <button className="join-btn" onClick={handleJoinClick}>
          Join Now
        </button>
      </header>

      <footer className="footer">
        <p>© 2025 XCHANGO | Built by STRYVE 💡</p>
      </footer>

      {showModal && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Join XCHANGO</h2>
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email" required />
              <input type="text" placeholder="Your Skill" required />
              <input type="password" placeholder="Password" required />
              <button type="submit" className="submit-btn">
                Register
              </button>
            </form>
            <button className="close-btn" onClick={handleClose}>
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
