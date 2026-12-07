import React from "react";

export default function Achievements({ content }) {
  return (
    <section id="achievements" className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <span className="inline-block bg-red-800 text-amber-200 text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-2">
          11 Key Pillars
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-red-900">
          {content.achievementsTitle}
        </h2>
        <p className="text-stone-600 text-sm sm:text-base mt-2">
          {content.achievementsSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {content.achievements.map((item, idx) => (
          <div
            key={idx}
            className="flex items-start gap-4 bg-white p-4 rounded-xl border border-amber-200/80 shadow-sm hover:shadow-md hover:border-orange-400 transition"
          >
            <span className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-red-700 to-orange-600 text-white font-bold text-sm flex items-center justify-center shadow">
              {idx + 1}
            </span>
            <p className="text-stone-800 font-medium text-sm sm:text-base pt-1.5">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
