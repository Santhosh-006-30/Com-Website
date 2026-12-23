"use client";

import { useState } from "react";
import { programsContent } from "@/content/pages";

export function InternshipSelector() {
  const [selectedIndex, setSelectedIndex] = useState(1); // default 30 days
  const selected = programsContent.internship.durations[selectedIndex];

  return (
    <div className="space-y-4">
      <div
        className="inline-flex flex-wrap gap-2 rounded-full border border-line bg-void p-1.5"
        role="tablist"
        aria-label="Internship duration"
      >
        {programsContent.internship.durations.map((dur, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={dur.days}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedIndex(idx)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? "bg-blue text-ink"
                  : "text-mute hover:text-ink"
              }`}
            >
              {dur.days}
            </button>
          );
        })}
      </div>

      <div className="rounded-[14px] border border-line bg-void/70 p-5 space-y-1.5">
        <div className="text-base font-semibold text-ink">
          {selected.days}: {selected.focus}
        </div>
        <p className="text-sm text-mute leading-relaxed">{selected.idealFor}</p>
      </div>
    </div>
  );
}
