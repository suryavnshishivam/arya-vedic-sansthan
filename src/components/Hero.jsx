import React from "react";
import { MapPin, Phone, Send, Sparkles } from "lucide-react";

export default function Hero({ content }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-amber-100 via-orange-50 to-amber-50/40 border-b border-amber-200"
    >
      <div className="max-w-5xl mx-auto px-4 py-14 sm:py-20 text-center">
        <p className="text-red-800 font-bold text-base sm:text-lg tracking-wide mb-3">
          {content.mottoTop}
        </p>

        <div className="inline-flex items-center gap-2 bg-orange-100 border border-orange-300 text-orange-900 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
          <Sparkles className="w-4 h-4 text-orange-600" />
          {content.hero.badge}
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-red-900 tracking-tight mb-2">
          {content.trustName}
        </h2>
        <p className="text-xl sm:text-3xl font-bold text-orange-700 mb-6">
          — {content.trustSub} —
        </p>

        <p className="max-w-2xl mx-auto text-stone-700 text-sm sm:text-base leading-relaxed mb-8">
          {content.hero.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8 text-sm font-medium text-stone-800">
          <span className="inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-full shadow-sm border border-amber-200">
            <MapPin className="w-4 h-4 text-red-700" />
            {content.address}
          </span>
          <a
            href={`tel:${content.primaryPhone}`}
            className="inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-full shadow-sm border border-amber-200 hover:border-orange-400"
          >
            <Phone className="w-4 h-4 text-green-700" />
            {content.primaryPhone}
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`tel:${content.primaryPhone}`}
            className="inline-flex items-center gap-2 bg-red-800 hover:bg-red-900 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition"
          >
            <Phone className="w-4 h-4" />
            {content.hero.ctaCall} ({content.primaryPhone})
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-red-950 font-semibold px-6 py-3 rounded-xl shadow-md transition"
          >
            <Send className="w-4 h-4" />
            {content.hero.ctaEnquiry}
          </a>
        </div>
      </div>
    </section>
  );
}
