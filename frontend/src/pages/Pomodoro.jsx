import React, { useState, useEffect } from "react";
import { RotateCcw, Volume2, Flame, Coffee, Accessibility } from "lucide-react";

const Pomodoro = () => {
  const [mode, setMode] = useState("focus");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  const getModeTime = (m) => {
    switch (m) {
      case "focus": return 25 * 60;
      case "short": return 5 * 60;
      case "long": return 30 * 60;
      default: return 25 * 60;
    }
  };

  useEffect(() => {
    setTimeLeft(getModeTime(mode));
    setIsActive(false);
  }, [mode]);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(getModeTime(mode));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-[#4d4844]">
      <div className="text-center mb-8">
        <h2 className="text-xl font-medium opacity-30 mb-8 tracking-widest uppercase text-xs">Focus Timer</h2>
        <div className="text-[14rem] font-bold leading-none tracking-tighter mb-8 tabular-nums">
          {formatTime(timeLeft)}
        </div>

        {/* Progress Dots */}
        <div className="flex gap-1 justify-center mb-16 bg-[#4d4844]/5 w-fit mx-auto px-3 py-2 rounded-full">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-5 h-5 rounded-full border border-[#4d4844]/20 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#4d4844]/20" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 max-w-5xl w-full px-4">
        {/* Focus Card */}
        <button
          onClick={() => setMode("focus")}
          className={`h-[110px] w-[180px] p-5 rounded-xl transition-all text-left flex flex-col justify-between ${
            mode === "focus"
              ? "bg-[#ff5c5c] text-white shadow-[0_15px_30px_rgba(255,92,92,0.3)] scale-105"
              : "bg-white text-[#4d4844] shadow-sm hover:translate-y-[-2px]"
          }`}
        >
          <div className="flex justify-between items-center">
            <span className="font-bold text-xs uppercase tracking-tight opacity-80">Focus</span>
            {mode === "focus" && <Volume2 size={14} className="opacity-60" />}
          </div>
          <div className="flex items-center gap-3">
            <Flame className={mode === "focus" ? "text-white" : "text-[#ff5c5c]"} size={22} fill={mode === "focus" ? "currentColor" : "none"} />
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black">25</span>
              <span className="opacity-60 text-[10px] font-bold">min</span>
            </div>
          </div>
        </button>

        {/* Short Break Card */}
        <button
          onClick={() => setMode("short")}
          className={`h-[110px] w-[180px] p-5 rounded-xl transition-all text-left flex flex-col justify-between ${
            mode === "short"
              ? "bg-white text-[#4d4844] shadow-xl scale-105 border-2 border-blue-100"
              : "bg-white text-[#4d4844] shadow-sm hover:translate-y-[-2px]"
          }`}
        >
          <div className="flex justify-between items-center">
            <span className="font-bold text-xs uppercase tracking-tight text-blue-500/60">Short Break</span>
          </div>
          <div className="flex items-center gap-3">
            <Coffee className="text-blue-500" size={22} />
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black">5</span>
              <span className="opacity-40 text-[10px] font-bold">min</span>
            </div>
          </div>
        </button>

        {/* Long Break Card */}
        <button
          onClick={() => setMode("long")}
          className={`h-[110px] w-[180px] p-5 rounded-xl transition-all text-left flex flex-col justify-between ${
            mode === "long"
              ? "bg-white text-[#4d4844] shadow-xl scale-105 border-2 border-gray-100"
              : "bg-white text-[#4d4844] shadow-sm hover:translate-y-[-2px]"
          }`}
        >
          <div className="flex justify-between items-center">
            <span className="font-bold text-xs uppercase tracking-tight text-gray-400">Long Break</span>
          </div>
          <div className="flex items-center gap-3">
            <Accessibility className="text-gray-400" size={22} />
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black">30</span>
              <span className="opacity-40 text-[10px] font-bold">min</span>
            </div>
          </div>
        </button>

        {/* Start/Stop Button */}
        <button
          onClick={toggleTimer}
          className="h-[110px] w-[180px] bg-[#8b8175] text-white rounded-2xl font-black text-xl hover:bg-[#7a7166] active:scale-95 transition-all shadow-lg tracking-widest"
        >
          {isActive ? "PAUSE" : "START"}
        </button>
      </div>

      {/* Reset FAB */}
      <button
        onClick={resetTimer}
        className="mt-12 p-3 bg-white rounded-full shadow-sm opacity-20 hover:opacity-100 transition-opacity"
      >
        <RotateCcw size={16} />
      </button>
    </div>
  );
};

export default Pomodoro;