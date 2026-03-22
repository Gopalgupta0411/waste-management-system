import React, { useState } from "react";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";

export default function Chatbot() {
  const [msgs, setMsgs] = useState([
    { from: "bot", text: "Hello 👋! I’m your WasteSys Assistant. How can I help you today?" },
  ]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Send message to backend
  async function send() {
    if (!text.trim()) return;

    const userMsg = { from: "user", text };
    setMsgs((m) => [...m, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5002/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      setMsgs((m) => [...m, { from: "bot", text: data.reply }]);
    } catch (err) {
      setMsgs((m) => [
        ...m,
        { from: "bot", text: "⚠️ Server not responding. Please try again later." },
      ]);
    } finally {
      setLoading(false);
      setText("");
    }
  }

  return (
    <div className="p-6 min-h-screen bg-gradient-to-b from-green-50 to-white relative flex flex-col items-center">
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 px-4 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition duration-300"
      >
        ← Back
      </button>

      <h2 className="text-3xl font-bold text-green-700 mb-6 mt-10 text-center">
        Chatbot & Feedback 🤖
      </h2>

      <Card>
        <div className="h-80 overflow-y-auto p-3 space-y-3 border rounded-lg bg-white/70 mb-4 shadow-inner">
          {msgs.map((m, i) => (
            <div
              key={i}
              className={`flex ${
                m.from === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-2xl text-sm max-w-[80%] shadow ${
                  m.from === "user"
                    ? "bg-green-500 text-white rounded-br-none"
                    : "bg-gray-100 text-gray-800 rounded-bl-none"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="text-gray-500 italic text-center text-sm">Typing...</div>
          )}
        </div>

        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => e.key === "Enter" && send()}
            className="flex-1 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={send}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold hover:scale-105 transition"
          >
            Send
          </button>
        </div>
      </Card>
    </div>
  );
}
