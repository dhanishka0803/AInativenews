import { useApp } from "../context/AppContext";
import NewsCard from "../components/NewsCard";

const USER_GREETINGS = {
  investor: { title: "Your Market Intelligence Hub", subtitle: "Personalized for your portfolio and investment goals", icon: "📈" },
  founder: { title: "Startup Ecosystem Briefing", subtitle: "Funding news, competitor moves, and market opportunities", icon: "🚀" },
  student: { title: "Business News, Simplified", subtitle: "Complex news explained in plain language", icon: "🎓" },
  professional: { title: "Executive Intelligence Feed", subtitle: "Industry insights and strategic business news", icon: "💼" },
};

const STATS = {
  investor: [
    { label: "Sensex", value: "80,182", change: "+1.2%", up: true },
    { label: "Nifty 50", value: "24,320", change: "+0.9%", up: true },
    { label: "FII Flow", value: "₹15,234Cr", change: "Net Buy", up: true },
    { label: "USD/INR", value: "83.42", change: "-0.1%", up: false },
  ],
  founder: [
    { label: "Deals Today", value: "7", change: "+3 vs avg", up: true },
    { label: "Total Funding", value: "$892M", change: "This week", up: true },
    { label: "New Unicorns", value: "2", change: "This month", up: true },
    { label: "IPO Pipeline", value: "12", change: "FY26", up: true },
  ],
  student: [
    { label: "GDP Growth", value: "6.4%", change: "Q2 FY25", up: false },
    { label: "Inflation", value: "5.1%", change: "Dec 2024", up: false },
    { label: "Repo Rate", value: "6.5%", change: "Unchanged", up: true },
    { label: "Nifty", value: "24,320", change: "+0.9%", up: true },
  ],
  professional: [
    { label: "Budget Capex", value: "₹11L Cr", change: "+15% YoY", up: true },
    { label: "EV Sales", value: "1L Units", change: "FY25 YTD", up: true },
    { label: "AI Deals", value: "$2.1B", change: "India 2024", up: true },
    { label: "Exports", value: "$38.5B", change: "+5.2% YoY", up: true },
  ],
};

export default function Dashboard() {
  const { user, news, loading } = useApp();
  const greeting = USER_GREETINGS[user?.userType] || USER_GREETINGS.professional;
  const stats = STATS[user?.userType] || STATS.professional;

  const featured = news[0];
  const rest = news.slice(1);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl">{greeting.icon}</span>
          <div>
            <h1 className="text-white font-bold text-xl">{greeting.title}</h1>
            <p className="text-gray-400 text-sm">{greeting.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <div className="text-gray-400 text-xs mb-1">{s.label}</div>
            <div className="text-white font-bold text-lg">{s.value}</div>
            <div className={`text-xs font-medium ${s.up ? "text-emerald-400" : "text-red-400"}`}>
              {s.change}
            </div>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="text-gray-400 animate-pulse">Loading your personalized feed...</div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {/* Featured */}
          {featured && (
            <div className="col-span-3">
              <div className="text-gray-500 text-xs uppercase tracking-wider mb-3">🔥 Top Story</div>
              <FeaturedCard article={featured} />
            </div>
          )}

          {/* News Grid */}
          <div className="col-span-3">
            <div className="text-gray-500 text-xs uppercase tracking-wider mb-3">Latest Intelligence</div>
            <div className="grid grid-cols-3 gap-4">
              {rest.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FeaturedCard({ article }) {
  const { setSelectedArticle, setActiveView } = useApp();
  return (
    <div
      onClick={() => { setSelectedArticle(article); setActiveView("article"); }}
      className="bg-gradient-to-r from-gray-900 to-gray-900/50 border border-gray-700 rounded-xl p-6 cursor-pointer hover:border-red-800 transition-all group"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">{article.sector}</span>
        <span className={`tag ${article.impact === "positive" ? "impact-positive" : article.impact === "negative" ? "impact-negative" : "impact-neutral"}`}>
          {article.impact}
        </span>
      </div>
      <h2 className="text-white font-bold text-xl mb-2 group-hover:text-red-400 transition-colors">
        {article.title}
      </h2>
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">{article.summary}</p>
      {article.aiInsights && (
        <div className="grid grid-cols-3 gap-3">
          <div className="insight-box">
            <div className="text-yellow-400 text-xs font-medium mb-1">💡 What it means</div>
            <p className="text-gray-300 text-xs">{article.aiInsights.whatDoesThisMean?.slice(0, 100)}...</p>
          </div>
          <div className="insight-box">
            <div className="text-blue-400 text-xs font-medium mb-1">👥 Who's affected</div>
            <p className="text-gray-300 text-xs">{article.aiInsights.whoIsAffected?.slice(0, 100)}...</p>
          </div>
          <div className="insight-box">
            <div className="text-emerald-400 text-xs font-medium mb-1">🔭 Watch next</div>
            <p className="text-gray-300 text-xs">{article.aiInsights.whatToWatchNext?.slice(0, 100)}...</p>
          </div>
        </div>
      )}
    </div>
  );
}
