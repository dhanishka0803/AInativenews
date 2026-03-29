import { useState } from "react";
import { useApp } from "../context/AppContext";

const USER_TYPES = [
  { id: "investor", label: "Investor", icon: "📈", desc: "Market news, portfolio insights, stock analysis" },
  { id: "founder", label: "Startup Founder", icon: "🚀", desc: "Funding news, competitor updates, ecosystem trends" },
  { id: "student", label: "Student", icon: "🎓", desc: "Simplified explainers, economy basics, career insights" },
  { id: "professional", label: "Professional", icon: "💼", desc: "Industry news, policy updates, business strategy" },
];

const INTERESTS = ["Stocks & Markets", "Startups & VC", "Economy & Policy", "Technology & AI", "Real Estate", "Banking & Finance", "Auto & EV", "Infrastructure"];

export default function Onboarding() {
  const { login } = useApp();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState("");
  const [selected, setSelected] = useState([]);
  const [name, setName] = useState("");

  const toggleInterest = (i) =>
    setSelected((s) => s.includes(i) ? s.filter((x) => x !== i) : [...s, i]);

  const handleFinish = () => {
    if (!userType) return;
    login({ name: name || "User", userType, interests: selected });
  };

  return (
    <div className="min-h-screen bg-et-dark flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-et-red font-black text-3xl tracking-tight">ET</span>
            <span className="text-white font-bold text-xl">Native News</span>
            <span className="tag bg-red-900/40 text-red-400 ml-2">AI-Powered</span>
          </div>
          <p className="text-gray-400 text-sm">India's first AI-native business intelligence platform</p>
        </div>

        {step === 1 && (
          <div className="card">
            <h2 className="text-xl font-bold text-white mb-2">Who are you?</h2>
            <p className="text-gray-400 text-sm mb-6">We'll personalize your entire experience based on your profile.</p>
            <div className="mb-6">
              <label className="text-gray-400 text-xs uppercase tracking-wider mb-2 block">Your Name (optional)</label>
              <input
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-red-500"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {USER_TYPES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setUserType(t.id)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    userType === t.id
                      ? "border-red-500 bg-red-900/20"
                      : "border-gray-700 bg-gray-800/50 hover:border-gray-600"
                  }`}
                >
                  <div className="text-2xl mb-2">{t.icon}</div>
                  <div className="text-white font-semibold text-sm">{t.label}</div>
                  <div className="text-gray-400 text-xs mt-1">{t.desc}</div>
                </button>
              ))}
            </div>
            <button
              onClick={() => userType && setStep(2)}
              disabled={!userType}
              className="btn-primary w-full mt-6 py-3 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continue →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="card">
            <h2 className="text-xl font-bold text-white mb-2">What interests you?</h2>
            <p className="text-gray-400 text-sm mb-6">Select topics to personalize your news feed. Pick at least one.</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {INTERESTS.map((i) => (
                <button
                  key={i}
                  onClick={() => toggleInterest(i)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                    selected.includes(i)
                      ? "bg-red-600 border-red-500 text-white"
                      : "bg-gray-800 border-gray-700 text-gray-300 hover:border-gray-500"
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="btn-secondary flex-1 py-3">← Back</button>
              <button onClick={handleFinish} className="btn-primary flex-1 py-3">
                Launch My ET →
              </button>
            </div>
          </div>
        )}

        <p className="text-center text-gray-600 text-xs mt-6">
          Powered by AI · Built for India's Business Leaders
        </p>
      </div>
    </div>
  );
}
