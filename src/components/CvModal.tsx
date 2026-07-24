import React from 'react';
import { X, Printer, MapPin, Mail, Phone, Terminal } from 'lucide-react';
import {
  personalInfo,
  experienceItems,
  competencyGroups,
  educationItems,
  languages,
} from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const primaryExperience = experienceItems.filter(
    (item) => item.id !== 'sanamedic' && item.id !== 'elictel'
  );
  const additionalExperience = experienceItems.filter(
    (item) => item.id === 'sanamedic' || item.id === 'elictel'
  );

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white border border-[#bfc8c6] rounded-2xl max-w-3xl w-full my-8 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top Header Controls */}
        <div className="bg-[#f8faf8] border-b border-[#bfc8c6] px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-[#10534e]" />
            <span className="font-mono-code text-sm font-bold text-[#10534e]">
              Curriculum Vitae — {personalInfo.displayName}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-[#10534e] text-white px-3 py-1.5 rounded-lg text-sm font-mono-code font-semibold hover:brightness-110 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimir / PDF
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#555f70] hover:text-[#10534e] rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV Printable Document Content */}
        <div className="p-8 space-y-6 overflow-y-auto font-sans text-[#191c1c] bg-white" id="cv-print-area">
          {/* Header section */}
          <div className="border-b border-[#bfc8c6]/60 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#10534e]">
                {personalInfo.fullName}
              </h1>
              <p className="text-sm font-mono-code text-[#555f70] font-semibold mt-1 uppercase">
                {personalInfo.role}
              </p>
            </div>

            <div className="text-sm font-mono-code text-[#3f4947] space-y-1 sm:text-right">
              <div className="flex items-center gap-1.5 sm:justify-end">
                <MapPin className="w-3.5 h-3.5 text-[#10534e]" />
                {personalInfo.location}
              </div>
              <div className="flex items-center gap-1.5 sm:justify-end">
                <Mail className="w-3.5 h-3.5 text-[#10534e]" />
                {personalInfo.email}
              </div>
              <div className="flex items-center gap-1.5 sm:justify-end">
                <Phone className="w-3.5 h-3.5 text-[#10534e]" />
                {personalInfo.phone}
              </div>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 sm:justify-end text-[#10534e] hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Profile Summary */}
          <div className="space-y-2">
            <h2 className="text-sm font-mono-code font-bold uppercase tracking-wide text-[#10534e] border-b border-[#10534e]/20 pb-1">
              Perfil Profesional
            </h2>
            <p className="text-sm text-[#3f4947] leading-relaxed">
              {personalInfo.bio}
            </p>
          </div>

          {/* Core Competencies Summary */}
          <div className="space-y-2">
            <h2 className="text-sm font-mono-code font-bold uppercase tracking-wide text-[#10534e] border-b border-[#10534e]/20 pb-1">
              Competencias Principales
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {competencyGroups.map((group) => (
                <div key={group.category} className="bg-[#f8faf8] p-2.5 rounded border border-[#bfc8c6]/40">
                  <span className="block text-xs font-mono-code font-bold text-[#555f70] mb-1">
                    {group.category}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {group.skills.map((s) => (
                      <span key={s.name} className="text-xs font-mono-code text-[#10534e] font-semibold">
                        {s.name}•
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-4">
            <h2 className="text-sm font-mono-code font-bold uppercase tracking-wide text-[#10534e] border-b border-[#10534e]/20 pb-1">
              Experiencia Laboral
            </h2>

            <div className="space-y-4">
              {primaryExperience.map((item) => (
                <div key={item.id} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5">
                    <span className="font-bold text-sm text-[#191c1c]">
                      {item.role}
                    </span>
                    <span className="text-sm font-mono-code text-[#555f70]">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#10534e]">{item.company}</p>

                  <ul className="list-disc list-inside text-sm text-[#555f70] space-y-1 leading-relaxed">
                    {item.keyAchievements.map((ach, idx) => (
                      <li key={idx}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {additionalExperience.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-mono-code font-bold text-[#555f70] uppercase tracking-wide">
                  Experiencia Adicional
                </h3>
                {additionalExperience.map((item) => (
                  <div key={item.id} className="text-sm space-y-0.5">
                    <p className="font-bold text-[#191c1c]">{item.role}</p>
                    <p className="text-[#10534e]">{item.company}</p>
                    <p className="font-mono-code text-[#555f70]">{item.period}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-sm font-mono-code font-bold uppercase tracking-wide text-[#10534e] border-b border-[#10534e]/20 pb-1">
              Educación
            </h2>
            {educationItems.map((edu) => (
              <div key={edu.title} className="text-sm space-y-0.5">
                <p className="font-bold text-[#191c1c]">{edu.title}</p>
                <p className="text-[#10534e]">{edu.institution}</p>
                <p className="font-mono-code text-[#555f70]">{edu.date}</p>
              </div>
            ))}
          </div>

          {/* Languages */}
          <div className="space-y-2">
            <h2 className="text-sm font-mono-code font-bold uppercase tracking-wide text-[#10534e] border-b border-[#10534e]/20 pb-1">
              Idiomas
            </h2>
            <ul className="space-y-1">
              {languages.map((lang) => (
                <li key={lang.name} className="text-sm text-[#3f4947]">
                  <span className="font-bold text-[#191c1c]">{lang.name}:</span> {lang.level}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
