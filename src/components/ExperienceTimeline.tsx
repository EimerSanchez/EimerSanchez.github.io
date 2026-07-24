import React, { useState } from 'react';
import { experienceItems } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award, ChevronDown, ChevronUp } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('inetum');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="py-12 px-6 max-w-[1120px] mx-auto scroll-mt-16 space-y-8">
      <div className="space-y-2">
        <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#10534e]">
          Carrera &amp; Trayectoria
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#10534e] tracking-tight font-sans">
          Experiencia Profesional
        </h2>
        <div className="h-1 w-12 bg-[#10534e] rounded-full"></div>
      </div>

      <div className="relative pl-6 sm:pl-8 space-y-8">
        {/* Vertical line indicator */}
        <div className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[#555f70]/30"></div>

        {experienceItems.map((item) => {
          const isExpanded = expandedId === item.id;

          return (
            <div key={item.id} className="relative group">
              {/* Timeline Dot */}
              <div className="absolute -left-[23px] sm:-left-[27px] top-1.5 w-4 h-4 rounded-full bg-[#10534e] border-2 border-white shadow-xs group-hover:scale-125 transition-transform"></div>

              {/* Card Container */}
              <div className="bg-white border border-[#bfc8c6] rounded-xl p-5 sm:p-6 shadow-xs hover:border-[#10534e]/50 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div>
                    <span className="font-mono-code text-sm font-bold text-[#555f70] uppercase tracking-wide block">
                      {item.period}
                    </span>
                    <h3 className="text-xl font-bold text-[#191c1c] font-sans flex items-center gap-2">
                      {item.company}
                      {item.location && (
                        <span className="text-sm font-mono-code font-normal text-[#555f70] flex items-center gap-1 bg-[#f2f4f2] px-2 py-0.5 rounded">
                          <MapPin className="w-3 h-3 text-[#10534e]" />
                          {item.location}
                        </span>
                      )}
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono-code text-sm font-semibold text-[#10534e] bg-[#10534e]/10 px-3 py-1 rounded-full w-fit">
                    <Briefcase className="w-3.5 h-3.5" />
                    {item.role}
                  </span>
                </div>

                <p className="text-sm text-[#3f4947] font-sans leading-relaxed mb-4">
                  {item.summary}
                </p>

                {/* Impact Metric badge */}
                {item.impactMetric && (
                  <div className="mb-4 inline-flex items-center gap-1.5 bg-[#f2f4f2] border border-[#bfc8c6]/60 px-3 py-1.5 rounded-lg text-sm font-mono-code text-[#10534e] font-semibold">
                    <Award className="w-3.5 h-3.5 text-[#10534e]" />
                    Impacto Clave: {item.impactMetric}
                  </div>
                )}

                {/* Achievements List */}
                <div className="space-y-2 pt-2 border-t border-[#bfc8c6]/40">
                  <button
                    onClick={() => toggleExpand(item.id)}
                    className="flex items-center gap-1.5 text-sm font-mono-code font-semibold text-[#10534e] hover:underline cursor-pointer"
                  >
                    <span>Logros Principales y Tareas ({item.keyAchievements.length})</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {isExpanded && (
                    <ul className="space-y-2 pt-2 animate-in fade-in duration-200">
                      {item.keyAchievements.map((ach, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-[#3f4947] leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-[#10534e] shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Tech Stack Chips */}
                <div className="mt-4 pt-3 border-t border-[#bfc8c6]/30 flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-[#f2f4f2] text-[#555f70] border border-[#bfc8c6]/60 px-2.5 py-0.5 rounded font-mono-code text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
