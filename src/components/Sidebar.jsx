import {
  LayoutDashboard,
  Type,
  Image,
  Mic,
  History,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Sidebar({ collapsed, setCollapsed, user }) {
  const location = useLocation();
  const { darkMode, toggleTheme } = useTheme();

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Text Suite", icon: Type, path: "/text-suite" },
    { name: "Image Suite", icon: Image, path: "/image-suite" },
    { name: "Audio Suite", icon: Mic, path: "/audio-suite" },
    { name: "History", icon: History, path: "/history" },
  ];

  return (
    <aside
      className={`
        h-full shrink-0 flex flex-col justify-between transition-all duration-300 ease-in-out border-r relative
        ${darkMode ? "bg-[#020817] border-slate-800" : "bg-white border-slate-200"}
        ${collapsed ? "w-20" : "w-64"}
      `}
    >
      <div>
        {/* Logo Section */}
        <div className={`h-[88px] px-5 flex items-center border-b ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
          <div className={`flex items-center ${collapsed ? "justify-center w-full" : "gap-4"}`}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shrink-0">
              <span className="text-white text-xl">✦</span>
            </div>
            {!collapsed && (
              <div className="overflow-hidden whitespace-nowrap">
                <h1 className={`font-bold text-xl tracking-tight ${darkMode ? "text-white" : "text-slate-900"}`}>OmniGen AI</h1>
                <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>AI Workspace</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className={collapsed ? "pt-8 flex flex-col items-center gap-3" : "pt-8 px-4 space-y-2"}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = item.path === "/" ? location.pathname === "/" : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`transition-all duration-200 ${collapsed ? "w-12 h-12 rounded-2xl flex items-center justify-center" : "h-12 px-4 rounded-2xl flex items-center gap-4 w-full"} ${active ? (darkMode ? "bg-violet-950/60 border border-violet-900/50 text-violet-400" : "bg-violet-50 border border-violet-100 text-violet-700") : (darkMode ? "text-slate-400 hover:bg-slate-900 hover:text-white border border-transparent" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent")}`}
              >
                <Icon size={20} className="shrink-0" />
                {!collapsed && <span className="font-semibold text-sm truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Section */}
      <div className={`border-t p-4 space-y-2 ${darkMode ? "border-slate-800" : "border-slate-200"}`}>
        
        {/* Profile Section */}
        <div className={`flex items-center ${collapsed ? "justify-center" : "gap-3 px-3"} mb-2`}>
          <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center font-bold text-white text-sm shrink-0">
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>
          {!collapsed && (
            <div className="truncate">
              <p className="text-sm font-bold truncate">{user?.name || "User"}</p>
              <button onClick={() => { localStorage.removeItem("user"); window.location.reload(); }} className="text-xs text-red-500 hover:underline">
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button onClick={toggleTheme} className={`w-full h-12 rounded-2xl transition-all ${collapsed ? "flex items-center justify-center" : "flex items-center gap-4 px-4"} ${darkMode ? "text-slate-400 hover:bg-slate-900 hover:text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}>
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          {!collapsed && <span className="text-sm font-semibold">{darkMode ? "Light Mode" : "Dark Mode"}</span>}
        </button>

        {/* Collapse Button */}
        <button onClick={() => setCollapsed(!collapsed)} className={`w-full h-12 rounded-2xl transition-all ${collapsed ? "flex items-center justify-center" : "flex items-center gap-4 px-4"} ${darkMode ? "text-slate-400 hover:bg-slate-900 hover:text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`}>
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          {!collapsed && <span className="text-sm font-semibold">Collapse</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;