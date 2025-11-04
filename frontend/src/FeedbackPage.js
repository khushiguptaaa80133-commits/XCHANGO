import React, { useState } from "react";
import "./FeedbackPage.css";
import { useNavigate } from "react-router-dom";

function FeedbackPage() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/thankyou");
  };

  return (
    <div className="feedback-container">
      <h2 style={{ color: "#222" }}>✨ Done Learning?</h2>
      <p style={{ color: "#222" }}>Rate your skill partner and share your experience!</p>

      <div className="rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => setRating(star)}
            className={star <= rating ? "star selected" : "star"}
          >
            ★
          </span>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Write your feedback here..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          required
        />
        <button type="submit" className="submit-btn">
          Submit Feedback
        </button>
      </form>
    </div>
  );
}

export default FeedbackPage;
