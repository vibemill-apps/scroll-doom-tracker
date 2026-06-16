"use client";

import { useState } from "react";
import { articleData } from "@/lib/data";
import { BreathingBox } from "@/lib/components/BreathingBox";
import { WeeklyChart } from "@/lib/components/WeeklyChart";

export default function Page() {
  const [showMethodology, setShowMethodology] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const { hero, sections, timeline, weeklyData } = articleData;

  const handleDataRefClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setTimeout(() => setActiveSection(null), 2000);
  };

  return (
    <main className="max-w-screen-lg mx-auto px-4 py-8 md:py-16">
      <article className="mx-auto" style={{ maxWidth: "640px" }}>
        {/* Hero */}
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight tracking-tight text-gray-900">
            {hero.title}
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-600 font-serif italic">
            {hero.subtitle}
          </p>
          <div className="mt-8 border-t border-b border-gray-300 py-6">
            <span className="block text-7xl md:text-8xl font-serif font-bold text-gray-900 leading-none">
              {hero.counter.value}
            </span>
            <span className="block mt-1 text-sm uppercase tracking-widest text-gray-500">
              {hero.counter.label}
            </span>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-gray-700 font-serif">
            {hero.lede}
          </p>
        </header>

        {/* Body narrative */}
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={`mb-10 transition-all duration-300 ${
              activeSection === section.id ? "bg-yellow-50 -mx-4 px-4 py-2 rounded" : ""
            }`}
          >
            <h2 className="text-2xl font-serif font-semibold text-gray-900 mb-3">
              {section.heading}
            </h2>
            <div className="space-y-4 text-base leading-7 text-gray-800 font-serif">
              {section.paragraphs.map((para, idx) => (
                <p key={idx}>
                  {para.split(/(\d+[.,]?\d*)/g).map((part, i) => {
                    const match = part.match(/^(\d+[.,]?\d*)$/);
                    if (match) {
                      return (
                        <button
                          key={i}
                          onClick={() => handleDataRefClick(section.id)}
                          className="text-blue-700 underline decoration-dotted underline-offset-2 hover:text-blue-900 cursor-pointer font-medium"
                          title="Click to highlight related data"
                        >
                          {match[0]}
                        </button>
                      );
                    }
                    return <span key={i}>{part}</span>;
                  })}
                </p>
              ))}
            </div>
          </section>
        ))}

        {/* Timeline / Data section */}
        <div className="mt-12 pt-8 border-t border-gray-300">
          <h3 className="text-lg font-serif font-semibold text-gray-900 mb-4">
            Observed patterns — weekly timeline
          </h3>
          <div className="space-y-3">
            {timeline.map((entry, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm text-gray-700 font-serif">
                <span className="font-mono text-gray-500 min-w-[6rem]">{entry.week}</span>
                <span className="flex-1">{entry.event}</span>
              </div>
            ))}
          </div>

          {/* Simple inline chart */}
          <div className="mt-8">
            <h4 className="text-base font-serif font-semibold text-gray-900 mb-2">
              Doomscroll hours logged per week
            </h4>
            <WeeklyChart data={weeklyData} />
          </div>

          {/* Methodology toggle */}
          <div className="mt-8">
            <button
              onClick={() => setShowMethodology((v) => !v)}
              className="text-sm text-blue-700 underline decoration-dotted underline-offset-2 hover:text-blue-900 cursor-pointer"
            >
              {showMethodology ? "Hide methodology" : "Show methodology"}
            </button>
            {showMethodology && (
              <div className="mt-3 p-4 bg-gray-50 border border-gray-200 rounded text-sm text-gray-600 font-serif leading-relaxed">
                <p>
                  Detection uses a proprietary scrolling-velocity algorithm combined with time-on-site analysis. The algorithm flags sessions where rapid scroll speed persists for more than 5 minutes without meaningful interaction (clicks, selection, text input). Weekly logs are stored locally — no data is sent to external servers. The sample data shown reflects anonymized beta usage from a cohort of 1,200 opt-in users between January and April 2026.
                </p>
                <p className="mt-2 italic">
                  Note: Data is illustrative of real-world patterns observed during development. Individual results vary.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Breathing exercise interactive nudge */}
        <div className="mt-12 pt-8 border-t border-gray-300">
          <h3 className="text-lg font-serif font-semibold text-gray-900 mb-3">
            Try the friction nudge
          </h3>
          <p className="text-sm text-gray-600 mb-4 font-serif">
            When the extension detects a doomscroll loop, it offers a brief breathing exercise. Here is a taste.
          </p>
          <BreathingBox />
        </div>
      </article>
    </main>
  );
}
// trying
