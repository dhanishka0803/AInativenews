import { useState } from "react";
import { useApp } from "../context/AppContext";

const TOPICS = [
  { id: "economy", label: "Economy & Policy", icon: "🏛️", ids: ["1", "4", "8"] },
  { id: "markets", label: "Markets & Investing", icon: "📈", ids: ["3", "6"] },
  { id: "startups", label: "Startup Ecosystem", icon: "🚀", ids: ["2", "7"] },
  { id: "technology", label: "Technology & AI", icon: "🤖", ids: ["7", "5"] },
  { id: "all", label: "Full Market Briefing", icon: "🌐", ids: ["1", "2", "3", "4", "5"] },
];

export default function Navigator() {
  const { getBriefing, news } = useApp();
  const [selected, setSelected] = useState(null);
  const [briefing, setBriefing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [chatQ, setChatQ] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const handleTopic = async (topic) => {
    setSelected(topic);
    setBriefing(null);
    setLoading(true);
    const data = await getBriefing(topic.ids, topic.label);
    setBriefing(data);
    setLoading(false);
  };

  const handleChat = () => {
    if (!chatQ.trim() || !briefing) return;
    const q = chatQ.trim();
    setChatQ("");
    const answers = {
      default: `Based on the ${selected?.label} briefing: ${briefing.whyItMatters}`,
      invest: `Investment perspective: ${briefing.marketImplications}`,
      impact: `Key impacts: ${briefing.keyInsights?.[0]}. ${briefing.keyInsights?.[1]}`,
    };
    const key = q.toLowerCase().includes("invest") ? "invest" : q.toLowerCase().includes("impact") ? "impact" : "default";
    setChatHistory((h) => [...h, { q, a: answers[key] }]);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="mb-6">
        <h1 className="text-white font-bold text-xl mb-1">🧭 News Navigator</h1>
        <p className="text-gray-400 text-sm">Select a topic to get an AI-powered briefing combining multiple articles into one intelligence report.</p>
      </div>

      {/* Topic Selection */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {TOPICS.map((t) => (
          <button
            key={t.id}
            onClick={() => handleTopic(t)}
            className={`p-4 rounded-xl border text-center transition-all ${
              selected?.id === t.id
                ? "border-red-500 bg-red-900/20 text-white"
                : "border-gray-700 bg-gray-900 text-gray-400 hover:border-gray-600 hover:text-white"
            }`}
          >
            <div className="text-2xl mb-2">{t.icon}</div>
            <div className="text-xs font-medium">{t.label}</div>
          </button>
        ))}
      </div>

      {loading && (
        <div className="card text-center py-12">
          <div className="text-4xl mb-3 animate-pulse">🧠</div>
          <p className="text-gray-400">AI is synthesizing multiple articles into your briefing...</p>
        </div>
      )}

      {briefing && !loading && (
        <div className="space-y-4">
          {/* Executive Summary */}
          <div className="bg-gradient-to-r from-red-900/20 to-gray-900 border border-red-800/40 rounded-xl p-5">
            <div className="text-red-400 text-xs font-medium uppercase tracking-wider mb-2">Executive Summary</div>
            <p className="text-white text-sm leading-relaxed">{briefing.executiveSummary}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Key Insights */}
            <div className="card">
              <h3 className="text-white font-semibold text-sm mb-3">💡 Key Insights</h3>
              <ul className="space-y-2">
                {briefing.keyInsights?.map((insight, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-300 text-xs">
                    <span className="text-yellow-400 mt-0.5 shrink-0">▸</span> {insight}
                  </li>
                ))}
              </ul>
            </div>

            {/* Why It Matters */}
            <div className="bg-blue-900/20 border border-blue-800/40 rounded-xl p-4">
              <h3 className="text-blue-400 font-semibold text-sm mb-3">🎯 Why This Matters</h3>
              <p className="text-gray-300 text-xs leading-relaxed">{briefing.whyItMatters}</p>
            </div>
          </div>

          {/* Sector Impact */}
          <div className="card">
            <h3 className="text-white font-semibold text-sm mb-3">🏭 Sector-wise Impact</h3>
            <div className="space-y-3">
              {briefing.sectorImpact?.map((s, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-gray-800/50 rounded-lg">
                  <span className={`tag shrink-0 ${s.impact === "positive" ? "impact-positive" : s.impact === "negative" ? "impact-negative" : "impact-neutral"}`}>
                    {s.sector}
                  </span>
                  <p className="text-gray-300 text-xs">{s.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Market Implications */}
          <div className="bg-emerald-900/20 border border-emerald-800/40 rounded-xl p-4">
            <h3 className="text-emerald-400 font-semibold text-sm mb-2">📊 Market Implications</h3>
            <p className="text-gray-300 text-sm">{briefing.marketImplications}</p>
          </div>

          {/* Follow-up Questions */}
          <div className="card">
            <h3 className="text-white font-semibold text-sm mb-3">❓ Follow-up Questions</h3>
            <div className="grid grid-cols-2 gap-2">
              {briefing.followUpQuestions?.map((q, i) => (
                <button
                  key={i}
                  onClick={() => setChatQ(q)}
                  className="text-left text-xs text-gray-300 bg-gray-800/60 hover:bg-gray-700/60 px-3 py-2.5 rounded-lg border border-gray-700/50 transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Chat */}
          <div className="card">
            <h3 className="text-white font-semibold text-sm mb-3">💬 Ask About This Briefing</h3>
            {chatHistory.map((c, i) => (
              <div key={i} className="mb-3 space-y-2">
                <div className="text-right"><span className="bg-red-600 text-white text-xs px-3 py-1.5 rounded-xl">{c.q}</span></div>
                <div className="bg-gray-800 border border-gray-700 rounded-xl p-3 text-gray-300 text-xs">{c.a}</div>
              </div>
            ))}
            <div className="flex gap-2">
              <input
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-red-500"
                placeholder="Ask a follow-up question..."
                value={chatQ}
                onChange={(e) => setChatQ(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleChat()}
              />
              <button onClick={handleChat} className="btn-primary px-4">Ask</button>
            </div>
          </div>
        </div>
      )}

      {!selected && !loading && (
        <div className="card text-center py-16">
          <div className="text-5xl mb-4">🧭</div>
          <h3 className="text-white font-semibold mb-2">Select a Topic Above</h3>
          <p className="text-gray-400 text-sm">AI will combine multiple articles into one comprehensive briefing</p>
        </div>
      )}
    </div>
  );
}
