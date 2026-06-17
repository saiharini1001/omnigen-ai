import { useState } from "react";
import { 
  BookOpen, 
  Share2, 
  Briefcase, 
  Sparkles, 
  Send, 
  Copy, 
  Check, 
  Loader2,
  PenTool,
  Scroll,
  FileText,
  Camera,
  Users,
  Type
} from "lucide-react";
import { generateContent } from "../services/gemini";
import { saveHistory } from "../utils/history";
import { useTheme } from "../context/ThemeContext";

const TextSuite = () => {
  const { darkMode } = useTheme();
  
  // State variables
  const [activeTab, setActiveTab] = useState("all");
  const [selectedTool, setSelectedTool] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Layout Categories mapping
  const categories = [
    { id: "all", label: "All Tools" },
    { id: "content", label: "Content Creation" },
    { id: "social", label: "Social Media" },
    { id: "productivity", label: "Productivity" },
  ];

  const tools = [
    {
      id: "blog",
      name: "Blog Writer",
      category: "content",
      icon: BookOpen,
      placeholder: "Enter blog topic or title (e.g., Deep Learning in 2026)...",
      color: "from-sky-500 to-cyan-500",
      systemPrompt: (topic) => `Write a professional, engaging blog article about "${topic}". Include a catchy introduction, informative body sections with headers, and an actionable conclusion.`
    },
    {
      id: "essay",
      name: "Essay Writer",
      category: "content",
      icon: Scroll,
      placeholder: "Enter essay argument or subject (e.g., The impact of renewable energy on economics)...",
      color: "from-violet-500 to-purple-500",
      systemPrompt: (topic) => `Write a structured academic essay regarding "${topic}". Maintain an objective tone, including a formal thesis statement, supportive paragraphs, and a comprehensive conclusion summarizing arguments.`
    },
    {
      id: "story",
      name: "Story Creator",
      category: "content",
      icon: PenTool,
      placeholder: "Enter a brief story premise or genre (e.g., A time traveler stuck in ancient Rome)...",
      color: "from-orange-500 to-amber-500",
      systemPrompt: (premise) => `Write a creative and vivid short story based on the premise: "${premise}". Develop engaging pacing, atmospheric descriptive prose, and clear character moments.`
    },
    {
      id: "article",
      name: "Article Generator",
      category: "content",
      icon: FileText,
      placeholder: "Enter an article headline or topic...",
      color: "from-pink-500 to-rose-500",
      systemPrompt: (topic) => `Generate a detailed journalistic article regarding "${topic}". Include an informative journalistic lead, balanced reporting structure, and relevant wrap-up insights.`
    },
    {
      id: "instagram",
      name: "Instagram Caption",
      category: "social",
      icon: Camera,
      placeholder: "Describe the photo/video topic (e.g., My weekend trip to the mountains)...",
      color: "from-pink-500 to-orange-500",
      systemPrompt: (desc) => `Generate 3 distinct, creative Instagram captions for: "${desc}". Include engaging hooks, formatting spacing, and relevant trending hashtags.`
    },
    {
      id: "linkedin",
      name: "LinkedIn Post",
      category: "social",
      icon: Users,
      placeholder: "What professional achievement or insight are you sharing?...",
      color: "from-blue-600 to-sky-500",
      systemPrompt: (desc) => `Write a high-converting, professional LinkedIn post about: "${desc}". Use paragraph breaks, an authoritative yet humble tone, a clear hook, and call to action.`
    },
    {
      id: "resume",
      name: "Resume Builder",
      category: "productivity",
      icon: Briefcase,
      placeholder: "Enter your professional role and experience summary...",
      color: "from-emerald-500 to-teal-500",
      systemPrompt: (info) => `Create a polished, professional resume section/bullet points optimized for ATS systems based on this background information: "${info}". Highlight metrics, clear actions, and industry power verbs.`
    }
  ];

  const filteredTools = activeTab === "all" ? tools : tools.filter(t => t.category === activeTab);

  const handleToolSelect = (tool) => {
    if (selectedTool?.id === tool.id) {
      setSelectedTool(null);
    } else {
      setSelectedTool(tool);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    try {
      setLoading(true);
      setResult(""); 

      let finalPrompt = prompt;
      let toolLabel = "General Chat";

      if (selectedTool) {
        finalPrompt = selectedTool.systemPrompt(prompt);
        toolLabel = selectedTool.name;
      }

      const response = await generateContent(finalPrompt);
      setResult(response);

      saveHistory(toolLabel, prompt, response);
    } catch (error) {
      console.error(error);
      setResult("Failed to generate content. Please verify your connection setup parameters and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col h-full animate-fade-in">
      {/* Updated Header Section */}
      <div className="mb-8 flex items-center gap-4">
        <div className={`p-3 rounded-2xl border flex items-center justify-center ${
          darkMode ? "bg-slate-900 border-slate-800 text-violet-400" : "bg-violet-50 border-violet-100 text-violet-600"
        }`}>
          <Type size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Text Suite</h1>
          <p className={`text-sm mt-0.5 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
            Select a template or chat directly with the assistant.
          </p>
        </div>
      </div>

      {/* Categories Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-transparent pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => { setActiveTab(cat.id); setSelectedTool(null); }}
            className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 ${
              activeTab === cat.id
                ? "bg-violet-600 text-white shadow-sm"
                : darkMode
                ? "bg-[#0B1120] border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900/40"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-violet-600 shadow-sm"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Tools Carousel Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
        {filteredTools.map((tool) => {
          const Icon = tool.icon;
          const isSelected = selectedTool?.id === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => handleToolSelect(tool)}
              className={`group flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all duration-200 ${
                isSelected
                  ? "bg-gradient-to-b from-violet-600/20 to-indigo-600/10 border-violet-500 shadow-md ring-1 ring-violet-500/30"
                  : darkMode
                  ? "bg-[#0B1120] border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/40 text-slate-300"
                  : "bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 hover:bg-slate-50/50 text-slate-700"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${tool.color} flex items-center justify-center mb-3 shadow-sm group-hover:scale-105 transition-transform`}>
                <Icon size={18} className="text-white" />
              </div>
              <span className="text-xs font-semibold tracking-tight line-clamp-1">{tool.name}</span>
            </button>
          );
        })}
      </div>

      {/* Prompt Window */}
      <form onSubmit={handleGenerate} className="mb-8">
        <div className={`relative rounded-3xl border transition-all duration-300 ${
          darkMode 
            ? "bg-[#0B1120] border-slate-800/80 focus-within:border-violet-500/60" 
            : "bg-white border-slate-200 shadow-md focus-within:border-violet-500/50"
        }`}>
          <div className="px-5 pt-4 flex items-center justify-between">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 ${
              selectedTool 
                ? "bg-violet-500/10 text-violet-400 border border-violet-500/20" 
                : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
            }`}>
              <Sparkles size={11} />
              Mode: {selectedTool ? selectedTool.name : "General AI Chatbot"}
            </span>
            {selectedTool && (
              <button 
                type="button"
                onClick={() => setSelectedTool(null)}
                className="text-xs font-medium text-slate-400 hover:text-rose-400 transition"
              >
                Clear Tool Filter
              </button>
            )}
          </div>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={selectedTool ? selectedTool.placeholder : "Ask OmniGen anything..."}
            rows={3}
            className="w-full bg-transparent border-0 outline-none resize-none px-5 py-4 text-base placeholder:text-slate-500 focus:ring-0 focus:outline-none"
          />

          <div className="flex items-center justify-end px-4 pb-4">
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 disabled:hover:bg-violet-600 text-white font-medium text-sm flex items-center gap-2 transition shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Send size={15} />
                  Run Engine
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Results Canvas */}
      {result && (
        <div className={`rounded-3xl border p-6 mb-10 transition-all duration-300 animate-slide-up ${
          darkMode ? "bg-[#0B1120] border-slate-800/80" : "bg-white border-slate-200 shadow-md"
        }`}>
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/50 mb-4">
            <h3 className="font-bold text-lg tracking-tight flex items-center gap-2">
              <Sparkles size={18} className="text-violet-500" />
              Generated Output
            </h3>
            <button
              type="button"
              onClick={handleCopy}
              className={`p-2 rounded-xl border flex items-center gap-1.5 text-xs font-medium transition-all ${
                darkMode 
                  ? "border-slate-800 hover:bg-slate-800/50 text-slate-400 hover:text-white" 
                  : "border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 shadow-sm"
              }`}
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-500" />
                  <span className="text-emerald-500">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <div className={`text-base leading-relaxed whitespace-pre-wrap ${darkMode ? "text-slate-200" : "text-slate-800"}`}>
            {result}
          </div>
        </div>
      )}
    </div>
  );
};

export default TextSuite;