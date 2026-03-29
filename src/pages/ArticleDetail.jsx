import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function ArticleDetail() {
  const { selectedArticle: article, setActiveView, getVideo, setActiveView: nav } = useApp();
  const [videoData, setVideoData] = useState(null);
  const [videoLoading, setVideoLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [activeTab, setActiveTab] = useState("insights");

  if (!article) return null;

  const { aiInsights: ai } = article;

  const handleVideo = async () => {
    setVideoLoading(true);
    const data = await getVideo(article.id);
    setVideoData(data);
    setVideoLoading(false);
  };

  const speak = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.rate = 0.9;
      utt.onend = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utt);
    }
  };

  const stopSpeak = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const TABS = ["insights", "impact", "video", "tracker"];

  return (
    <div className="flex-1 overflow-y-auto p-6">
      {/* Back */}
      <button
        onClick={() => setActiveView("dashboard")}
        className="text-gray-400 hover:text-white text-sm mb-4 flex items-center gap-2 transition-colors"
      >
        ← Back to Dashboard
      </button>

      {/* Article Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">{article.sector}</span>
          <span className={`tag ${article.impact === "positive" ? "impact-positive" : article.impact === "negative" ? "impact-negative" : "impact-neutral"}`}>
            {article.impact}
          </span>
          <span className="text-gray-500 text-xs">{article.date}</span>
        </div>
        <h1 className="text-white font-bold text-2xl mb-3 leading-tight">{article.title}</h1>
        <p className="text-gray-300 text-sm leading-relaxed mb-4">{article.body}</p>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button onClick={handleVideo} disabled={videoLoading} className="btn-primary flex items-center gap-2">
            🎥 {videoLoading ? "Generating..." : "Watch AI Video"}
          </button>
          <button
            onClick={() => speaking ? stopSpeak() : speak(ai?.whatDoesThisMean || article.summary)}
            className="btn-secondary flex items-center gap-2"
          >
            {speaking ? "⏹ Stop" : "🔊 Listen"}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 bg-gray-900 p-1 rounded-xl border border-gray-800 w-fit">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-lg text-xs font-medium capitalize transition-all ${
              activeTab === t ? "bg-red-600 text-white" : "text-gray-400 hover:text-white"
            }`}
          >
            {t === "insights" ? "🧠 AI Insights" : t === "impact" ? "📊 Impact" : t === "video" ? "🎥 Video" : "📅 Timeline"}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "insights" && ai && (
        <div className="space-y-4">
          {/* Core 4 Questions */}
          <div className="grid grid-cols-2 gap-4">
            <InsightCard icon="💡" color="yellow" title="What does this mean?" text={ai.whatDoesThisMean} />
            <InsightCard icon="👥" color="blue" title="Who is affected?" text={ai.whoIsAffected} />
            <InsightCard icon="🎯" color="purple" title="Should I care?" text={ai.shouldICare} />
            <InsightCard icon="🔭" color="emerald" title="What to watch next?" text={ai.whatToWatchNext} />
          </div>

          {/* Key Takeaways */}
          <div className="card">
            <h3 className="text-white font-semibold text-sm mb-3">📌 Key Takeaways</h3>
            <ul className="space-y-2">
              {ai.keyTakeaways?.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                  <span className="text-red-400 mt-0.5">▸</span> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Contrarian View */}
          {ai.contrarian && (
            <div className="bg-orange-900/20 border border-orange-800/50 rounded-xl p-4">
              <div className="text-orange-400 font-medium text-sm mb-2">⚡ Contrarian Perspective</div>
              <p className="text-gray-300 text-sm">{ai.contrarian}</p>
            </div>
          )}
        </div>
      )}

      {activeTab === "impact" && ai?.impactAnalysis && (
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(ai.impactAnalysis).map(([key, val]) => (
            <div key={key} className="card">
              <div className="text-gray-400 text-xs uppercase tracking-wider mb-2 capitalize">
                {key === "individuals" ? "👤 Individuals" : key === "businesses" ? "🏢 Businesses" : key === "economy" ? "🌐 Economy" : "📈 Market"}
              </div>
              <p className="text-gray-200 text-sm">{val}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === "video" && (
        <div>
          {!videoData ? (
            <div className="card text-center py-12">
              <div className="text-4xl mb-4">🎥</div>
              <p className="text-gray-400 mb-4">Generate an AI video briefing for this article</p>
              <button onClick={handleVideo} disabled={videoLoading} className="btn-primary">
                {videoLoading ? "Generating Script..." : "Generate AI Video"}
              </button>
            </div>
          ) : (
            <VideoPlayer data={videoData} onSpeak={speak} speaking={speaking} onStop={stopSpeak} />
          )}
        </div>
      )}

      {activeTab === "tracker" && (
        <div className="space-y-4">
          {/* Timeline */}
          <div className="card">
            <h3 className="text-white font-semibold text-sm mb-4">📅 Story Timeline</h3>
            <div className="space-y-3">
              {article.timeline?.map((t, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 mt-1"></div>
                    {i < article.timeline.length - 1 && <div className="w-0.5 h-8 bg-gray-700 mt-1"></div>}
                  </div>
                  <div className="pb-3">
                    <div className="text-red-400 text-xs font-medium">{t.date}</div>
                    <div className="text-gray-300 text-sm">{t.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Players */}
          <div className="card">
            <h3 className="text-white font-semibold text-sm mb-3">🎭 Key Players</h3>
            <div className="flex flex-wrap gap-2">
              {article.keyPlayers?.map((p) => (
                <span key={p} className="bg-gray-800 border border-gray-700 text-gray-300 text-xs px-3 py-1.5 rounded-full">
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Sentiment */}
          <div className="card">
            <h3 className="text-white font-semibold text-sm mb-3">📊 Sentiment Analysis</h3>
            <div className="flex items-center gap-4">
              <div className={`text-2xl font-bold ${article.sentiment === "positive" ? "text-emerald-400" : article.sentiment === "negative" ? "text-red-400" : "text-yellow-400"}`}>
                {article.sentiment === "positive" ? "Bullish" : article.sentiment === "negative" ? "Bearish" : "Neutral"}
              </div>
              <div className="flex-1 bg-gray-800 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${article.sentiment === "positive" ? "bg-emerald-500 w-3/4" : article.sentiment === "negative" ? "bg-red-500 w-1/3" : "bg-yellow-500 w-1/2"}`}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InsightCard({ icon, color, title, text }) {
  const colors = {
    yellow: "text-yellow-400 bg-yellow-900/20 border-yellow-800/50",
    blue: "text-blue-400 bg-blue-900/20 border-blue-800/50",
    purple: "text-purple-400 bg-purple-900/20 border-purple-800/50",
    emerald: "text-emerald-400 bg-emerald-900/20 border-emerald-800/50",
  };
  return (
    <div className={`rounded-xl p-4 border ${colors[color]}`}>
      <div className="font-semibold text-sm mb-2">{icon} {title}</div>
      <p className="text-gray-300 text-sm leading-relaxed">{text}</p>
    </div>
  );
}

function VideoPlayer({ data, onSpeak, speaking, onStop }) {
  return (
    <div className="space-y-4">
      <div className="bg-gray-950 border border-gray-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-bold text-lg">{data.title}</h3>
            <span className="text-gray-400 text-xs">Duration: {data.duration}</span>
          </div>
          <button
            onClick={() => speaking ? onStop() : onSpeak(data.script)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              speaking ? "bg-red-600 text-white" : "bg-emerald-600 text-white hover:bg-emerald-700"
            }`}
          >
            {speaking ? "⏹ Stop Narration" : "▶ Play Narration"}
          </button>
        </div>

        {/* Visual Points */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {data.visualPoints?.map((point, i) => (
            <div key={i} className="bg-gray-800 rounded-lg p-3 flex items-start gap-2">
              <span className="text-red-400 font-bold text-sm">{i + 1}</span>
              <span className="text-gray-300 text-xs">{point}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Script */}
      <div className="card">
        <h4 className="text-gray-400 text-xs uppercase tracking-wider mb-3">📝 AI Generated Script</h4>
        <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">{data.script}</p>
      </div>
    </div>
  );
}
