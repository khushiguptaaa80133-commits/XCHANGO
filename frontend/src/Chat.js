import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import io from "socket.io-client";
import "./Chat.css";

const socket = io("http://localhost:5000"); // ✅ connect to backend

function Chat() {
  const { id } = useParams(); // chat room id (match user)
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("join_room", id);

    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, { text: data.message, sender: "them" }]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, [id]);

  const sendMessage = () => {
    if (message.trim() === "") return;
    const msgData = { room: id, message };
    socket.emit("send_message", msgData);
    setMessages((prev) => [...prev, { text: message, sender: "me" }]);
    setMessage("");
  };

  return (
    <div className="chat-container">
      <h2>💬 Chat Room</h2>
      <div className="chat-box">
        {messages.map((m, index) => (
          <div
            key={index}
            className={`chat-message ${m.sender === "me" ? "me" : "them"}`}
          >
            {m.text}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send 🚀</button>
      </div>
    </div>
  );
}

export default Chat;
