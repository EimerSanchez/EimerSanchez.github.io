import React from 'react';
import { X, Download, Printer, MapPin, Mail, Phone, ExternalLink, CheckCircle, Terminal, Award } from 'lucide-react';
import { personalInfo, experienceItems, competencyGroups } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white border border-[#bfc8c6] rounded-2xl max-w-3xl w-full my-8 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top Header Controls */}
        <div className="bg-[#f8faf8] border-b border-[#bfc8c6] px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-[#10534e]" />
            <span className="font-mono-code text-sm font-bold text-[#10534e]">
              Curriculum Vitae Executivo — {personalInfo.displayName}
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
              <p className="text-sm font-mono-code text-[#555f70] font-semibold mt-1">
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
              {experienceItems.map((item) => (
                <div key={item.id} className="space-y-1.5">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-sm text-[#10534e]">
                      {item.company} — <span className="font-medium text-[#191c1c]">{item.role}</span>
                    </span>
                    <span className="text-sm font-mono-code text-[#555f70]">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm text-[#3f4947] leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="list-disc list-inside text-sm text-[#555f70] space-y-1 leading-relaxed">
                    {item.keyAchievements.map((ach, idx) => (
                      <li key={idx}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
