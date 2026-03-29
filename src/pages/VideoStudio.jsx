import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function VideoStudio() {
  const { news, getVideo } = useApp();
  const [selected, setSelected] = useState(null);
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [currentPoint, setCurrentPoint] = useState(0);

  const generate = async (article) => {
    setSelected(article);
    setVideoData(null);
    setLoading(true);
    setCurrentPoint(0);
    const data = await getVideo(article.id);
    setVideoData(data);
    setLoading(false);
  };

  const speak = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.rate = 0.85;
      utt.pitch = 1;
      utt.onend = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utt);
    }
  };

  const stop = () => { window.speechSynthesis.cancel(); setSpeaking(false); };

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="mb-6">
        <h1 className="text-white font-bold text-xl mb-1">🎥 AI News Video Studio</h1>
        <p className="text-gray-400 text-sm">Transform any article into an AI-generated video briefing with narration, visuals, and key insights.</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Article Picker */}
        <div className="col-span-1">
          <div className="text-gray-500 text-xs uppercase tracking-wider mb-3">Select Article</div>
          <div className="space-y-2">
            {news.map((article) => (
              <button
                key={article.id}
                onClick={() => generate(article)}
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  selected?.id === article.id
                    ? "border-red-500 bg-red-900/20"
                    : "border-gray-700 bg-gray-900 hover:border-gray-600"
                }`}
              >
                <div className="text-xs text-gray-500 mb-1">{article.sector}</div>
                <p className="text-white text-xs font-medium leading-snug line-clamp-2">{article.title}</p>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-red-400 text-xs">▶ Generate Video</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Video Player */}
        <div className="col-span-2">
          {!selected && (
            <div className="card text-center py-20">
              <div className="text-5xl mb-4">🎬</div>
              <h3 className="text-white font-semibold mb-2">Select an Article</h3>
              <p className="text-gray-400 text-sm">AI will generate a complete video script with narration</p>
            </div>
          )}

          {loading && (
            <div className="card text-center py-20">
              <div className="text-5xl mb-4 animate-pulse">🎬</div>
              <p className="text-white font-semibold mb-2">Generating AI Video...</p>
              <div className="space-y-2 text-gray-400 text-sm">
                <p>📝 Writing script...</p>
                <p>🎨 Creating visual points...</p>
                <p>🔊 Preparing narration...</p>
              </div>
            </div>
          )}

          {videoData && !loading && (
            <div className="space-y-4">
              {/* Video Screen */}
              <div className="bg-gray-950 border border-gray-800 rounded-xl overflow-hidden">
                {/* Screen */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 min-h-48 flex flex-col items-center justify-center relative">
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-center">
                    <div className="text-et-red font-black text-lg mb-2">ET AI NEWS</div>
                    <h2 className="text-white font-bold text-xl mb-3 max-w-lg text-center">{videoData.title}</h2>
                    {videoData.visualPoints?.[currentPoint] && (
                      <div className="bg-red-600/20 border border-red-600/40 rounded-lg px-6 py-3 max-w-md">
                        <p className="text-white text-sm">{videoData.visualPoints[currentPoint]}</p>
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-3 right-3 text-gray-600 text-xs">{videoData.duration}</div>
                </div>

                {/* Controls */}
                <div className="p-4 border-t border-gray-800">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => speaking ? stop() : speak(videoData.script)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          speaking ? "bg-red-600 text-white" : "bg-emerald-600 hover:bg-emerald-700 text-white"
                        }`}
                      >
                        {speaking ? "⏹ Stop" : "▶ Play Narration"}
                      </button>
                      <button
                        onClick={() => speak(videoData.visualPoints?.[currentPoint] || "")}
                        className="btn-secondary text-xs"
                      >
                        🔊 Read Point
                      </button>
                    </div>
                    <div className="flex gap-1">
                      {videoData.visualPoints?.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setCurrentPoint(i)}
                          className={`w-2 h-2 rounded-full transition-all ${i === currentPoint ? "bg-red-500" : "bg-gray-600"}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Point Navigation */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentPoint((p) => Math.max(0, p - 1))}
                      disabled={currentPoint === 0}
                      className="btn-secondary text-xs disabled:opacity-40"
                    >
                      ← Prev
                    </button>
                    <button
                      onClick={() => setCurrentPoint((p) => Math.min((videoData.visualPoints?.length || 1) - 1, p + 1))}
                      disabled={currentPoint >= (videoData.visualPoints?.length || 1) - 1}
                      className="btn-secondary text-xs disabled:opacity-40"
                    >
                      Next →
                    </button>
                    <span className="text-gray-500 text-xs self-center ml-2">
                      {currentPoint + 1} / {videoData.visualPoints?.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Script */}
              <div className="card">
                <h4 className="text-gray-400 text-xs uppercase tracking-wider mb-3">📝 Full Script</h4>
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">{videoData.script}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
