import { useApp } from "../context/AppContext";

const NAV = [
  { id: "dashboard", icon: "⚡", label: "My ET" },
  { id: "navigator", icon: "🧭", label: "News Navigator" },
  { id: "tracker", icon: "📊", label: "Story Tracker" },
  { id: "video", icon: "🎥", label: "AI Video Studio" },
];

const LANGS = [
  { code: "en", label: "EN" },
  { code: "hi", label: "हि" },
  { code: "ta", label: "த" },
  { code: "te", label: "తె" },
  { code: "bn", label: "বা" },
];

export default function Sidebar() {
  const { user, activeView, setActiveView, lang, changeLang, setSelectedArticle } = useApp();

  const handleNav = (id) => {
    setActiveView(id);
    setSelectedArticle(null);
  };

  return (
    <aside className="w-60 min-h-screen bg-[#0D1B2A] border-r border-gray-800 flex flex-col">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-gray-800 bg-[#0D1B2A]">
        <div className="flex items-center gap-3">
          <div className="bg-red-600 text-white font-black text-xl px-2.5 py-1 rounded-lg leading-none">ET</div>
          <div>
            <div className="text-white font-bold text-sm leading-tight tracking-wide">Native News</div>
            <div className="text-red-400 text-xs font-medium">AI Intelligence</div>
          </div>
        </div>
      </div>

      {/* User */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white text-sm font-bold">
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>
          <div>
            <div className="text-white text-sm font-medium">{user?.name || "User"}</div>
            <div className="text-gray-500 text-xs capitalize">{user?.userType}</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {NAV.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNav(item.id)}
            className={`nav-item w-full text-left ${activeView === item.id ? "active" : ""}`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Language */}
      <div className="p-4 border-t border-gray-800">
        <div className="text-gray-500 text-xs uppercase tracking-wider mb-2">Language</div>
        <div className="flex gap-1 flex-wrap">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => changeLang(l.code)}
              className={`px-2.5 py-1.5 rounded text-xs font-medium transition-all ${
                lang === l.code
                  ? "bg-red-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
