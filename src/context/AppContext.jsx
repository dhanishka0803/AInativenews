import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

const API = "http://localhost:5000/api";

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [news, setNews] = useState([]);
  const [lang, setLang] = useState("en");
  const [loading, setLoading] = useState(false);
  const [activeView, setActiveView] = useState("dashboard");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const fetchNews = async (userType, language = lang) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ lang: language });
      if (userType) params.append("userType", userType);
      const res = await fetch(`${API}/news?${params}`);
      const data = await res.json();
      setNews(data);
    } catch {
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchArticle = async (id) => {
    const res = await fetch(`${API}/news/${id}?lang=${lang}`);
    return res.json();
  };

  const getBriefing = async (articleIds, topic) => {
    const res = await fetch(`${API}/ai/briefing`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ articleIds, topic }),
    });
    return res.json();
  };

  const getVideo = async (id) => {
    const res = await fetch(`${API}/ai/video/${id}`);
    return res.json();
  };

  const chat = async (question, articleId) => {
    const res = await fetch(`${API}/ai/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, articleId }),
    });
    return res.json();
  };

  const globalChat = async (question) => {
    const res = await fetch(`${API}/ai/global-chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    return res.json();
  };

  const login = (profile) => {
    setUser(profile);
    fetchNews(profile.userType, lang);
  };

  const changeLang = (l) => {
    setLang(l);
    if (user) fetchNews(user.userType, l);
  };

  useEffect(() => {
    if (user) fetchNews(user.userType, lang);
  }, []);

  return (
    <AppContext.Provider value={{
      user, login, news, loading, lang, changeLang,
      activeView, setActiveView, selectedArticle, setSelectedArticle,
      fetchArticle, getBriefing, getVideo, chat, globalChat, API
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
