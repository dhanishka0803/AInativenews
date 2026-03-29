import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function StoryTracker() {
  const { news, setSelectedArticle, setActiveView } = useApp();
  const [selected, setSelected] = useState(null);

  const handleSelect = (article) => {
    setSelected(article);
  };

  const openArticle = () => {
    if (selected) {
      setSelectedArticle(selected);
      setActiveView("article");
    }
  };

  const sentimentColor = (s) =>
    s === "positive" ? "text-emerald-400" : s === "negative" ? "text-red-400" : "text-yellow-400";

  const sentimentBg = (s) =>
    s === "positive" ? "bg-emerald-500" : s === "negative" ? "bg-red-500" : "bg-yellow-500";

  const sentimentWidth = (s) =>
    s === "positive" ? "75%" : s === "negative" ? "30%" : "50%";

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="mb-6">
        <h1 className="text-white font-bold text-xl mb-1">📊 Story Arc Tracker</h1>
        <p className="text-gray-400 text-sm">Track how major stories evolve over time — timelines, key players, sentiment shifts, and what to watch next.</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Story List */}
        <div className="col-span-1 space-y-2">
          <div className="text-gray-500 text-xs uppercase tracking-wider mb-3">Major Stories</div>
          {news.map((article) => (
            <button
              key={article.id}
              onClick={() => handleSelect(article)}
              className={`w-full text-left p-3 rounded-xl border transition-all ${
                selected?.id === article.id
                  ? "border-red-500 bg-red-900/20"
                  : "border-gray-700 bg-gray-900 hover:border-gray-600"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-500">{article.sector}</span>
                <span className={`text-xs font-medium ${sentimentColor(article.sentiment)}`}>
                  {article.sentiment}
                </span>
              </div>
              <p className="text-white text-xs font-medium leading-snug line-clamp-2">{article.title}</p>
            </button>
          ))}
        </div>

        {/* Story Detail */}
        <div className="col-span-2">
          {!selected ? (
            <div className="card text-center py-20">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-white font-semibold mb-2">Select a Story</h3>
              <p className="text-gray-400 text-sm">Choose a story from the left to see its full arc</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Header */}
              <div className="card">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h2 className="text-white font-bold text-lg mb-1">{selected.title}</h2>
                    <p className="text-gray-400 text-sm">{selected.summary}</p>
                  </div>
                  <button onClick={openArticle} className="btn-primary ml-4 shrink-0 text-xs">
                    Full Analysis →
                  </button>
                </div>

                {/* Sentiment Bar */}
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-400 text-xs">Market Sentiment</span>
                    <span className={`text-xs font-semibold capitalize ${sentimentColor(selected.sentiment)}`}>
                      {selected.sentiment === "positive" ? "Bullish" : selected.sentiment === "negative" ? "Bearish" : "Neutral"}
                    </span>
                  </div>
                  <div className="bg-gray-800 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${sentimentBg(selected.sentiment)}`}
                      style={{ width: sentimentWidth(selected.sentiment) }}
                    />
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="card">
                <h3 className="text-white font-semibold text-sm mb-4">📅 Story Timeline</h3>
                <div className="relative">
                  {selected.timeline?.map((t, i) => (
                    <div key={i} className="flex gap-4 mb-4 last:mb-0">
                      <div className="flex flex-col items-center">
                        <div className={`w-3 h-3 rounded-full mt-1 ${i === selected.timeline.length - 1 ? "bg-red-500" : "bg-gray-600"}`}></div>
                        {i < selected.timeline.length - 1 && <div className="w-0.5 flex-1 bg-gray-700 mt-1 min-h-6"></div>}
                      </div>
                      <div className="pb-2">
                        <div className={`text-xs font-semibold mb-0.5 ${i === selected.timeline.length - 1 ? "text-red-400" : "text-gray-500"}`}>
                          {t.date}
                        </div>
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
                  {selected.keyPlayers?.map((p) => (
                    <span key={p} className="bg-gray-800 border border-gray-700 text-gray-300 text-xs px-3 py-1.5 rounded-full hover:border-gray-500 transition-all">
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contrarian + Watch Next */}
              <div className="grid grid-cols-2 gap-4">
                {selected.aiInsights?.contrarian && (
                  <div className="bg-orange-900/20 border border-orange-800/40 rounded-xl p-4">
                    <div className="text-orange-400 font-medium text-xs mb-2">⚡ Contrarian View</div>
                    <p className="text-gray-300 text-xs leading-relaxed">{selected.aiInsights.contrarian}</p>
                  </div>
                )}
                {selected.aiInsights?.whatToWatchNext && (
                  <div className="bg-emerald-900/20 border border-emerald-800/40 rounded-xl p-4">
                    <div className="text-emerald-400 font-medium text-xs mb-2">🔭 What to Watch Next</div>
                    <p className="text-gray-300 text-xs leading-relaxed">{selected.aiInsights.whatToWatchNext}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
