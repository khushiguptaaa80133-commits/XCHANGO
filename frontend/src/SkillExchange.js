import React, { useState } from "react";
import "./SkillExchange.css";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2"; // ✅ for alerts

function SkillExchange() {
  const [canTeach, setCanTeach] = useState("");
  const [wantToLearn, setWantToLearn] = useState("");
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const userId = "6909ae6ea63ba00a2cf2e2b0"; // ✅ correct userId

  const navigate = useNavigate();

  const handleFindMatches = async () => {
    setLoading(true);
    try {
      console.log("➡️ Sending request to backend...");
      const res = await fetch("http://localhost:5000/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });

      console.log("⬅️ Response status:", res.status);
      const text = await res.text();
      console.log("⬅️ Raw response:", text);

      if (!res.ok) throw new Error("Failed to fetch matches");

      const data = JSON.parse(text);
      setMatches(data);

      // ✅ SweetAlert success/info popup
      if (data.length > 0) {
        Swal.fire({
          title: "🎯 Matches Found!",
          text: `You have ${data.length} perfect match${
            data.length > 1 ? "es" : ""
          }!`,
          icon: "success",
          confirmButtonColor: "#5e17eb",
        });
      } else {
        Swal.fire({
          title: "😕 No Matches Found",
          text: "Try adjusting your skills or interests!",
          icon: "info",
          confirmButtonColor: "#5e17eb",
        });
      }
    } catch (err) {
      console.error("Error fetching matches:", err);
      Swal.fire({
        title: "❌ Unable to Fetch Matches",
        text: "Check your backend connection and try again.",
        icon: "error",
        confirmButtonColor: "#d33",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="skill-exchange-container">
      <header className="skill-header">
        <h1>Find Your Perfect Skill Match 🔍</h1>
        <p>Exchange your skills and learn something new every day!</p>
      </header>

      <div className="skill-inputs">
        <input
          type="text"
          placeholder="Skills you can teach (comma-separated)"
          value={canTeach}
          onChange={(e) => setCanTeach(e.target.value)}
        />
        <input
          type="text"
          placeholder="Skills you want to learn (comma-separated)"
          value={wantToLearn}
          onChange={(e) => setWantToLearn(e.target.value)}
        />
        <button className="find-btn" onClick={handleFindMatches}>
          {loading ? "Finding..." : "Find Matches"}
        </button>
      </div>

      <div className="matches-section">
        {matches.length > 0 ? (
          <div className="matches-grid">
            {matches.map((match) => (
              <div key={match._id} className="match-card">
                <h3>{match.name}</h3>
                <p>
                  <strong>Can Teach:</strong> {match.canTeach.join(", ")}
                </p>
                <p>
                  <strong>Wants to Learn:</strong>{" "}
                  {match.wantToLearn.join(", ")}
                </p>
                <button
                  className="connect-btn"
                  onClick={() => navigate("/ad")}
                >
                  Connect
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-match-text">
            {loading
              ? ""
              : "No matches found yet. Try adjusting your skill selections!"}
          </p>
        )}
      </div>
    </div>
  );
}

export default SkillExchange;
