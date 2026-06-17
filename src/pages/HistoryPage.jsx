import { useEffect, useState } from "react";
import { getHistory, clearHistory } from "../utils/history";
import { useTheme } from "../context/ThemeContext";
import { Search, Trash2 } from "lucide-react";

const HistoryPage = () => {
  const { darkMode } = useTheme();
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear all history?")) {
      clearHistory();
      setHistory([]);
    }
  };

  const filteredHistory = history.filter((item) => {
    let matchesFilter = true;
    
    if (filter === "All") {
      matchesFilter = true;
    } else if (filter === "Text") {
      matchesFilter = item.tool !== "Image Generator" && item.tool !== "Audio Generator";
    } else {
      matchesFilter = item.tool.includes(filter);
    }

    const matchesSearch = item.prompt.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Prompt History</h1>
          <p className={`mt-1 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
            {history.length} generations tracked
          </p>
        </div>
        <button
          onClick={handleClear}
          className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl text-sm font-semibold transition"
        >
          <Trash2 size={16} />
          Clear History
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className={`relative flex-grow rounded-2xl border ${darkMode ? "bg-[#0B1120] border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
          <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search prompts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent pl-12 pr-4 py-3 outline-none text-sm"
          />
        </div>
        
        <div className={`flex p-1 rounded-2xl border ${darkMode ? "bg-[#0B1120] border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}>
          {["All", "Text", "Image", "Audio"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 text-sm font-medium rounded-xl transition-all ${
                filter === f 
                  ? (darkMode ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-900")
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* History List */}
      <div className="space-y-4">
        {filteredHistory.length === 0 ? (
          <div className={`p-12 rounded-2xl border text-center ${darkMode ? "bg-[#0B1120] border-slate-800 text-slate-500" : "bg-white border-slate-200 text-slate-400"}`}>
            No history found matching your criteria.
          </div>
        ) : (
          filteredHistory.map((item) => (
            <div
              key={item.id}
              className={`p-6 rounded-2xl border transition-all ${
                darkMode ? "bg-[#0B1120] border-slate-800" : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg text-violet-500">{item.tool}</h3>
                <span className={`text-xs font-medium ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                  {item.createdAt}
                </span>
              </div>
              <p className="text-sm font-semibold mb-3">{item.prompt}</p>
              <p className={`text-sm p-4 rounded-xl ${darkMode ? "bg-slate-900 text-slate-300" : "bg-slate-50 text-slate-600"}`}>
                {item.result ? item.result.slice(0, 300) : "No result available"}...
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryPage;