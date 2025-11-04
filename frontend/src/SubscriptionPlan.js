import React from "react";
import { useNavigate } from "react-router-dom";
import "./SubscriptionPlan.css";

function SubscriptionPlan() {
  const navigate = useNavigate();

  return (
    <div className="subscription-container">
      <h2>Choose Your Plan 💎</h2>
      <div className="plans">
        <div className="plan-card">
          <h3>Basic</h3>
          <p>Free forever</p>
        </div>
        <div className="plan-card">
          <h3>Pro</h3>
          <p>₹299 / month</p>
        </div>
        <div className="plan-card">
          <h3>Elite</h3>
          <p>₹599 / month</p>
        </div>
      </div>
      <button className="skip-btn" onClick={() => navigate("/chat")}>
        Skip for now →
      </button>
    </div>
  );
}

export default SubscriptionPlan;
