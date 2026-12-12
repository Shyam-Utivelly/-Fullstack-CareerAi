import { useState } from "react";
import api from "../services/api";

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const currentMessage = message.trim();

    const conversation = messages.slice(-8);

    setMessages(prev => [
      ...prev,
      { role: "user", content: currentMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const { data } = await api.post("/ai/chat", {
        message: currentMessage,
        conversation
      });

      setMessages(prev => [
        ...prev,
        { role: "assistant", content: data.reply }
      ]);

    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: "Something went wrong. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feature-page">
      <h1>CareerMate AI Chat</h1>
      <p>Ask anything about your career.</p>

      <div className="chat-window">
        {messages.map((item, index) => (
          <div className={`chat-message ${item.role}`} key={index}>
            <strong>
              {item.role === "user" ? "You" : "CareerMate AI"}
            </strong>
            <p>{item.content}</p>
          </div>
        ))}

        {loading && <p>AI is thinking...</p>}
      </div>

      <form onSubmit={sendMessage}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about careers, jobs, skills..."
        />

        <button disabled={loading}>
          Send
        </button>
      </form>
    </div>
  );
}