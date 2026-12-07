import React from "react";

export default function Footer({ content }) {
  return (
    <footer className="bg-red-950 text-amber-100 py-10 px-4 text-center">
      <div className="max-w-4xl mx-auto space-y-3">
        <p className="text-amber-300 font-bold text-lg sm:text-xl">
          “{content.sloganBottom}”
        </p>
        <p className="font-semibold text-white">
          {content.trustName} – {content.trustSub}
        </p>
        <p className="text-xs text-amber-200/80">{content.address}</p>
        <p className="text-xs text-amber-200/60 pt-4 border-t border-white/10">
          © {new Date().getFullYear()} {content.trustName}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
