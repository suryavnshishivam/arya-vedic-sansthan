import React from "react";
import { Award, BookOpen, GraduationCap, Phone } from "lucide-react";

export default function Leadership({ content }) {
  return (
    <section
      id="leadership"
      className="py-16 px-4 bg-gradient-to-b from-orange-50/70 to-amber-100/50 border-y border-amber-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-red-900">
            {content.leadershipTitle}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2">
            {content.leadershipSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.members.map((member, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 shadow-md border transition flex flex-col justify-between ${
                member.highlight
                  ? "bg-gradient-to-br from-red-900 to-orange-900 text-white border-amber-400 ring-2 ring-amber-400/50"
                  : "bg-white text-stone-800 border-amber-200"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      member.highlight
                        ? "bg-amber-400 text-red-950"
                        : "bg-orange-100 text-red-800"
                    }`}
                  >
                    {member.role}
                  </span>
                  {member.highlight ? (
                    <GraduationCap className="w-6 h-6 text-amber-300" />
                  ) : (
                    <Award className="w-6 h-6 text-orange-600" />
                  )}
                </div>

                <h3
                  className={`text-xl font-extrabold mb-1 ${
                    member.highlight ? "text-amber-200" : "text-red-900"
                  }`}
                >
                  {member.name}
                </h3>

                <p
                  className={`text-sm font-semibold mb-4 ${
                    member.highlight ? "text-amber-100" : "text-stone-600"
                  }`}
                >
                  {member.qualification}
                </p>

                {member.subjects && (
                  <div className="mt-3 pt-3 border-t border-white/20">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300 mb-2">
                      <BookOpen className="w-4 h-4" />
                      <span>Subjects Taught:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {member.subjects.map((sub, i) => (
                        <span
                          key={i}
                          className="text-xs font-medium bg-white/15 text-white px-2.5 py-1 rounded-md border border-white/20"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-current/10">
                <a
                  href={`tel:${member.phone}`}
                  className={`inline-flex items-center gap-2 text-sm font-bold ${
                    member.highlight
                      ? "text-amber-300 hover:text-amber-200"
                      : "text-red-800 hover:text-orange-700"
                  }`}
                >
                  <Phone className="w-4 h-4" />
                  {member.phone}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
