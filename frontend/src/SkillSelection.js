import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./App.css";

function SkillSelection() {
  const location = useLocation();
  const navigate = useNavigate();
  const userSkill = location.state?.userSkill || "your skill";

  const skills = [
    "Web Development",
    "Graphic Design",
    "Python",
    "Cooking",
    "Public Speaking",
    "Photography",
    "Digital Marketing",
  ];

  const handleSkillClick = (skill) => {
    alert(`You selected "${skill}" to learn in exchange for "${userSkill}"`);
    navigate("/");
  };

  return (
    <div className="selection-page">
      <h1>Select a Skill You Want to Learn</h1>
      <p>You offered: <strong>{userSkill}</strong></p>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card" onClick={() => handleSkillClick(skill)}>
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillSelection;
