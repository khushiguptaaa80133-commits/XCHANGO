import React, { useState } from "react";
import "./ScheduleMeeting.css";
import Swal from "sweetalert2";

function ScheduleMeeting() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSchedule = (e) => {
    e.preventDefault();
    if (!date || !time) {
      Swal.fire("⚠️ Missing Info", "Please select date and time!", "warning");
      return;
    }

    Swal.fire({
      title: "✅ Meeting Scheduled!",
      text: `Your learning session is scheduled for ${date} at ${time}.`,
      icon: "success",
    });
  };

  return (
    <div className="schedule-container">
      <h2>📅 Schedule Your Learning Session</h2>
      <form className="schedule-form" onSubmit={handleSchedule}>
        <label>Select Date:</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

        <label>Select Time:</label>
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />

        <button type="submit" className="schedule-btn">Schedule Meeting</button>
      </form>
    </div>
  );
}

export default ScheduleMeeting;
