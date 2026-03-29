import { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function ChatPanel() {
  const { globalChat, selectedArticle, chat } = useApp();
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hi! I'm your ET AI assistant. Ask me anything about markets, economy, startups, or any business topic. I'm here to help you understand the news, not just read it.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const q = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", text: q }]);
    setLoading(true);
    try {
      let res;
      if (selectedArticle) {
        res = await chat(q, selectedArticle.id);
        setMessages((m) => [...m, { role: "ai", text: res.answer }]);
      } else {
        res = await globalChat(q);
        setMessages((m) => [...m, { role: "ai", text: res.answer }]);
      }
    } catch {
      setMessages((m) => [...m, { role: "ai", text: "Sorry, I couldn't process that. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const SUGGESTIONS = ["What's moving markets today?", "Explain RBI rate decision", "Best sectors to watch?", "Zepto IPO details"];

  return (
    <div className="w-72 min-h-screen bg-et-navy border-l border-et-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-et-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-white font-semibold text-sm">ET AI Assistant</span>
        </div>
        {selectedArticle && (
          <div className="mt-2 text-xs text-yellow-400 bg-yellow-900/20 px-2 py-1 rounded border border-yellow-800/50">
            📰 Context: {selectedArticle.title.slice(0, 40)}...
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[90%] rounded-xl px-3 py-2.5 text-xs leading-relaxed ${
                m.role === "user"
                  ? "bg-red-600 text-white rounded-br-sm"
                  : "bg-gray-800 text-gray-200 rounded-bl-sm border border-gray-700"
              }`}
            >
              {m.role === "ai" && <span className="text-yellow-400 font-medium block mb-1">🧠 ET AI</span>}
              <span className="whitespace-pre-line">{m.text}</span>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2.5 text-xs text-gray-400">
              <span className="animate-pulse">Analyzing...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="px-3 pb-2 space-y-1">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => setInput(s)}
              className="w-full text-left text-xs text-gray-400 bg-gray-800/60 hover:bg-gray-700/60 px-3 py-2 rounded-lg border border-gray-700/50 transition-all"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t border-et-border">
        <div className="flex gap-2">
          <input
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500 placeholder-gray-500"
            placeholder="Ask anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <button
            onClick={send}
            disabled={loading || !input.trim()}
            className="bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white px-3 py-2 rounded-lg text-xs transition-all"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
