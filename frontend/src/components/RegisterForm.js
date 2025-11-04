import React, { useState } from "react";
import axios from "axios";

export default function RegisterForm() {
  const [form, setForm] = useState({
    username: "",
    teachSkill: "",
    learnSkill: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/users/register", form);
      setMessage("✅ Registered successfully!");
      setForm({ username: "", teachSkill: "", learnSkill: "" });
    } catch (err) {
      setMessage("❌ Error registering user");
    }
  };

  return (
    <div className="p-4 border rounded-2xl max-w-md mx-auto mt-10 shadow">
      <h2 className="text-2xl font-semibold mb-3 text-center">Register Skill</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="username"
          placeholder="Your name"
          value={form.username}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="teachSkill"
          placeholder="Skill you can teach"
          value={form.teachSkill}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="learnSkill"
          placeholder="Skill you want to learn"
          value={form.learnSkill}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-600"
        >
          Register
        </button>
      </form>
      {message && <p className="text-center mt-3">{message}</p>}
    </div>
  );
}
