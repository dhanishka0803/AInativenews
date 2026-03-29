import { useApp } from "./context/AppContext";
import Onboarding from "./pages/Onboarding";
import Sidebar from "./components/Sidebar";
import Ticker from "./components/Ticker";
import ChatPanel from "./components/ChatPanel";
import Dashboard from "./pages/Dashboard";
import ArticleDetail from "./pages/ArticleDetail";
import Navigator from "./pages/Navigator";
import StoryTracker from "./pages/StoryTracker";
import VideoStudio from "./pages/VideoStudio";

function MainContent() {
  const { activeView } = useApp();
  switch (activeView) {
    case "dashboard": return <Dashboard />;
    case "article": return <ArticleDetail />;
    case "navigator": return <Navigator />;
    case "tracker": return <StoryTracker />;
    case "video": return <VideoStudio />;
    default: return <Dashboard />;
  }
}

export default function App() {
  const { user } = useApp();

  if (!user) return <Onboarding />;

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Ticker />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-hidden flex">
          <MainContent />
        </main>
        <ChatPanel />
      </div>
    </div>
  );
}
