import React from "react";
import "./AdPage.css";
import { useNavigate } from "react-router-dom";
import adImage from "./assets/ad-loack.avif";
 // <-- use your correct path

const AdPage = () => {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate("/subscription"); // redirect to subscription page when closed
  };

  return (
    <div className="ad-container">
      <button className="close-btn" onClick={handleClose}>
        ✕
      </button>
      <div className="ad-content">
        <h2>🔥 Unlock Exclusive Features 🔐</h2>
        <p>Watch this quick ad to access SkillEx Premium tools!</p>
        <img src={adImage} alt="Advertisement" className="ad-image" />
      </div>
    </div>
  );
};

export default AdPage;
