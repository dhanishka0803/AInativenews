import { useApp } from "../context/AppContext";

const IMPACT_STYLES = {
  positive: "impact-positive",
  negative: "impact-negative",
  neutral: "impact-neutral",
};

const IMPACT_ICONS = { positive: "↑", negative: "↓", neutral: "→" };

export default function NewsCard({ article, compact = false }) {
  const { setSelectedArticle, setActiveView } = useApp();

  const handleClick = () => {
    setSelectedArticle(article);
    setActiveView("article");
  };

  return (
    <div
      onClick={handleClick}
      className="card cursor-pointer hover:border-gray-600 hover:shadow-lg hover:shadow-black/20 transition-all group"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded font-medium">
          {article.sector}
        </span>
        <span className={`tag ${IMPACT_STYLES[article.impact]}`}>
          {IMPACT_ICONS[article.impact]} {article.impact}
        </span>
      </div>

      <h3 className="text-white font-semibold text-sm leading-snug mb-2 group-hover:text-red-400 transition-colors">
        {article.title}
      </h3>

      {!compact && (
        <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-2">
          {article.summary}
        </p>
      )}

      {/* AI Quick Insight */}
      {article.aiInsights && (
        <div className="bg-gray-800/60 rounded-lg p-3 mb-3 border border-gray-700/50">
          <div className="text-yellow-400 text-xs font-medium mb-1">🧠 AI Insight</div>
          <p className="text-gray-300 text-xs leading-relaxed line-clamp-2">
            {article.aiInsights.whatDoesThisMean}
          </p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex gap-1 flex-wrap">
          {article.tags?.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs text-gray-500 bg-gray-800/80 px-2 py-0.5 rounded">
              #{tag}
            </span>
          ))}
        </div>
        <span className="text-gray-600 text-xs">{article.date}</span>
      </div>
    </div>
  );
}
