import React, { useState } from "react";
import "./ChatWindow.css";
import { useNavigate } from "react-router-dom";

function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const navigate = useNavigate();

  const handleSend = () => {
    if (newMessage.trim() === "") return;
    setMessages([...messages, { text: newMessage, sender: "You" }]);
    setNewMessage("");
  };

  return (
    <div className="chat-window">
      <header className="chat-header">
        <h3>💬 Chat with your Skill Partner</h3>
        <button className="close-chat" onClick={() => navigate("/chat")}>✕</button>
      </header>

      <div className="chat-body">
        {messages.length === 0 ? (
          <p className="empty-text">Start the conversation 👋</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`chat-message ${msg.sender === "You" ? "sent" : "received"}`}
            >
              <span>{msg.text}</span>
            </div>
          ))
        )}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default ChatWindow;
