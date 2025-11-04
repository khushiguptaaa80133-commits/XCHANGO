import React, { useState } from "react";
import axios from "axios";

export default function MatchList() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/match");
      setMatches(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-2xl max-w-md mx-auto mt-10 shadow">
      <h2 className="text-2xl font-semibold mb-3 text-center">Find Match</h2>
      <button
        onClick={fetchMatches}
        className="bg-green-500 text-white px-4 py-2 rounded w-full hover:bg-green-600"
      >
        {loading ? "Loading..." : "Find Match"}
      </button>

      <div className="mt-4">
        {matches.map((user) => (
          <div key={user._id} className="border p-2 mb-3 rounded">
            <h3 className="font-semibold">{user.username}</h3>
            <p>Teaches: {user.teachSkill}</p>
            <p>Wants to learn: {user.learnSkill}</p>
            {user.matchedWith?.length > 0 && (
              <p className="text-sm text-green-600">
                Matched with: {user.matchedWith[0]?.username}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
