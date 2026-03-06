
import React, { useState } from "react";
import "./App.css";

function App() {
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (inputMessage.trim() === "") return;

    setMessages([...messages, inputMessage]);
    setInputMessage("");
  };

  return (
    <div className="app">
      <div className="chat-card">
        <h2 className="title">Mini Chat Application</h2>

        <div className="input-section">
          <input
            type="text"
            placeholder="Type your message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
          />

          <button onClick={sendMessage}>Send Message</button>
        </div>

        <div className="messages">
          {messages.map((msg, index) => (
            <div key={index} className="message">
              {msg}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;