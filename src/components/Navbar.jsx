import React from "react";
import { Languages, PhoneCall } from "lucide-react";

export default function Navbar({ content, lang, toggleLang }) {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-red-900 via-orange-800 to-red-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-amber-400 text-red-950 font-extrabold flex items-center justify-center text-lg shadow">
            ॐ
          </span>
          <div>
            <h1 className="font-bold text-base sm:text-lg leading-tight text-amber-200">
              {content.trustName}
            </h1>
            <p className="text-xs text-amber-100/90">{content.trustSub}</p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#about" className="hover:text-amber-300 transition">
            {content.nav.about}
          </a>
          <a href="#achievements" className="hover:text-amber-300 transition">
            {content.nav.achievements}
          </a>
          <a href="#leadership" className="hover:text-amber-300 transition">
            {content.nav.leadership}
          </a>
          <a href="#contact" className="hover:text-amber-300 transition">
            {content.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${content.primaryPhone}`}
            className="hidden sm:inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-red-950 font-semibold text-xs px-3 py-2 rounded-lg transition"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            {content.primaryPhone}
          </a>
          <button
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 border border-amber-300/40 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
          >
            <Languages className="w-4 h-4 text-amber-300" />
            {content.nav.langBtn}
          </button>
        </div>
      </div>
    </header>
  );
}
