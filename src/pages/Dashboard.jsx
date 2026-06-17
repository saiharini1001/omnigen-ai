import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Type,
  Image,
  Mic,
  ArrowRight,
  BookOpen,
  Briefcase,
  Share2,
  GraduationCap,
  Clock3,
} from "lucide-react";

import { getStats, getHistory } from "../utils/history";
import { useTheme } from "../context/ThemeContext";

const Dashboard = () => {
  const { darkMode } = useTheme();

  const [stats, setStats] = useState({
    totalPrompts: 0,
    textGenerated: 0,
    imagesCreated: 0,
    audioProduced: 0,
  });

  const [recentHistory, setRecentHistory] = useState([]);

  useEffect(() => {
    setStats(getStats());
    const history = getHistory();
    setRecentHistory(history.slice(0, 5));
  }, []);

  const statCards = [
    {
      title: "Total Prompts",
      value: stats.totalPrompts,
      icon: Sparkles,
      color: "from-violet-500 to-purple-500",
    },
    {
      title: "Text Generated",
      value: stats.textGenerated,
      icon: Type,
      color: "from-sky-500 to-cyan-500",
    },
    {
      title: "Images Created",
      value: stats.imagesCreated,
      icon: Image,
      color: "from-pink-500 to-rose-500",
    },
    {
      title: "Audio Produced",
      value: stats.audioProduced,
      icon: Mic,
      color: "from-emerald-500 to-teal-500",
    },
  ];

  const quickActions = [
    {
      title: "Content Creation",
      description: "Blogs, stories, essays and articles",
      icon: BookOpen,
      path: "/text-suite",
      color: "from-sky-500 to-cyan-500",
    },
    {
      title: "Social Media",
      description: "Captions, hashtags and social posts",
      icon: Share2,
      path: "/text-suite",
      color: "from-pink-500 to-rose-500",
    },
    {
      title: "Learning Tools",
      description: "Flashcards, MCQs and summaries",
      icon: GraduationCap,
      path: "/text-suite",
      color: "from-orange-500 to-amber-500",
    },
    {
      title: "Productivity",
      description: "Resumes, emails and cover letters",
      icon: Briefcase,
      path: "/text-suite",
      color: "from-emerald-500 to-teal-500",
    },
    {
      title: "Image Generation",
      description: "Create AI images from prompts",
      icon: Image,
      path: "/image-suite",
      color: "from-violet-500 to-purple-500",
    },
    {
      title: "Audio Generation",
      description: "Convert text into speech",
      icon: Mic,
      path: "/audio-suite",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            OmniGen AI
          </span>
        </h1>
        <p className={`mt-3 text-base max-w-2xl ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
          Your professional AI workspace for synthesizing text, visuals, and audio assets efficiently.
        </p>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className={`group relative overflow-hidden rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 ${
                darkMode
                  ? "bg-[#0B1120] border-slate-800"
                  : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${card.color} flex items-center justify-center mb-4 shadow-sm`}>
                <Icon size={18} className="text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold tracking-tight">{card.value}</h2>
                <p className={`text-xs font-medium uppercase tracking-wider mt-1 ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                  {card.title}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions Grid */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 tracking-tight">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.path}
                className={`group rounded-2xl border p-5 flex items-start gap-4 transition-all duration-300 ${
                  darkMode
                    ? "bg-[#0B1120] border-slate-800 hover:border-violet-500/30"
                    : "bg-white border-slate-200 shadow-sm hover:border-violet-200"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center shrink-0`}>
                  <Icon size={20} className="text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className={`text-xs mt-0.5 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-6 tracking-tight">Recent Activity</h2>
        <div className="space-y-3">
          {recentHistory.length === 0 ? (
            <div className={`rounded-2xl border p-6 text-center ${darkMode ? "bg-[#0B1120] border-slate-800 text-slate-500" : "bg-white border-slate-200 text-slate-400"}`}>
              No recent history to display.
            </div>
          ) : (
            recentHistory.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 flex items-center justify-between ${
                  darkMode ? "bg-[#0B1120] border-slate-800" : "bg-white border-slate-200"
                }`}
              >
                <div>
                  <h4 className="font-medium text-sm">{item.tool}</h4>
                  <p className={`text-xs mt-0.5 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    {item.prompt}
                  </p>
                </div>
                <span className={`text-[10px] font-bold uppercase ${darkMode ? "text-slate-600" : "text-slate-400"}`}>
                  {item.createdAt}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;