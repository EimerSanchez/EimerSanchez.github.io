import React, { useState } from 'react';
import { competencyGroups } from '../data/portfolioData';
import { Search, Sparkles, Check, ChevronRight } from 'lucide-react';

export const Competencies: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<{ name: string; level?: string; description?: string } | null>(null);

  const categories = ['All', ...competencyGroups.map((g) => g.category)];

  const filteredGroups = competencyGroups.map((group) => {
    if (activeCategory !== 'All' && group.category !== activeCategory) {
      return null;
    }

    const filteredSkills = group.skills.filter((skill) =>
      skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (skill.description && skill.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    if (filteredSkills.length === 0) return null;

    return {
      ...group,
      skills: filteredSkills,
    };
  }).filter(Boolean);

  return (
    <section id="competencies" className="py-12 px-6 max-w-[1120px] mx-auto scroll-mt-16 space-y-8">
      {/* Title & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#10534e]">
            Tech Stack &amp; QA Ecosystem
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#10534e] tracking-tight font-sans">
            Core Competencies
          </h2>
          <div className="h-1 w-12 bg-[#10534e] rounded-full"></div>
        </div>

        {/* Search input & category filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#707977]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar tecnología (e.g., K6, Playwright)..."
              className="pl-9 pr-4 py-2 bg-white border border-[#bfc8c6] rounded-lg text-sm font-sans focus:outline-hidden focus:border-[#10534e] focus:ring-1 focus:ring-[#10534e] w-full sm:w-72"
            />
          </div>

          <div className="flex flex-wrap gap-1 bg-[#eceeed] p-1 rounded-lg border border-[#bfc8c6]/50">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-sm font-mono-code font-semibold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#10534e] text-white shadow-xs'
                    : 'text-[#555f70] hover:text-[#10534e]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Competency Groups */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredGroups.map((group) => group && (
          <div
            key={group.category}
            className="bg-white border border-[#bfc8c6] rounded-xl p-6 shadow-xs hover:border-[#10534e]/50 transition-all"
          >
            <div className="mb-4 space-y-1 border-b border-[#bfc8c6]/40 pb-3">
              <h3 className="font-mono-code text-sm font-bold text-[#555f70] uppercase tracking-wide">
                {group.category}
              </h3>
              <p className="text-sm text-[#3f4947] leading-relaxed">
                {group.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  onClick={() => setSelectedSkill(skill)}
                  className="bg-[#f8faf8] border border-[#bfc8c6]/60 hover:border-[#10534e] p-3 rounded-lg cursor-pointer transition-all hover:bg-white hover:shadow-xs group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono-code font-semibold text-sm text-[#10534e] group-hover:underline">
                      {skill.name}
                    </span>
                    {skill.level && (
                      <span className="text-xs font-mono-code px-2 py-0.5 rounded bg-[#10534e]/10 text-[#10534e] font-semibold">
                        {skill.level}
                      </span>
                    )}
                  </div>
                  {skill.description && (
                    <p className="text-sm text-[#555f70] line-clamp-2 leading-relaxed">
                      {skill.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Skill Detail Drawer/Modal */}
      {selectedSkill && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white border border-[#bfc8c6] rounded-2xl max-w-md w-full p-6 shadow-xl relative space-y-4">
            <div className="flex items-center justify-between border-b border-[#bfc8c6]/40 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#10534e]" />
                <h3 className="text-lg font-bold text-[#10534e]">
                  {selectedSkill.name}
                </h3>
              </div>
              <span className="text-sm font-mono-code bg-[#10534e] text-white px-2.5 py-1 rounded-md font-semibold">
                {selectedSkill.level || 'Proficient'}
              </span>
            </div>

            <p className="text-sm text-[#3f4947] leading-relaxed">
              {selectedSkill.description}
            </p>

            <div className="bg-[#f2f4f2] p-3 rounded-lg border border-[#bfc8c6]/40 text-sm font-mono-code space-y-2">
              <div className="flex items-center gap-2 text-[#10534e] font-semibold">
                <Check className="w-4 h-4 text-[#10534e]" />
                Aplicación en Entornos Corporativos
              </div>
              <p className="text-[#555f70] text-sm leading-relaxed">
                Diseño de suites de pruebas con enfoque en mantenibilidad, integración continua e informes ejecutivos.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedSkill(null)}
                className="bg-[#10534e] text-white px-5 py-2 rounded-lg text-sm font-mono-code font-semibold hover:brightness-110 cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
