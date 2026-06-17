import { useState, useEffect } from "react";
import { 
  Volume2, 
  Sparkles, 
  Loader2,
  Play,
  Square
} from "lucide-react";
import { saveHistory } from "../utils/history";
import { useTheme } from "../context/ThemeContext";

const AudioSuite = () => {
  const { darkMode } = useTheme();
  
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [audioGenerated, setAudioGenerated] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState("river");
  const [activeUseCase, setActiveUseCase] = useState("educational");
  const [systemVoices, setSystemVoices] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);

  const voices = [
    { id: "river", name: "River", desc: "Calm & neutral" },
    { id: "honey", name: "Honey", desc: "Warm & soft" },
    { id: "sunny", name: "Sunny", desc: "Bright & upbeat" },
    { id: "storm", name: "Storm", desc: "Formal & authoritative" },
    { id: "spark", name: "Spark", desc: "Energetic & quick" },
  ];

  const useCases = [
    { id: "educational", label: "Educational Narration" },
    { id: "story", label: "Story Narration" },
    { id: "podcast", label: "Podcast Script" },
  ];

  useEffect(() => {
    const loadVoices = () => {
      const voicesList = window.speechSynthesis.getVoices();
      const englishVoices = voicesList.filter(v => v.lang.startsWith("en"));
      setSystemVoices(englishVoices.length > 0 ? englishVoices : voicesList);
    };

    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const generateVoice = (e) => {
    if (e) e.preventDefault();
    if (!text.trim()) return;

    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setLoading(true);
    setAudioGenerated(false);

    setTimeout(() => {
      setLoading(false);
      setAudioGenerated(true);
      saveHistory(
        "Audio Generator",
        text,
        `Voice Generated Successfully (${voices.find(v => v.id === selectedVoice)?.name || "River"})`
      );
    }, 2000);
  };

  const handlePlaySpeech = () => {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    if (systemVoices.length > 0) {
      if (selectedVoice === "honey" && systemVoices[1]) speech.voice = systemVoices[1];
      else if (selectedVoice === "sunny" && systemVoices[2]) speech.voice = systemVoices[2];
      else if (selectedVoice === "storm" && systemVoices[3]) speech.voice = systemVoices[3];
      else if (selectedVoice === "spark" && systemVoices[4]) speech.voice = systemVoices[4];
      else speech.voice = systemVoices[0];
    }
    if (selectedVoice === "spark") speech.rate = 1.25;
    else if (selectedVoice === "storm") speech.rate = 0.85;
    speech.onend = () => setIsPlaying(false);
    speech.onerror = () => setIsPlaying(false);
    setIsPlaying(true);
    window.speechSynthesis.speak(speech);
  };

  const handleStopSpeech = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col h-full animate-fade-in">
      {/* Header Section (Violet Theme) */}
      <div className="mb-8 flex items-center gap-4">
        <div className={`p-3 rounded-2xl border flex items-center justify-center ${
          darkMode ? "bg-slate-900 border-slate-800 text-violet-400" : "bg-violet-50 border-violet-100 text-violet-600"
        }`}>
          <Volume2 size={24} strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Audio Suite</h1>
          <p className={`text-sm mt-0.5 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
            Convert text to natural-sounding speech audio with custom voice presets.
          </p>
        </div>
      </div>

      {/* Use Cases Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-transparent pb-2">
        {useCases.map((useCase) => (
          <button
            key={useCase.id}
            onClick={() => setActiveUseCase(useCase.id)}
            className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 ${
              activeUseCase === useCase.id
                ? "bg-violet-600 text-white shadow-sm"
                : darkMode
                ? "bg-[#0B1120] border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900/40"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-violet-600 shadow-sm"
            }`}
          >
            {useCase.label}
          </button>
        ))}
      </div>

      {/* Voice Selection Grid (Violet Theme) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8">
        {voices.map((voice) => {
          const isSelected = selectedVoice === voice.id;
          return (
            <button
              key={voice.id}
              type="button"
              onClick={() => { setSelectedVoice(voice.id); setAudioGenerated(false); }}
              className={`flex flex-col items-start p-4 rounded-2xl border text-left transition-all duration-200 ${
                isSelected
                  ? "bg-gradient-to-b from-violet-600/20 to-indigo-600/10 border-violet-500 shadow-md ring-1 ring-violet-500/30"
                  : darkMode
                  ? "bg-[#0B1120] border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/40"
                  : "bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300"
              }`}
            >
              <span className={`text-sm font-bold ${isSelected ? "text-violet-600 dark:text-violet-400" : darkMode ? "text-slate-300" : "text-slate-700"}`}>
                {voice.name}
              </span>
              <span className="text-xs text-slate-500 mt-1 line-clamp-1">{voice.desc}</span>
            </button>
          );
        })}
      </div>

      {/* Input Prompt Form (Violet Focus) */}
      <form onSubmit={generateVoice} className="mb-8">
        <div className={`relative rounded-3xl border transition-all duration-300 ${
          darkMode 
            ? "bg-[#0B1120] border-slate-800/80 focus-within:border-violet-500/60" 
            : "bg-white border-slate-200 shadow-md focus-within:border-violet-500/50"
        }`}>
          <textarea
            value={text}
            onChange={(e) => { setText(e.target.value); setAudioGenerated(false); }}
            placeholder="Enter the text you want to convert to speech..."
            rows={4}
            className="w-full bg-transparent border-0 outline-none resize-none px-5 py-4 text-base placeholder:text-slate-500 focus:ring-0 focus:outline-none"
          />
          <div className="flex items-center justify-end px-4 pb-4">
            <button
              type="submit"
              disabled={loading || !text.trim()}
              className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white font-medium text-sm flex items-center gap-2 transition shadow-sm"
            >
              {loading ? <><Loader2 size={16} className="animate-spin" /> Generating...</> : <><Sparkles size={15} /> Generate Audio</>}
            </button>
          </div>
        </div>
      </form>

      {/* Output Player (Violet Theme) */}
      {audioGenerated && !loading && (
        <div className={`rounded-3xl border p-6 mb-10 transition-all duration-300 animate-slide-up ${
          darkMode ? "bg-[#0B1120] border-slate-800/80" : "bg-white border-slate-200 shadow-md"
        }`}>
          <div className="flex items-center justify-between border-b border-slate-800/50 pb-4 mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <Volume2 size={18} className="text-violet-500" />
              Generated Audio
            </h3>
            <button
              type="button"
              onClick={isPlaying ? handleStopSpeech : handlePlaySpeech}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition ${
                isPlaying 
                  ? "bg-rose-500/10 text-rose-500" 
                  : "bg-violet-600 text-white"
              }`}
            >
              {isPlaying ? <><Square size={14} /> Stop</> : <><Play size={14} /> Play Audio</>}
            </button>
          </div>
          <p className="text-sm opacity-70">✓ Synthesis computed. Click play to stream.</p>
        </div>
      )}
    </div>
  );
};

export default AudioSuite;