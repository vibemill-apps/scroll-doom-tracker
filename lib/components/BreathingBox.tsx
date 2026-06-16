"use client";

import { useState } from "react";

export function BreathingBox() {
  const [phase, setPhase] = useState<"idle" | "inhale" | "hold" | "exhale">("idle");
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  const startBreathing = () => {
    if (timer) clearTimeout(timer);
    setPhase("inhale");
    const t = setTimeout(() => {
      setPhase("hold");
      const t2 = setTimeout(() => {
        setPhase("exhale");
        const t3 = setTimeout(() => {
          setPhase("idle");
        }, 4000);
        setTimer(t3);
      }, 4000);
      setTimer(t2);
    }, 4000);
    setTimer(t);
  };

  const reset = () => {
    if (timer) clearTimeout(timer);
    setPhase("idle");
  };

  const circleClass = (() => {
    switch (phase) {
      case "inhale":
        return "scale-110 bg-blue-300";
      case "hold":
        return "scale-125 bg-blue-400";
      case "exhale":
        return "scale-95 bg-blue-200";
      default:
        return "scale-100 bg-blue-100";
    }
  })();

  const label = (() => {
    switch (phase) {
      case "inhale":
        return "Breathe in";
      case "hold":
        return "Hold";
      case "exhale":
        return "Breathe out";
      default:
        return "Ready";
    }
  })();

  return (
    <div className="flex flex-col items-center gap-4 p-6 border border-gray-200 rounded-lg bg-gray-50">
      <div
        className={`h-24 w-24 rounded-full transition-all duration-1000 ease-in-out ${circleClass} flex items-center justify-center`}
      >
        <span className="text-sm font-semibold text-gray-700">{label}</span>
      </div>
      <button
        onClick={startBreathing}
        disabled={phase !== "idle"}
        className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 disabled:opacity-50 text-sm"
      >
        Start 12-second exercise
      </button>
      {phase !== "idle" && (
        <button onClick={reset} className="text-xs text-gray-500 underline">
          Reset
        </button>
      )}
    </div>
  );
}
