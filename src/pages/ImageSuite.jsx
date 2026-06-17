import { useState } from "react";
import { 
  Image, 
  Sparkles, 
  Send, 
  Download, 
  Loader2, 
  Camera, 
  Palette, 
  Brush, 
  Layers 
} from "lucide-react";
import { generateImage } from "../services/huggingface";
import { saveHistory } from "../utils/history";
import { useTheme } from "../context/ThemeContext";

const ImageSuite = () => {
  const { darkMode } = useTheme();
  
  // State variables
  const [activeTab, setActiveTab] = useState("all");
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  // Style Categories matching your dashboard look and feel
  const categories = [
    { id: "all", label: "All Styles" },
    { id: "realistic", label: "Photorealistic" },
    { id: "artistic", label: "Art & Illustration" },
    { id: "anime", label: "Anime & Digital" },
  ];

  // Catalog of style preset enhancers
  const stylePresets = [
    {
      id: "photo",
      name: "Cinematic Photo",
      category: "realistic",
      icon: Camera,
      color: "from-sky-500 to-cyan-500",
      promptSuffix: ", photorealistic, cinematic lighting, 8k resolution, highly detailed, professional photography"
    },
    {
      id: "oil",
      name: "Oil Painting",
      category: "artistic",
      icon: Brush,
      color: "from-amber-500 to-orange-500",
      promptSuffix: ", beautiful oil painting style, visible brush strokes, masterpiece, traditional art media"
    },
    {
      id: "pencil",
      name: "Pencil Sketch",
      category: "artistic",
      icon: Palette,
      color: "from-slate-500 to-slate-700",
      promptSuffix: ", fine line art pencil sketch, realistic crosshatching drawing, hand-drawn by professional artist"
    },
    {
      id: "anime_style",
      name: "Anime Masterpiece",
      category: "anime",
      icon: Layers,
      color: "from-pink-500 to-rose-500",
      promptSuffix: ", modern vibrant anime style, macro detail, studio lighting, stunning digital illustration"
    }
  ];

  const filteredPresets = activeTab === "all" ? stylePresets : stylePresets.filter(p => p.category === activeTab);

  const handleStyleSelect = (preset) => {
    if (selectedStyle?.id === preset.id) {
      setSelectedStyle(null);
    } else {
      setSelectedStyle(preset);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    try {
      setLoading(true);
      setImageUrl("");

      let finalPrompt = prompt;
      let historyLabel = "Image Generator";

      if (selectedStyle) {
        finalPrompt = `${prompt}${selectedStyle.promptSuffix}`;
        historyLabel = `Image (${selectedStyle.name})`;
      }

      const image = await generateImage(finalPrompt);
      setImageUrl(image);

      saveHistory(historyLabel, prompt, image);
    } catch (error) {
      console.error(error);
      alert("Failed to generate custom artwork image. Please verify your config setups and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col h-full animate-fade-in">
      {/* Updated Header Section */}
      <div className="mb-8 flex items-center gap-4">
        <div className={`p-3 rounded-2xl border flex items-center justify-center ${
          darkMode ? "bg-slate-900 border-slate-800 text-violet-400" : "bg-violet-50 border-violet-100 text-violet-600"
        }`}>
          <Image size={24} strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Image Suite</h1>
          <p className={`text-sm mt-0.5 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
            Describe your vision parameters, select an artistic style engine filter preset, and watch the matrix render.
          </p>
        </div>
      </div>

      {/* Style Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-transparent pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => { setActiveTab(cat.id); setSelectedStyle(null); }}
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

      {/* Style Engine Presets Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {filteredPresets.map((preset) => {
          const Icon = preset.icon;
          const isSelected = selectedStyle?.id === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleStyleSelect(preset)}
              className={`group flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all duration-200 ${
                isSelected
                  ? "bg-gradient-to-b from-violet-600/20 to-indigo-600/10 border-violet-500 shadow-md ring-1 ring-violet-500/30"
                  : darkMode
                  ? "bg-[#0B1120] border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/40 text-slate-300"
                  : "bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 hover:bg-slate-50/50 text-slate-700"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${preset.color} flex items-center justify-center mb-3 shadow-sm group-hover:scale-105 transition-transform`}>
                <Icon size={18} className="text-white" />
              </div>
              <span className="text-xs font-semibold tracking-tight line-clamp-1">{preset.name}</span>
            </button>
          );
        })}
      </div>

      {/* Input Prompt Form */}
      <form onSubmit={handleGenerate} className="mb-8">
        <div className={`relative rounded-3xl border transition-all duration-300 ${
          darkMode 
            ? "bg-[#0B1120] border-slate-800/80 focus-within:border-violet-500/60" 
            : "bg-white border-slate-200 shadow-md focus-within:border-violet-500/50"
        }`}>
          <div className="px-5 pt-4 flex items-center justify-between">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 ${
              selectedStyle 
                ? "bg-violet-500/10 text-violet-400 border border-violet-500/20" 
                : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
            }`}>
              <Sparkles size={11} />
              Style Filter: {selectedStyle ? selectedStyle.name : "Raw / Prompt Default"}
            </span>
            {selectedStyle && (
              <button 
                type="button"
                onClick={() => setSelectedStyle(null)}
                className="text-xs font-medium text-slate-400 hover:text-rose-400 transition"
              >
                Clear Style Preset
              </button>
            )}
          </div>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what image scene context you want to synthesize into reality..."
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
                  Synthesizing Matrix...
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

      {/* Output Display */}
      {imageUrl && (
        <div className={`rounded-3xl border p-6 mb-10 transition-all duration-300 animate-slide-up flex flex-col items-center justify-center ${
          darkMode ? "bg-[#0B1120] border-slate-800/80" : "bg-white border-slate-200 shadow-md"
        }`}>
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/50 mb-4 w-full">
            <h3 className="font-bold text-lg tracking-tight flex items-center gap-2">
              <Sparkles size={18} className="text-violet-500" />
              Generated Matrix Canvas
            </h3>
            <a
              href={imageUrl}
              download="omnigen-image.png"
              className={`p-2 rounded-xl border flex items-center gap-1.5 text-xs font-medium transition-all ${
                darkMode 
                  ? "border-slate-800 hover:bg-slate-800/50 text-slate-400 hover:text-white" 
                  : "border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 shadow-sm"
              }`}
            >
              <Download size={14} />
              <span>Download</span>
            </a>
          </div>

          <div className="w-full flex items-center justify-center rounded-2xl overflow-hidden bg-slate-950/20 border border-slate-800/30">
            <img
              src={imageUrl}
              alt="OmniGen Rendered Vision Frame"
              className="rounded-2xl max-w-full max-h-[550px] object-contain transition-all duration-300 shadow-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageSuite;